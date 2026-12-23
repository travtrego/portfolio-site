import { notFound } from "next/navigation";
import Link from "next/link";
import ProjectCard from "@/components/ProjectCard";
import { projectCategories, projectSlug } from "@/lib/project-routing";

export function generateStaticParams() {
  return projectCategories.flatMap(({ projects }) => projects.map(project => ({ slug: projectSlug(project) })));
}
export default async function ProjectDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const category = projectCategories.find(c => c.projects.some(p => projectSlug(p) === slug));
  const project = category?.projects.find(p => projectSlug(p) === slug);
  if (!category || !project) notFound();
  return (
    <main className="site-shell editorial-detail">
      <Link href={category.href} className="text-link">← {category.title}</Link>
      <header className="editorial-page-header">
        <p className="eyebrow">{category.title}</p><h1>{project.title}</h1>
        {project.summary && <p>{project.summary}</p>}
      </header>
      <ProjectCard project={{ ...project, summary: undefined }} accent={category.accent} />
    </main>
  );
}
