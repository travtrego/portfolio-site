"use client";

import { useState } from "react";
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
        <h3 className="text-lg font-bold">{project.title}</h3>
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
              className="rounded-full px-3 py-1 text-xs font-bold shadow-sm transition-transform hover:-translate-y-0.5"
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
              className="rounded-full border-2 px-3 py-1 text-xs font-bold transition-transform hover:-translate-y-0.5"
              style={{ borderColor: accent, color: accent }}
            >
              GitHub ↗
            </a>
          )}
          {project.caseStudy && (
            <Link
              href={project.caseStudy}
              className="rounded-full border-2 border-dashed px-3 py-1 text-xs font-bold transition-transform hover:-translate-y-0.5"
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
              className="rounded-full px-2 py-0.5 text-xs font-semibold"
              style={{ backgroundColor: accent, color: "var(--on-accent)" }}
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
    <div className="-mx-1 mt-4 flex snap-x gap-2 overflow-x-auto px-1 pb-1 sm:col-start-2 sm:row-start-1 sm:row-end-3 sm:mx-0 sm:mt-0 sm:w-52 sm:flex-col sm:overflow-visible sm:p-0">
      {project.images.map((image) => (
        <button
          key={image.src}
          type="button"
          onClick={() => setLightbox(image)}
          className="group relative aspect-[4/3] shrink-0 grow basis-[70%] snap-start cursor-zoom-in overflow-hidden rounded-lg border-2 border-[var(--border)] bg-[var(--background)] sm:w-full sm:grow-0 sm:basis-auto"
        >
          <Image
            src={image.src}
            alt={image.alt}
            fill
            sizes="(min-width: 640px) 208px, 50vw"
            className="object-contain"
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
      className={hasImages ? "sm:grid sm:grid-cols-[minmax(0,1fr)_13rem] sm:items-start sm:gap-x-6" : ""}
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
          className="rounded-2xl border-2 border-dashed bg-[var(--card)] p-5"
          style={{ borderColor: accent }}
        >
          {content}
        </div>
      ) : (
        <div
          className="project-card rounded-2xl border-2 bg-[var(--card)] p-5 transition-transform hover:-translate-y-1 hover:rotate-[-0.3deg]"
          style={{ borderColor: accent, boxShadow: `5px 5px 0 0 ${accent}` }}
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
