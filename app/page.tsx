import HomeExperience from "@/components/HomeExperience";
import type { Metadata } from "next";
import { getPublishedPage, getPublishedProjects } from "@/lib/cms";

export const metadata: Metadata = {
  title: "Dubai & UAE Property Advisory",
  description: "Explore selected Dubai and UAE residences with clear project information and considered property guidance from FourPoints Realty.",
  alternates: {
    canonical: "https://www.fourpointsrealty.in/",
  },
};

export const dynamic = "force-dynamic";

export default async function Home() {
  const [projects, pageContent] = await Promise.all([
    getPublishedProjects(),
    getPublishedPage("home"),
  ]);
  return <HomeExperience initialProjects={projects} pageContent={pageContent} />;
}
