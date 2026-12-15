import { NextResponse } from "next/server";
import { sql } from "@/lib/neon";

export async function POST(request: Request) {
  if (!sql) {
    return NextResponse.json({ ok: false, skipped: true });
  }

  try {
    const body = await request.json();
    const { userEmail, item } = body;

    if (!userEmail || !item?.id) {
      return NextResponse.json(
        { error: "userEmail and item are required" },
        { status: 400 }
      );
    }

    await sql`
      insert into public.scan_history (
        id,
        user_email,
        query,
        detected_as,
        verdict,
        trust_score,
        checked_at
      )
      values (
        ${String(item.id)},
        ${String(userEmail)},
        ${String(item.query ?? "")},
        ${String(item.detectedAs ?? "")},
        ${String(item.verdict ?? "caution")},
        ${Number(item.trustScore ?? 50)},
        ${String(item.checkedAt ?? new Date().toISOString())}
      )
      on conflict (id) do nothing
    `;

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Failed to save scan history to Neon:", error);
    return NextResponse.json(
      { error: "Failed to save scan history" },
      { status: 500 }
    );
  }
}
