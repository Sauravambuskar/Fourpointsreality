import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { createClient } from "@/lib/supabase/server";

const optionalText = (max: number) => z.string().max(max).nullable().optional();
const visitSchema = z.object({
  landing_page: optionalText(2000),
  referrer: optionalText(2000),
  utm_source: optionalText(255),
  utm_medium: optionalText(255),
  utm_campaign: optionalText(255),
  utm_term: optionalText(255),
  utm_content: optionalText(255),
});

export async function POST(request: NextRequest) {
  const parsed = visitSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ ok: false }, { status: 400 });
  const forwarded = request.headers.get("x-forwarded-for");
  const supabase = await createClient();
  const { error } = await supabase.from("page_visits").insert({
    ...parsed.data,
    country: request.headers.get("x-vercel-ip-country"),
    region: request.headers.get("x-vercel-ip-country-region"),
    city: request.headers.get("x-vercel-ip-city"),
    ip: forwarded?.split(",")[0]?.trim() || null,
    user_agent: request.headers.get("user-agent")?.slice(0, 1000) || null,
  });
  return NextResponse.json({ ok: !error }, { status: error ? 500 : 201 });
}
