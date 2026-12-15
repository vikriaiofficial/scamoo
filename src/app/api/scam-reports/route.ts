import { NextResponse } from "next/server";
import { sql } from "@/lib/neon";
import { formatPgVector } from "@/lib/imageMatching";

export async function GET() {
  if (!sql) {
    return NextResponse.json({ reports: [] });
  }

  try {
    const rows = await sql`
      select
        id,
        title,
        target,
        category,
        verdict,
        trust_score,
        report_count,
        amount_lost_avg,
        highlighted_reason,
        summary,
        ordered_item,
        received_item,
        ai_signals,
        proof_urls,
        scamoo_verified,
        scamoo_note,
        reported_by
      from public.scam_reports
      order by created_at desc
      limit 50
    `;

    const reports = rows.map((row) => ({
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
      receivedItem: row.received_item ? String(row.received_item) : undefined,
      aiSignals: Array.isArray(row.ai_signals) ? row.ai_signals : [],
      proofUrls: Array.isArray(row.proof_urls) ? row.proof_urls : [],
      scamooVerified: Boolean(row.scamoo_verified),
      scamooNote: row.scamoo_note ? String(row.scamoo_note) : undefined,
      reportedBy: String(row.reported_by),
      createdAt: "Synced from Neon",
    }));

    return NextResponse.json({ reports });
  } catch (error) {
    console.error("Failed to fetch scam reports from Neon:", error);
    return NextResponse.json({ reports: [] }, { status: 500 });
  }
}

export async function POST(request: Request) {
  if (!sql) {
    return NextResponse.json({ ok: false, skipped: true });
  }

  try {
    const body = await request.json();
    const { report, proofUrls = [], proofImages = [] } = body;

    if (!report?.id) {
      return NextResponse.json(
        { error: "Report payload is required" },
        { status: 400 }
      );
    }

    const reportId = String(report.id);

    // Keep Fraud Reports and Local Stores cleanly separated in Neon
    if (report.category === "service_review") {
      await sql`
        insert into public.local_stores (
          id,
          store_name,
          target,
          location_or_handle,
          verdict,
          trust_score,
          report_count,
          after_sales_rating,
          owner_behavior,
          review_authenticity,
          highlighted_reason,
          summary,
          ai_signals,
          proof_urls,
          scamoo_verified,
          scamoo_note,
          reported_by
        )
        values (
          ${reportId},
          ${String(report.title || report.target)},
          ${String(report.target)},
          ${String(report.target)},
          ${String(report.verdict ?? "suspicious")},
          ${Number(report.trustScore ?? 35)},
          ${Number(report.reportCount ?? 1)},
          ${String(report.afterSalesRating ?? "Not rated")},
          ${String(report.ownerBehavior ?? "Not specified")},
          ${String(report.reviewAuthenticity ?? "Community Submitted")},
          ${String(report.highlightedReason ?? "")},
          ${String(report.summary ?? "")},
          ${JSON.stringify(Array.isArray(report.aiSignals) ? report.aiSignals : [])}::jsonb,
          ${JSON.stringify(Array.isArray(proofUrls) ? proofUrls : [])}::jsonb,
          ${Boolean(report.scamooVerified)},
          ${report.scamooNote ?? null},
          ${String(report.reportedBy ?? "Anonymous")}
        )
        on conflict (id) do nothing
      `;

      if (Array.isArray(proofImages)) {
        for (let i = 0; i < proofImages.length; i++) {
          const img = proofImages[i];
          if (!img?.url || !img?.dhash || !Array.isArray(img?.embedding)) continue;
          const imgId = `${reportId}-img-${i}-${Date.now()}`;
          const vecStr = formatPgVector(img.embedding);

          await sql`
            insert into public.scam_report_images (
              id,
              local_store_id,
              image_url,
              dhash,
              embedding,
              ocr_text,
              extracted_tokens
            )
            values (
              ${imgId},
              ${reportId},
              ${String(img.url)},
              ${String(img.dhash)},
              ${vecStr}::vector,
              ${String(img.ocrText ?? "")},
              ${JSON.stringify(Array.isArray(img.tokens) ? img.tokens : [])}::jsonb
            )
            on conflict (id) do nothing
          `;
        }
      }

      return NextResponse.json({ ok: true, table: "local_stores" });
    }

    await sql`
      insert into public.scam_reports (
        id,
        title,
        target,
        category,
        verdict,
        trust_score,
        report_count,
        amount_lost_avg,
        highlighted_reason,
        summary,
        ordered_item,
        received_item,
        ai_signals,
        proof_urls,
        scamoo_verified,
        scamoo_note,
        reported_by
      )
      values (
        ${reportId},
        ${String(report.title)},
        ${String(report.target)},
        ${String(report.category)},
        ${String(report.verdict ?? "fraud")},
        ${Number(report.trustScore ?? 15)},
        ${Number(report.reportCount ?? 1)},
        ${String(report.amountLostAvg ?? "Not specified")},
        ${String(report.highlightedReason ?? "")},
        ${String(report.summary ?? "")},
        ${report.orderedItem ?? null},
        ${report.receivedItem ?? null},
        ${JSON.stringify(Array.isArray(report.aiSignals) ? report.aiSignals : [])}::jsonb,
        ${JSON.stringify(Array.isArray(proofUrls) ? proofUrls : [])}::jsonb,
        ${Boolean(report.scamooVerified)},
        ${report.scamooNote ?? null},
        ${String(report.reportedBy ?? "Anonymous")}
      )
      on conflict (id) do nothing
    `;

    if (Array.isArray(proofImages)) {
      for (let i = 0; i < proofImages.length; i++) {
        const img = proofImages[i];
        if (!img?.url || !img?.dhash || !Array.isArray(img?.embedding)) continue;
        const imgId = `${reportId}-img-${i}-${Date.now()}`;
        const vecStr = formatPgVector(img.embedding);

        await sql`
          insert into public.scam_report_images (
            id,
            report_id,
            image_url,
            dhash,
            embedding,
            ocr_text,
            extracted_tokens
          )
          values (
            ${imgId},
            ${reportId},
            ${String(img.url)},
            ${String(img.dhash)},
            ${vecStr}::vector,
            ${String(img.ocrText ?? "")},
            ${JSON.stringify(Array.isArray(img.tokens) ? img.tokens : [])}::jsonb
          )
          on conflict (id) do nothing
        `;
      }
    }

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Failed to save scam report to Neon:", error);
    return NextResponse.json(
      { error: "Failed to save scam report" },
      { status: 500 }
    );
  }
}
