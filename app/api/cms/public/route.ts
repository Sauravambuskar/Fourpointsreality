import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { projects } from "@/components/siteData";

export async function GET(request: NextRequest) {
  const kind = request.nextUrl.searchParams.get("kind");
  if (kind !== "project") return NextResponse.json({ error: "Unsupported content type." }, { status: 400 });
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("cms_entries")
    .select("slug,title,content,sort_order")
    .eq("kind", "project")
    .eq("status", "published")
    .order("sort_order");
  if (error) {
    return NextResponse.json({ entries: projects.map((project) => ({ slug: project.slug, title: project.name, content: { area: project.area } })) });
  }
  return NextResponse.json({ entries: data }, { headers: { "Cache-Control": "public, max-age=60, stale-while-revalidate=300" } });
}
