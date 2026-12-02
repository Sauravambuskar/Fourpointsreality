import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { getAdminAccess } from "@/lib/admin";

const entrySchema = z.object({
  kind: z.enum(["project", "post", "page"]),
  slug: z.string().trim().min(1).max(120).regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  title: z.string().trim().min(1).max(250),
  status: z.enum(["draft", "published"]),
  sort_order: z.number().int().min(-10000).max(10000),
  content: z.record(z.string(), z.unknown()),
});

const updateSchema = entrySchema.extend({ id: z.number().int().positive() });

function revalidateContent(kind: "project" | "post" | "page", slug: string) {
  revalidatePath("/");
  if (kind === "project") {
    revalidatePath("/projects");
    revalidatePath(`/projects/${slug}`);
  }
  if (kind === "post") {
    revalidatePath("/blog");
    revalidatePath("/journal");
  }
  if (kind === "page") revalidatePath(`/${slug === "home" ? "" : slug}`);
}

export async function POST(request: Request) {
  const { supabase, isAdmin } = await getAdminAccess();
  if (!isAdmin) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const parsed = entrySchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Please check the required fields and slug format." }, { status: 422 });

  const payload = {
    ...parsed.data,
    published_at: parsed.data.status === "published" ? new Date().toISOString() : null,
  };
  const { data, error } = await supabase.from("cms_entries").insert(payload).select().single();
  if (error) return NextResponse.json({ error: error.message }, { status: 400 });
  revalidateContent(parsed.data.kind, parsed.data.slug);
  return NextResponse.json({ entry: data }, { status: 201 });
}

export async function PATCH(request: Request) {
  const { supabase, isAdmin } = await getAdminAccess();
  if (!isAdmin) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const parsed = updateSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Please check the required fields and slug format." }, { status: 422 });
  const { id, ...entry } = parsed.data;
  const payload = {
    ...entry,
    published_at: entry.status === "published" ? new Date().toISOString() : null,
  };
  const { data, error } = await supabase.from("cms_entries").update(payload).eq("id", id).select().single();
  if (error) return NextResponse.json({ error: error.message }, { status: 400 });
  revalidateContent(entry.kind, entry.slug);
  return NextResponse.json({ entry: data });
}

export async function DELETE(request: Request) {
  const { supabase, isAdmin } = await getAdminAccess();
  if (!isAdmin) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const parsed = z.object({ id: z.number().int().positive(), kind: z.enum(["project", "post", "page"]), slug: z.string() }).safeParse(await request.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Invalid delete request." }, { status: 422 });
  const { error } = await supabase.from("cms_entries").delete().eq("id", parsed.data.id);
  if (error) return NextResponse.json({ error: error.message }, { status: 400 });
  revalidateContent(parsed.data.kind, parsed.data.slug);
  return NextResponse.json({ ok: true });
}
