import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProjectLanding from "@/components/ProjectLanding";
import { projects } from "@/components/siteData";
import { getPublishedProject } from "@/lib/cms";
import { JsonLd } from "@/components/JsonLd";
import { absoluteUrl, createPageMetadata, SITE_URL } from "@/lib/seo";

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = await getPublishedProject(slug);

  if (!project) {
    return {
      title: "Project not found",
      robots: { index: false, follow: false },
    };
  }

  return createPageMetadata({
    title: `${project.name} in ${project.area}`,
    description: project.description,
    path: `/projects/${project.slug}`,
    image: project.heroImage || project.image,
    imageAlt: `${project.name} in ${project.area}`,
  });
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = await getPublishedProject(slug);
  if (!project) notFound();

  const projectUrl = absoluteUrl(`/projects/${project.slug}`);

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "RealEstateListing",
              "@id": `${projectUrl}#listing`,
              url: projectUrl,
              name: project.name,
              description: project.description,
              image: [
                absoluteUrl(project.heroImage || project.image),
                ...project.gallery.map((image) => absoluteUrl(image.src)),
              ],
              contentLocation: {
                "@type": "Place",
                name: project.area,
              },
              publisher: { "@id": `${SITE_URL}/#organization` },
              isPartOf: { "@id": `${SITE_URL}/#website` },
              inLanguage: "en",
            },
            {
              "@type": "BreadcrumbList",
              "@id": `${projectUrl}#breadcrumb`,
              itemListElement: [
                {
                  "@type": "ListItem",
                  position: 1,
                  name: "Home",
                  item: `${SITE_URL}/`,
                },
                {
                  "@type": "ListItem",
                  position: 2,
                  name: "Projects",
                  item: `${SITE_URL}/projects`,
                },
                {
                  "@type": "ListItem",
                  position: 3,
                  name: project.name,
                  item: projectUrl,
                },
              ],
            },
          ],
        }}
      />
      <ProjectLanding project={project} />
    </>
  );
}
