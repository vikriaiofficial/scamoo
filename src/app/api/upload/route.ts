import { NextResponse } from "next/server";
import { PutObjectCommand } from "@aws-sdk/client-s3";
import { getNeonStorageConfig, sql } from "@/lib/neon";
import {
  analyzeImageBuffer,
  dHashSimilarity,
  formatPgVector,
} from "@/lib/imageMatching";

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const file = formData.get("file");

    if (!(file instanceof File)) {
      return NextResponse.json({ error: "No file provided" }, { status: 400 });
    }

    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    let analysis = null;
    const isImage =
      file.type.startsWith("image/") ||
      /\.(png|jpe?g|webp|gif)$/i.test(file.name);

    if (isImage) {
      try {
        analysis = await analyzeImageBuffer(buffer, file.type || "image/png");
      } catch (err) {
        console.error("Image analysis warning:", err);
      }
    }

    // Smart Reference Deduplication:
    // If a very similar reference image already exists in Neon, reuse it instead of bloating DB & Storage.
    if (sql && analysis) {
      try {
        const queryVecStr = formatPgVector(analysis.embedding);
        const candidates = await sql`
          select
            report_id,
            image_url,
            dhash,
            1 - (embedding <=> ${queryVecStr}::vector) as vec_similarity
          from public.scam_report_images
          order by embedding <=> ${queryVecStr}::vector asc
          limit 5
        `;

        for (const row of candidates) {
          const dSim = dHashSimilarity(analysis.dhash, String(row.dhash || ""));
          const vSim = Number(row.vec_similarity || 0);
          if (dSim >= 0.9 || vSim >= 0.94) {
            const similarity = Math.round(Math.max(dSim, vSim) * 100);
            return NextResponse.json({
              url: String(row.image_url),
              stored: false,
              deduplicated: true,
              similarity,
              matchedReportId: String(row.report_id),
              analysis: null,
            });
          }
        }
      } catch (dedupErr) {
        console.error("Dedup check warning:", dedupErr);
      }
    }

    const storage = getNeonStorageConfig();
    if (!storage) {
      return NextResponse.json({
        url: file.name,
        stored: false,
        deduplicated: false,
        analysis,
      });
    }

    const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "_");
    const key = `proofs/${Date.now()}-${safeName}`;

    await storage.client.send(
      new PutObjectCommand({
        Bucket: storage.bucket,
        Key: key,
        Body: buffer,
        ContentType: file.type || "application/octet-stream",
      })
    );

    const publicUrl = `${storage.endpoint}/${storage.bucket}/${key}`;
    return NextResponse.json({
      url: publicUrl,
      stored: true,
      deduplicated: false,
      analysis,
    });
  } catch (error) {
    console.error("Failed to upload proof file to Neon Object Storage:", error);
    return NextResponse.json({ error: "Upload failed" }, { status: 500 });
  }
}
