import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/lib/content";
import type { CSSProperties } from "react";
import { projectImageShapes } from "@/lib/project-image-shapes";
import { projectHref, projectTeaser } from "@/lib/project-routing";

function GameArtwork({ cardGame }: { cardGame: boolean }) {
  return cardGame ? (
    <svg aria-hidden="true" className="game-artwork" viewBox="0 0 240 150" fill="none" stroke="currentColor" strokeWidth="1.25">
      <path opacity=".18" d="M24 123 213 123M36 31 36 118M203 31 203 118M18 73H223" strokeDasharray="3 6"/>
      <g transform="translate(56 17) rotate(-12 37 53)" opacity=".5">
        <rect width="74" height="106" rx="6"/>
        <rect x="7" y="7" width="60" height="92" rx="3" strokeDasharray="2 5"/>
      </g>
      <g transform="translate(111 24) rotate(9 37 53)">
        <rect width="74" height="106" rx="6"/>
        <rect x="7" y="7" width="60" height="60" rx="3"/>
        <path d="M17 50 37 22 57 50ZM14 80H59M14 88H48M14 96H40" opacity=".8"/>
        <circle cx="59" cy="96" r="4" opacity=".65"/>
      </g>
      <circle cx="24" cy="122" r="2" fill="currentColor"/><circle cx="213" cy="122" r="2" fill="currentColor"/>
    </svg>
  ) : (
    <svg aria-hidden="true" className="game-artwork" viewBox="0 0 240 150" fill="none" stroke="currentColor" strokeWidth="1.15">
      <circle cx="148" cy="75" r="45" opacity=".8"/>
      <path d="M106 92c15-25 50-47 85-48M120 112c21-32 40-44 68-47M104 75c24 10 57 30 67 41" opacity=".25"/>
      <ellipse cx="148" cy="75" rx="85" ry="20" transform="rotate(-24 148 75)" opacity=".5"/>
      <circle cx="100" cy="39" r="7" opacity=".65"/>
      <g fill="currentColor" stroke="none" opacity=".7">
        <circle cx="22" cy="37" r="1.4"/><circle cx="49" cy="85" r="1.2"/><circle cx="72" cy="23" r="1.1"/><circle cx="212" cy="18" r="1.5"/><circle cx="216" cy="107" r="1.2"/><circle cx="38" cy="133" r="1.5"/><circle cx="193" cy="132" r="1.2"/>
      </g><path d="M76 111h10M81 106v10M212 39h8M216 35v8" opacity=".6"/>
    </svg>
  );
}

export default function EditorialProject({ project, category, index, featured = false }: { project: Project; category?: string; index?: number; featured?: boolean }) {
  const image = project.images?.[0];
  const shape = image && projectImageShapes[image.src];
  const portrait = shape && shape[0] < shape[1];
  const isGame = category === "Video Games";
  return (
    <article className={`editorial-project ${featured ? "editorial-project--featured" : ""}`}>
      <Link href={projectHref(project)} className="editorial-project-link">
        <div className={`project-art ${image ? "project-art--image" : "project-art--placeholder"} ${portrait ? "project-art--portrait" : ""}`} style={shape ? { "--image-ratio": `${shape[0]} / ${shape[1]}` } as CSSProperties : undefined}>
          {image ? (
            <Image src={image.src} alt={image.alt} fill sizes={featured ? "(max-width: 800px) 100vw, 65vw" : "(max-width: 800px) 100vw, 40vw"} className="project-art-image" />
          ) : (
            <div className={`project-art-placeholder ${isGame ? "project-art-placeholder--game" : ""}`}><span>{category ?? "Walrus Productions"}</span>{isGame && <GameArtwork cardGame={project.title.startsWith("RyuuPlay")} />}<strong>{project.title}</strong></div>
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
