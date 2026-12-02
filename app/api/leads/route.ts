import { NextResponse } from "next/server";
import { z } from "zod";
import { createClient } from "@/lib/supabase/server";

const optionalText = (max: number) => z.string().trim().max(max).nullable().optional();
const leadSchema = z.object({
  name: z.string().trim().min(1).max(200),
  email: z.string().trim().email().max(320),
  phone: z.string().trim().min(7).max(40).refine(
    (value) => value.replace(/\D/g, "").length >= 7 && value.replace(/\D/g, "").length <= 15,
    "Enter a valid phone number.",
  ),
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
  website: z.string().max(200).optional(),
});

const json = (body: Record<string, unknown>, status: number) => NextResponse.json(body, {
  status,
  headers: { "Cache-Control": "no-store" },
});

export async function POST(request: Request) {
  const requestId = crypto.randomUUID();
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return json({ error: "Invalid request.", requestId }, 400);
  }

  const parsed = leadSchema.safeParse(body);
  if (!parsed.success) {
    return json({ error: "Please enter valid contact details and accept both consent options.", requestId }, 422);
  }

  if (parsed.data.website?.trim()) {
    return json({ ok: true, requestId }, 201);
  }

  const { website: _honeypot, ...lead } = parsed.data;
  try {
    const supabase = await createClient();
    const { error } = await supabase.from("leads").insert(lead);
    if (error) {
      console.error("Lead insert failed", { requestId, code: error.code, source: lead.source, project: lead.project });
      return json({ error: "We could not send your enquiry. Please try again.", requestId }, 500);
    }
  } catch (error) {
    console.error("Lead service unavailable", { requestId, error });
    return json({ error: "The enquiry service is temporarily unavailable. Please try again.", requestId }, 503);
  }

  return json({ ok: true, requestId }, 201);
}
