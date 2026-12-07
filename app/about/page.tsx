import type { Metadata } from "next";
import { AboutPageView } from "@/components/FourPointsPages";
import { getPublishedPage } from "@/lib/cms";
import { JsonLd } from "@/components/JsonLd";
import { createPageMetadata, SITE_URL } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "About Our Property Advisory",
  description:
    "Learn how FourPoints Realty evaluates locations, design, developer quality and long-term value for considered property decisions.",
  path: "/about",
  image: "/images/story-interior.png",
  imageAlt: "Contemporary residence selected by FourPoints Realty",
});

export const dynamic = "force-dynamic";

export default async function AboutPage() {
  const content = await getPublishedPage("about");
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "AboutPage",
          "@id": `${SITE_URL}/about#webpage`,
          url: `${SITE_URL}/about`,
          name: "About FourPoints Realty",
          isPartOf: { "@id": `${SITE_URL}/#website` },
          about: { "@id": `${SITE_URL}/#organization` },
          inLanguage: "en",
        }}
      />
      <AboutPageView content={content} />
    </>
  );
}
