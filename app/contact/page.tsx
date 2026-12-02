import type { Metadata } from "next";
import { ContactPageView } from "@/components/FourPointsPages";
import { getPublishedPage, getPublishedProjects } from "@/lib/cms";

export const metadata: Metadata = { title: "Contact", description: "Start a private property conversation with FourPoints Realty." };

export const dynamic = "force-dynamic";

export default async function ContactPage() {
  const [content, projects] = await Promise.all([
    getPublishedPage("contact"),
    getPublishedProjects(),
  ]);
  return <ContactPageView content={content} projects={projects} />;
}
