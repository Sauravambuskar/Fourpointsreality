import type { Metadata } from "next";
import { AboutPageView } from "@/components/FourPointsPages";
import { getPublishedPage } from "@/lib/cms";

export const metadata: Metadata = { title: "About", description: "Learn about FourPoints Realty's considered approach to property advisory." };

export const dynamic = "force-dynamic";

export default async function AboutPage() {
  const content = await getPublishedPage("about");
  return <AboutPageView content={content} />;
}
