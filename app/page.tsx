import HomeExperience from "@/components/HomeExperience";
import type { Metadata } from "next";
import { getPublishedPage, getPublishedProjects } from "@/lib/cms";
import { JsonLd } from "@/components/JsonLd";
import { createPageMetadata, SITE_URL } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Dubai & UAE Property Advisory",
  description:
    "Explore selected Dubai and UAE residences with clear project information and considered property guidance from FourPoints Realty.",
  path: "/",
  imageAlt: "Selected Dubai residences presented by FourPoints Realty",
});

export const dynamic = "force-dynamic";

export default async function Home() {
  const [projects, pageContent] = await Promise.all([
    getPublishedProjects(),
    getPublishedPage("home"),
  ]);
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebPage",
          "@id": `${SITE_URL}/#webpage`,
          url: `${SITE_URL}/`,
          name: "Dubai & UAE Property Advisory",
          description:
            "Selected Dubai and UAE residences with clear project information and considered property guidance.",
          isPartOf: { "@id": `${SITE_URL}/#website` },
          about: { "@id": `${SITE_URL}/#organization` },
          inLanguage: "en",
        }}
      />
      <HomeExperience initialProjects={projects} pageContent={pageContent} />
    </>
  );
}
