import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProjectLanding from "@/components/ProjectLanding";
import { projects } from "@/components/siteData";
import { getPublishedProject } from "@/lib/cms";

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
    return { title: "Project not found" };
  }

  return {
    title: project.name,
    description: project.description,
    openGraph: {
      title: `${project.name} | FourPoints Realty`,
      description: project.description,
    },
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = await getPublishedProject(slug);
  if (!project) notFound();

  return <ProjectLanding project={project} />;
}
