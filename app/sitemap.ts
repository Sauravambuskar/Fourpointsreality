import type { MetadataRoute } from "next";
import { getPublishedProjects } from "@/lib/cms";
import { absoluteUrl } from "@/lib/seo";

const publicPages = ["", "/about", "/services", "/projects", "/contact", "/privacy-policy", "/cookie-policy"];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const projects = await getPublishedProjects();

  return [
    ...publicPages.map((path) => ({ url: absoluteUrl(path || "/") })),
    ...projects.map((project) => ({
      url: absoluteUrl(`/projects/${project.slug}`),
      images: [absoluteUrl(project.heroImage || project.image)],
    })),
  ];
}
