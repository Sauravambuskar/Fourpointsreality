import type { Metadata } from "next";
import { ContactPageView } from "@/components/FourPointsPages";
import { getPublishedPage, getPublishedProjects } from "@/lib/cms";
import { JsonLd } from "@/components/JsonLd";
import { createPageMetadata, SITE_URL } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Contact Our Property Advisors",
  description:
    "Contact FourPoints Realty to discuss selected Dubai and UAE residences, project information or a property advisory requirement.",
  path: "/contact",
  image: "/images/advisory-lifestyle.png",
  imageAlt: "A FourPoints Realty property consultation",
});

export const dynamic = "force-dynamic";

export default async function ContactPage() {
  const [content, projects] = await Promise.all([
    getPublishedPage("contact"),
    getPublishedProjects(),
  ]);
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ContactPage",
          "@id": `${SITE_URL}/contact#webpage`,
          url: `${SITE_URL}/contact`,
          name: "Contact FourPoints Realty",
          isPartOf: { "@id": `${SITE_URL}/#website` },
          about: { "@id": `${SITE_URL}/#organization` },
          inLanguage: "en",
        }}
      />
      <ContactPageView content={content} projects={projects} />
    </>
  );
}
