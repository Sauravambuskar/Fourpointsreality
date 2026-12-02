import { NextResponse } from "next/server";
import { z } from "zod";
import { createClient } from "@/lib/supabase/server";

const optionalText = (max: number) => z.string().trim().max(max).nullable().optional();
const leadSchema = z.object({
  name: z.string().trim().min(1).max(200),
  email: z.string().trim().email().max(320),
  phone: z.string().trim().min(3).max(40),
  project: optionalText(200),
  message: optionalText(4000),
  source: z.string().trim().min(1).max(100).default("fourpoints-form"),
  consent_contact: z.literal(true),
  consent_privacy: z.literal(true),
  utm_source: optionalText(255),
  utm_medium: optionalText(255),
  utm_campaign: optionalText(255),
  utm_term: optionalText(255),
  utm_content: optionalText(255),
  referrer: optionalText(2000),
  landing_page: optionalText(2000),
  website: z.string().max(0).optional(),
});

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const parsed = leadSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Please complete all required fields and consent options." }, { status: 422 });
  }

  const { website: _honeypot, ...lead } = parsed.data;
  const supabase = await createClient();
  const { error } = await supabase.from("leads").insert(lead);
  if (error) {
    console.error("Lead insert failed", error.code);
    return NextResponse.json({ error: "We could not send your enquiry. Please try again." }, { status: 500 });
  }

  return NextResponse.json({ ok: true }, { status: 201 });
}
