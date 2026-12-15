import { NextResponse } from "next/server";
import { sql } from "@/lib/neon";
import {
  analyzeImageBuffer,
  dHashSimilarity,
  formatPgVector,
} from "@/lib/imageMatching";

export async function POST(request: Request) {
  if (!sql) {
    return NextResponse.json({ matched: false, ocrText: "", tokens: [], matches: [] });
  }

  try {
    const formData = await request.formData();
    const file = formData.get("file");

    if (!(file instanceof File)) {
      return NextResponse.json({ error: "No image file provided" }, { status: 400 });
    }

    const buffer = Buffer.from(await file.arrayBuffer());
    const analysis = await analyzeImageBuffer(buffer, file.type || "image/png");
    const queryVecStr = formatPgVector(analysis.embedding);

    // Fetch indexed reference images joined across BOTH scam_reports and local_stores
    const rows = await sql`
      select
        i.id as image_id,
        coalesce(i.report_id, i.local_store_id) as ref_id,
        i.image_url,
        i.dhash,
        i.ocr_text,
        i.extracted_tokens,
        1 - (i.embedding <=> ${queryVecStr}::vector) as vec_similarity,
        coalesce(r.id, l.id) as id,
        coalesce(r.title, l.store_name) as title,
        coalesce(r.target, l.target) as target,
        coalesce(r.category, 'service_review') as category,
        coalesce(r.verdict, l.verdict) as verdict,
        coalesce(r.trust_score, l.trust_score) as trust_score,
        coalesce(r.report_count, l.report_count) as report_count,
        coalesce(r.amount_lost_avg, 'Not specified') as amount_lost_avg,
        coalesce(r.highlighted_reason, l.highlighted_reason) as highlighted_reason,
        coalesce(r.summary, l.summary) as summary,
        r.ordered_item,
        r.received_item,
        coalesce(r.ai_signals, l.ai_signals) as ai_signals,
        coalesce(r.proof_urls, l.proof_urls) as proof_urls,
        coalesce(r.scamoo_verified, l.scamoo_verified) as scamoo_verified,
        coalesce(r.scamoo_note, l.scamoo_note) as scamoo_note,
        coalesce(r.reported_by, l.reported_by) as reported_by
      from public.scam_report_images i
      left join public.scam_reports r on r.id = i.report_id
      left join public.local_stores l on l.id = i.local_store_id
      where coalesce(r.id, l.id) is not null
      order by i.embedding <=> ${queryVecStr}::vector asc
      limit 40
    `;

    const queryTokens = new Set(analysis.tokens);
    const queryOcrLower = analysis.ocrText.toLowerCase();

    interface MatchEntry {
      report: Record<string, unknown>;
      imageUrl: string;
      score: number;
      matchTypes: Array<"dhash" | "pgvector" | "ocr">;
    }

    const bestByReport = new Map<string, MatchEntry>();

    for (const row of rows) {
      const dhashSim = dHashSimilarity(analysis.dhash, String(row.dhash || ""));
      const vecSim = Number(row.vec_similarity || 0);

      const rowTokens = Array.isArray(row.extracted_tokens)
        ? (row.extracted_tokens as string[])
        : [];
      const targetLower = String(row.target || "").toLowerCase();
      const titleLower = String(row.title || "").toLowerCase();

      let ocrScore = 0;
      for (const tok of queryTokens) {
        if (
          rowTokens.includes(tok) ||
          targetLower.includes(tok) ||
          titleLower.includes(tok)
        ) {
          ocrScore = Math.max(ocrScore, 0.95);
        }
      }
      if (ocrScore === 0 && queryOcrLower.length >= 4) {
        if (targetLower.length >= 4 && queryOcrLower.includes(targetLower)) {
          ocrScore = 0.92;
        }
      }

      const matchTypes: Array<"dhash" | "pgvector" | "ocr"> = [];
      if (dhashSim >= 0.85) matchTypes.push("dhash");
      if (vecSim >= 0.88) matchTypes.push("pgvector");
      if (ocrScore >= 0.85) matchTypes.push("ocr");

      if (matchTypes.length === 0) continue;

      const combinedScore = Math.round(
        Math.max(dhashSim, vecSim, ocrScore) * 100
      );

      const refId = String(row.ref_id);
      const existing = bestByReport.get(refId);
      if (!existing || combinedScore > existing.score) {
        bestByReport.set(refId, {
          report: {
            id: String(row.id),
            title: String(row.title),
            target: String(row.target),
            category: row.category,
            verdict: row.verdict,
            trustScore: Number(row.trust_score),
            reportCount: Number(row.report_count),
            amountLostAvg: String(row.amount_lost_avg || "Not specified"),
            highlightedReason: String(row.highlighted_reason),
            summary: String(row.summary),
            orderedItem: row.ordered_item ? String(row.ordered_item) : undefined,
            receivedItem: row.received_item
              ? String(row.received_item)
              : undefined,
            aiSignals: Array.isArray(row.ai_signals) ? row.ai_signals : [],
            proofUrls: Array.isArray(row.proof_urls) ? row.proof_urls : [],
            scamooVerified: Boolean(row.scamoo_verified),
            scamooNote: row.scamoo_note ? String(row.scamoo_note) : undefined,
            reportedBy: String(row.reported_by),
            createdAt: "Matched in Neon",
          },
          imageUrl: String(row.image_url),
          score: combinedScore,
          matchTypes,
        });
      }
    }

    // Also check scam_reports + local_stores targets directly against OCR tokens
    if (queryTokens.size > 0) {
      const [fraudRows, storeRows] = await Promise.all([
        sql`select * from public.scam_reports order by created_at desc limit 50`,
        sql`select * from public.local_stores order by created_at desc limit 50`,
      ]);

      for (const r of fraudRows) {
        const refId = String(r.id);
        if (bestByReport.has(refId)) continue;
        const targetLower = String(r.target || "").toLowerCase();
        const titleLower = String(r.title || "").toLowerCase();
        const hit = Array.from(queryTokens).some(
          (t) => targetLower.includes(t) || titleLower.includes(t)
        );
        if (hit) {
          bestByReport.set(refId, {
            report: {
              id: refId,
              title: String(r.title),
              target: String(r.target),
              category: r.category,
              verdict: r.verdict,
              trustScore: Number(r.trust_score),
              reportCount: Number(r.report_count),
              amountLostAvg: String(r.amount_lost_avg || "Not specified"),
              highlightedReason: String(r.highlighted_reason),
              summary: String(r.summary),
              aiSignals: Array.isArray(r.ai_signals) ? r.ai_signals : [],
              proofUrls: Array.isArray(r.proof_urls) ? r.proof_urls : [],
              scamooVerified: Boolean(r.scamoo_verified),
              scamooNote: r.scamoo_note ? String(r.scamoo_note) : undefined,
              reportedBy: String(r.reported_by),
              createdAt: "OCR Matched in Neon",
            },
            imageUrl: "",
            score: 92,
            matchTypes: ["ocr"],
          });
        }
      }

      for (const l of storeRows) {
        const refId = String(l.id);
        if (bestByReport.has(refId)) continue;
        const targetLower = String(l.target || "").toLowerCase();
        const nameLower = String(l.store_name || "").toLowerCase();
        const hit = Array.from(queryTokens).some(
          (t) => targetLower.includes(t) || nameLower.includes(t)
        );
        if (hit) {
          bestByReport.set(refId, {
            report: {
              id: refId,
              title: String(l.store_name),
              target: String(l.target),
              category: "service_review",
              verdict: l.verdict,
              trustScore: Number(l.trust_score),
              reportCount: Number(l.report_count),
              amountLostAvg: "Not specified",
              highlightedReason: String(l.highlighted_reason),
              summary: String(l.summary),
              aiSignals: Array.isArray(l.ai_signals) ? l.ai_signals : [],
              proofUrls: Array.isArray(l.proof_urls) ? l.proof_urls : [],
              scamooVerified: Boolean(l.scamoo_verified),
              scamooNote: l.scamoo_note ? String(l.scamoo_note) : undefined,
              reportedBy: String(l.reported_by),
              createdAt: "OCR Matched in Neon Local Stores",
            },
            imageUrl: "",
            score: 92,
            matchTypes: ["ocr"],
          });
        }
      }
    }

    const matches = Array.from(bestByReport.values()).sort(
      (a, b) => b.score - a.score
    );

    return NextResponse.json({
      matched: matches.length > 0,
      ocrText: analysis.ocrText,
      tokens: analysis.tokens,
      matches,
    });
  } catch (error) {
    console.error("Image match error:", error);
    return NextResponse.json(
      { matched: false, ocrText: "", tokens: [], matches: [] },
      { status: 500 }
    );
  }
}
