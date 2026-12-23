"use client";

import { useState, type CSSProperties } from "react";
import { projectImageShapes } from "@/lib/project-image-shapes";
import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/lib/content";

export default function ProjectCard({ project, accent }: { project: Project; accent: string }) {
  const [lightbox, setLightbox] = useState<{ src: string; alt: string } | null>(null);

  const hasImprovements = Boolean(project.improvements?.length);
  const hasNextSteps = Boolean(project.nextSteps?.length);
  const hasImages = Boolean(project.images?.length);

  const textContent = (
    <>
      <div className="flex items-center justify-between gap-2">
        <p className="eyebrow">Project overview</p>
        {project.comingSoon && (
          <span className="shrink-0 rounded-full border border-dashed border-[var(--border)] px-2 py-0.5 text-xs text-[var(--muted)]">
            In progress
          </span>
        )}
      </div>
      {project.summary && (
        <p className="mt-2 text-[15px] font-semibold leading-snug text-[var(--foreground)]">
          {project.summary}
        </p>
      )}
      <p className="mt-2 text-sm text-[var(--muted)]">{project.description}</p>
      {(project.github || project.demo || project.caseStudy) && (
        <div className="mt-4 flex flex-wrap gap-2">
          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-1 text-xs font-semibold"
              style={{ backgroundColor: accent, color: "var(--on-accent)" }}
            >
              {project.demoLabel ?? "Live demo"} ↗
            </a>
          )}
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="border-b px-1 py-1 text-xs font-semibold"
              style={{ borderColor: accent, color: accent }}
            >
              GitHub ↗
            </a>
          )}
          {project.caseStudy && (
            <Link
              href={project.caseStudy}
              className="border-b px-1 py-1 text-xs font-semibold"
              style={{ borderColor: accent, color: accent }}
            >
              Case study →
            </Link>
          )}
        </div>
      )}
      {project.tags && project.tags.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="border border-[var(--border)] px-2 py-1 text-xs font-medium text-[var(--muted)]"
            >
              {tag}
            </span>
          ))}
        </div>
      )}
    </>
  );

  const learnContent = (hasImprovements || hasNextSteps) && (
    <div
      className={`mt-4 grid gap-4 sm:col-start-1 sm:row-start-2${
        hasImprovements && hasNextSteps ? " sm:grid-cols-2" : ""
      }`}
    >
      {project.improvements && project.improvements.length > 0 && (
        <div>
          <p className="text-xs font-medium uppercase tracking-wide text-[var(--muted)]">
            Areas for improvement
          </p>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-[var(--muted)]">
            {project.improvements.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      )}
      {project.nextSteps && project.nextSteps.length > 0 && (
        <div>
          <p className="text-xs font-medium uppercase tracking-wide text-[var(--muted)]">Opportunities to learn</p>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-[var(--muted)]">
            {project.nextSteps.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );

  const imageContent = project.images && project.images.length > 0 && (
    <div className="project-detail-gallery mt-4 grid min-w-0 gap-3 sm:col-start-2 sm:row-start-1 sm:row-end-3 sm:mt-0">
      {project.images.map((image) => (
        <button
          key={image.src}
          type="button"
          onClick={() => setLightbox(image)}
          className="project-detail-image group relative w-full cursor-zoom-in overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--background)]"
          style={projectImageShapes[image.src] ? { "--image-ratio": projectImageShapes[image.src].join(" / ") } as CSSProperties : undefined}
        >
          <Image
            src={image.src}
            alt={image.alt}
            fill
            sizes="(min-width: 640px) 208px, 100vw"
            className="object-contain p-1"
          />
          <span className="absolute inset-0 flex items-center justify-center bg-black/0 opacity-0 transition-all group-hover:bg-black/40 group-hover:opacity-100">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="white"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-6 w-6 drop-shadow"
            >
              <circle cx="11" cy="11" r="7" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
              <line x1="11" y1="8" x2="11" y2="14" />
              <line x1="8" y1="11" x2="14" y2="11" />
            </svg>
          </span>
        </button>
      ))}
    </div>
  );

  const content = (
    <div
      className={hasImages ? "min-w-0 sm:grid sm:grid-cols-[minmax(0,1fr)_minmax(0,13rem)] sm:items-start sm:gap-x-6" : "min-w-0"}
    >
      <div className="min-w-0 sm:col-start-1 sm:row-start-1">{textContent}</div>
      {imageContent}
      {learnContent}
    </div>
  );

  return (
    <>
      {project.comingSoon ? (
        <div
          className="border border-dashed bg-[var(--card)] p-6"
          style={{ borderColor: accent }}
        >
          {content}
        </div>
      ) : (
        <div
          className="project-card bg-[var(--card)] border border-[var(--border)] p-6"
        >
          {content}
        </div>
      )}
      {lightbox && (
        <div
          className="fixed inset-0 z-50 flex cursor-zoom-out items-center justify-center bg-black/80 p-6"
          onClick={() => setLightbox(null)}
        >
          <button
            type="button"
            aria-label="Close"
            className="absolute right-5 top-5 text-3xl leading-none text-white/80 hover:text-white"
            onClick={() => setLightbox(null)}
          >
            ✕
          </button>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={lightbox.src}
            alt={lightbox.alt}
            className="max-h-[88vh] max-w-[92vw] rounded-lg object-contain shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </>
  );
}
