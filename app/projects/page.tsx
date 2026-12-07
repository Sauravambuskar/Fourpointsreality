import type { Metadata } from "next";
import BnwProjectsIndex from "@/components/BnwProjectsIndex";
import { getPublishedProjects } from "@/lib/cms";
import { JsonLd } from "@/components/JsonLd";
import { absoluteUrl, createPageMetadata, SITE_URL } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Dubai & Ras Al Khaimah Property Projects",
  description:
    "Compare selected branded residences and hotel apartments by BNW Developments across Dubai and Ras Al Khaimah, UAE.",
  path: "/projects",
  image: "/media/projects/orvessa-v3.png",
  imageAlt: "Selected UAE property projects presented by FourPoints Realty",
});

export const dynamic = "force-dynamic";

export default async function ProjectsPage() {
  const projects = await getPublishedProjects();
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          "@id": `${SITE_URL}/projects#webpage`,
          url: `${SITE_URL}/projects`,
          name: "Dubai & Ras Al Khaimah Property Projects",
          description:
            "Selected branded residences and hotel apartments across Dubai and Ras Al Khaimah.",
          isPartOf: { "@id": `${SITE_URL}/#website` },
          about: { "@id": `${SITE_URL}/#organization` },
          mainEntity: {
            "@type": "ItemList",
            itemListElement: projects.map((project, index) => ({
              "@type": "ListItem",
              position: index + 1,
              url: absoluteUrl(`/projects/${project.slug}`),
              name: project.name,
              image: absoluteUrl(project.image),
            })),
          },
          inLanguage: "en",
        }}
      />
      <BnwProjectsIndex projects={projects} />
    </>
  );
}
