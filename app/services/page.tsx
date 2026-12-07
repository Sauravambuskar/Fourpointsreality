import type { Metadata } from "next";
import { ServicesPageView } from "@/components/FourPointsPages";
import { JsonLd } from "@/components/JsonLd";
import { createPageMetadata, SITE_URL } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Property Advisory Services",
  description:
    "Residential, investment, land development, commercial leasing and construction guidance from FourPoints Realty.",
  path: "/services",
  image: "/images/advisory-lifestyle.png",
  imageAlt: "FourPoints Realty advisors reviewing property plans",
});

const serviceNames = [
  "Residential advisory",
  "Investment advisory",
  "Land development",
  "Commercial leasing",
  "Development and construction",
];

export default function ServicesPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebPage",
          "@id": `${SITE_URL}/services#webpage`,
          url: `${SITE_URL}/services`,
          name: "Property Advisory Services",
          isPartOf: { "@id": `${SITE_URL}/#website` },
          about: { "@id": `${SITE_URL}/#organization` },
          mainEntity: {
            "@type": "ItemList",
            itemListElement: serviceNames.map((name, index) => ({
              "@type": "ListItem",
              position: index + 1,
              item: {
                "@type": "Service",
                name,
                provider: { "@id": `${SITE_URL}/#organization` },
                areaServed: ["Dubai", "Ras Al Khaimah"],
              },
            })),
          },
          inLanguage: "en",
        }}
      />
      <ServicesPageView />
    </>
  );
}
