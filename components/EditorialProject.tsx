import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/lib/content";
import { projectHref, projectTeaser } from "@/lib/project-routing";

export default function EditorialProject({ project, category, index, featured = false }: { project: Project; category?: string; index?: number; featured?: boolean }) {
  const image = project.images?.[0];
  return (
    <article className={`editorial-project ${featured ? "editorial-project--featured" : ""}`}>
      <Link href={projectHref(project)} className="editorial-project-link">
        <div className="project-art">
          {image ? (
            <Image src={image.src} alt={image.alt} fill sizes={featured ? "(max-width: 800px) 100vw, 65vw" : "(max-width: 800px) 100vw, 40vw"} className="project-art-image" />
          ) : (
            <div className="project-art-placeholder"><span>{category ?? "Walrus Productions"}</span><strong>{project.title}</strong></div>
          )}
        </div>
        <div className="project-heading">
          <div>
            <p className="eyebrow">{category ?? (project.comingSoon ? "In progress" : "Project")}{index !== undefined ? ` / ${String(index + 1).padStart(2, "0")}` : ""}</p>
            <h3>{project.title}</h3>
          </div>
          <span aria-hidden className="project-arrow">↗</span>
        </div>
        <p className="project-teaser">{projectTeaser(project)}</p>
      </Link>
      {project.tags && project.tags.length > 0 && <p className="project-technologies">{project.tags.slice(0, 3).join(" · ")}</p>}
      <div className="project-actions">
        {project.caseStudy && <Link href={project.caseStudy}>Case study <span aria-hidden>→</span></Link>}
        {project.demo && <a href={project.demo} target="_blank" rel="noopener noreferrer">{project.demoLabel ?? "Live demo"} <span aria-hidden>↗</span></a>}
        {project.github && <a href={project.github} target="_blank" rel="noopener noreferrer">GitHub <span aria-hidden>↗</span></a>}
      </div>
    </article>
  );
}
