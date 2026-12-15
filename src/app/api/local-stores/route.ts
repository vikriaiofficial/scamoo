import { NextResponse } from "next/server";
import { sql } from "@/lib/neon";
import { formatPgVector } from "@/lib/imageMatching";

export async function GET() {
  if (!sql) {
    return NextResponse.json({ stores: [] });
  }

  try {
    const rows = await sql`
      select
        id,
        store_name,
        target,
        location_or_handle,
        verdict,
        trust_score,
        report_count,
        after_sales_rating,
        owner_behavior,
        pricing_check,
        review_authenticity,
        highlighted_reason,
        summary,
        ai_signals,
        proof_urls,
        scamoo_verified,
        scamoo_note,
        reported_by
      from public.local_stores
      order by created_at desc
      limit 50
    `;

    const stores = rows.map((row) => ({
      id: String(row.id),
      title: String(row.store_name),
      storeName: String(row.store_name),
      target: String(row.target),
      locationOrHandle: String(row.location_or_handle || "Local Store / Service"),
      category: "service_review" as const,
      verdict: row.verdict,
      trustScore: Number(row.trust_score),
      reportCount: Number(row.report_count),
      amountLostAvg: "Not specified",
      afterSalesRating: String(row.after_sales_rating || "Not rated"),
      ownerBehavior: String(row.owner_behavior || "Not specified"),
      pricingCheck: String(row.pricing_check || "Not specified"),
      reviewAuthenticity: String(row.review_authenticity || "Community Submitted"),
      highlightedReason: String(row.highlighted_reason),
      summary: String(row.summary),
      aiSignals: Array.isArray(row.ai_signals) ? row.ai_signals : [],
      proofUrls: Array.isArray(row.proof_urls) ? row.proof_urls : [],
      scamooVerified: Boolean(row.scamoo_verified),
      scamooNote: row.scamoo_note ? String(row.scamoo_note) : undefined,
      reportedBy: String(row.reported_by),
      createdAt: "Synced from Neon Local Stores",
    }));

    return NextResponse.json({ stores });
  } catch (error) {
    console.error("Failed to fetch local stores from Neon:", error);
    return NextResponse.json({ stores: [] }, { status: 500 });
  }
}

export async function POST(request: Request) {
  if (!sql) {
    return NextResponse.json({ ok: false, skipped: true });
  }

  try {
    const body = await request.json();
    const { store, proofUrls = [], proofImages = [] } = body;

    if (!store?.id) {
      return NextResponse.json(
        { error: "Store payload is required" },
        { status: 400 }
      );
    }

    const storeId = String(store.id);
    const storeName = String(store.storeName || store.title || store.target || "Local Store");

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
        pricing_check,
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
        ${storeId},
        ${storeName},
        ${String(store.target || storeName)},
        ${String(store.locationOrHandle || "Local Store / Service")},
        ${String(store.verdict ?? "suspicious")},
        ${Number(store.trustScore ?? 35)},
        ${Number(store.reportCount ?? 1)},
        ${String(store.afterSalesRating ?? "Not rated")},
        ${String(store.ownerBehavior ?? "Not specified")},
        ${String(store.pricingCheck ?? "Not specified")},
        ${String(store.reviewAuthenticity ?? "Community Submitted")},
        ${String(store.highlightedReason ?? "")},
        ${String(store.summary ?? "")},
        ${JSON.stringify(Array.isArray(store.aiSignals) ? store.aiSignals : [])}::jsonb,
        ${JSON.stringify(Array.isArray(proofUrls) ? proofUrls : [])}::jsonb,
        ${Boolean(store.scamooVerified)},
        ${store.scamooNote ?? null},
        ${String(store.reportedBy ?? "Anonymous")}
      )
      on conflict (id) do nothing
    `;

    if (Array.isArray(proofImages)) {
      for (let i = 0; i < proofImages.length; i++) {
        const img = proofImages[i];
        if (!img?.url || !img?.dhash || !Array.isArray(img?.embedding)) continue;
        const imgId = `${storeId}-img-${i}-${Date.now()}`;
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
            ${storeId},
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
    console.error("Failed to save local store to Neon:", error);
    return NextResponse.json(
      { error: "Failed to save local store" },
      { status: 500 }
    );
  }
}
