import "server-only";
import { z } from "zod";
import { createClient } from "@/lib/supabase/server";
import { projects, type FeaturedProject } from "@/components/siteData";

export type CmsKind = "project" | "post" | "page";
export type CmsStatus = "draft" | "published";

export interface CmsEntry {
  id: number;
  kind: CmsKind;
  slug: string;
  title: string;
  status: CmsStatus;
  sort_order: number;
  content: Record<string, unknown>;
  created_at: string;
  updated_at: string;
  published_at: string | null;
}

const galleryItem = z.object({ src: z.string().min(1), alt: z.string().default("") });
const projectContent = z.object({
  area: z.string(), kind: z.string(), price: z.string(), completion: z.string(), residences: z.string(),
  partner: z.string().optional(), brand: z.string().optional(), tagline: z.string().optional(),
  image: z.string(), imageFit: z.enum(["cover", "contain"]).optional(), heroImage: z.string().optional(), heroPosition: z.string().optional(),
  brochure: z.string(), description: z.string(), overview: z.string(),
  amenities: z.array(z.string()), residenceTypes: z.array(z.string()), locationHighlights: z.array(z.string()), gallery: z.array(galleryItem),
});
async function publishedEntries(kind: CmsKind) {
  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("cms_entries")
      .select("*")
      .eq("kind", kind)
      .eq("status", "published")
      .order("sort_order", { ascending: true })
      .order("updated_at", { ascending: false });
    if (error) return null;
    return (data || []) as CmsEntry[];
  } catch {
    return null;
  }
}

export async function getPublishedProjects(): Promise<FeaturedProject[]> {
  const entries = await publishedEntries("project");
  if (entries === null) return [...projects];
  const parsed = entries.flatMap((entry) => {
    const content = projectContent.safeParse(entry.content);
    return content.success ? [{ slug: entry.slug, name: entry.title, ...content.data } satisfies FeaturedProject] : [];
  });
  return parsed;
}

export async function getPublishedProject(slug: string): Promise<FeaturedProject | undefined> {
  const all = await getPublishedProjects();
  return all.find((project) => project.slug === slug);
}

export async function getPublishedPage(slug: "home" | "about" | "contact") {
  const entries = await publishedEntries("page");
  if (entries === null) return {};
  return entries.find((entry) => entry.slug === slug)?.content ?? {};
}
