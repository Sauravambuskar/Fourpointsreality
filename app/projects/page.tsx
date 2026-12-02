import type { Metadata } from "next";
import BnwProjectsIndex from "@/components/BnwProjectsIndex";
import { getPublishedProjects } from "@/lib/cms";

export const metadata: Metadata = {
  title: "Featured BNW Projects",
  description: "Explore selected BNW Developments residences in Dubai and Ras Al Khaimah.",
};

export const dynamic = "force-dynamic";

export default async function ProjectsPage() {
  const projects = await getPublishedProjects();
  return <BnwProjectsIndex projects={projects} />;
}
