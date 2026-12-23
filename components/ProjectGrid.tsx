import type { ReactNode } from "react";
import Link from "next/link";
import type { Project } from "@/lib/content";
import { projectHref, shortProjectDescription } from "@/lib/project-routing";
import EditorialProject from "@/components/EditorialProject";

export default function ProjectGrid({ title, description, projects, accent, children }: { title: string; description: string; projects: Project[]; accent: string; children?: ReactNode }) {
  const focused = projects.slice(0, 3);
  const additional = projects.slice(3);
  return (
    <main className="site-shell">
      <header className="editorial-page-header" style={{ borderColor: accent }}>
        <p className="eyebrow">Portfolio / {String(projects.length).padStart(2, "0")} projects</p>
        <h1>{title}</h1><p>{description}</p>
      </header>
      {focused.length > 0 ? (
        <section className="editorial-grid" aria-label={title + " projects"}>
          {focused.map((project, index) => <EditorialProject key={project.title} project={project} index={index} category={title} featured={index === 0 && focused.length >= 3} />)}
        </section>
      ) : <p className="mt-8 text-[var(--muted)]">Nothing here yet — first project is in the works.</p>}
      {additional.length > 0 && <section className="more-projects"><h2>More projects</h2>
        {additional.map(project => <Link key={project.title} href={projectHref(project)} className="more-project-link"><strong>{project.title}</strong><span>{shortProjectDescription(project)}</span><span aria-hidden>↗</span></Link>)}
      </section>}
      {children}
    </main>
  );
}
