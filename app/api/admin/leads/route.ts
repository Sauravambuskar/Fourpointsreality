import { NextResponse } from "next/server";
import { z } from "zod";
import { getAdminAccess } from "@/lib/admin";

const idsSchema = z.array(z.string().uuid()).min(1).max(2000);
const patchSchema = z.object({
  ids: idsSchema,
  patch: z.object({
    name: z.string().trim().min(1).max(200).optional(),
    email: z.string().trim().email().max(320).optional(),
    phone: z.string().trim().min(3).max(40).optional(),
    project: z.string().trim().max(200).nullable().optional(),
    status: z.enum(["new", "contacted", "qualified", "won", "lost"]).optional(),
    notes: z.string().max(4000).nullable().optional(),
  }),
});

async function access() {
  const result = await getAdminAccess();
  if (!result.isAdmin) return null;
  return result.supabase;
}

export async function PATCH(request: Request) {
  const supabase = await access();
  if (!supabase) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const parsed = patchSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Invalid update" }, { status: 422 });
  const { data, error } = await supabase
    .from("leads")
    .update(parsed.data.patch)
    .in("id", parsed.data.ids)
    .select();
  if (error) return NextResponse.json({ error: error.message }, { status: 400 });
  return NextResponse.json({ leads: data });
}

export async function DELETE(request: Request) {
  const supabase = await access();
  if (!supabase) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const parsed = z.object({ ids: idsSchema }).safeParse(await request.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Invalid delete" }, { status: 422 });
  const { error } = await supabase.from("leads").delete().in("id", parsed.data.ids);
  if (error) return NextResponse.json({ error: error.message }, { status: 400 });
  return NextResponse.json({ ok: true });
}
