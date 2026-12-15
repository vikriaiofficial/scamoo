import { NextResponse } from "next/server";
import { sql } from "@/lib/neon";

export async function POST(request: Request) {
  if (!sql) {
    return NextResponse.json({ ok: false, skipped: true });
  }

  try {
    const body = await request.json();
    const { email, name, mobile, anonymousId, useAnonymousPublicly } = body;

    if (!email) {
      return NextResponse.json({ error: "Email is required" }, { status: 400 });
    }

    await sql`
      insert into public.profiles (
        email,
        name,
        mobile,
        anonymous_id,
        use_anonymous_publicly
      )
      values (
        ${email},
        ${name ?? ""},
        ${mobile ?? ""},
        ${anonymousId ?? ""},
        ${Boolean(useAnonymousPublicly ?? true)}
      )
      on conflict (email) do update set
        name = excluded.name,
        mobile = excluded.mobile,
        anonymous_id = excluded.anonymous_id,
        use_anonymous_publicly = excluded.use_anonymous_publicly
    `;

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Failed to save profile to Neon:", error);
    return NextResponse.json(
      { error: "Failed to save profile" },
      { status: 500 }
    );
  }
}
