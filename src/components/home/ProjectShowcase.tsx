"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, GitFork, Star, X } from "lucide-react";
import { profile, type ProjectItem } from "@/config/profile";
import type { GitHubRepoSummary } from "@/lib/types";
import {
  PixelGridIcon,
  PixelOrb,
  PixelSparkle,
  PixelTerminal,
} from "../pixel/PixelArt";

gsap.registerPlugin(ScrollTrigger);

const CATEGORIES = [
  "All",
  "AI & Automation",
  "Database & Systems",
  "Full-Stack",
  "Mobile & Labs",
] as const;

function ProjectPixelMotif({ motif }: { motif: ProjectItem["pixelMotif"] }) {
  switch (motif) {
    case "spark":
      return <PixelSparkle size={26} />;
    case "terminal":
      return <PixelTerminal size={28} />;
    case "grid":
      return <PixelGridIcon size={28} />;
    case "orb":
      return <PixelOrb size={28} />;
  }
}

interface ProjectShowcaseProps {
  githubRepos?: GitHubRepoSummary[];
}

export function ProjectShowcase({ githubRepos = [] }: ProjectShowcaseProps) {
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [selected, setSelected] = useState<ProjectItem | null>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const modalRef = useRef<HTMLDivElement>(null);

  const repoMap = useMemo(() => {
    const map = new Map<string, GitHubRepoSummary>();
    for (const repo of githubRepos) {
      map.set(repo.name.toLowerCase(), repo);
    }
    return map;
  }, [githubRepos]);

  const filteredProjects = useMemo(() => {
    if (activeCategory === "All") return profile.projects;
    return profile.projects.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  // GSAP scroll-driven card stagger & re-entry on filter change
  useEffect(() => {
    const container = gridRef.current;
    if (!container) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>("[data-project-card]");
      gsap.fromTo(
        cards,
        { opacity: 0, y: 34 },
        {
          opacity: 1,
          y: 0,
          duration: 0.72,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: container,
            start: "top 82%",
            once: true,
          },
        }
      );
    }, gridRef);

    return () => ctx.revert();
  }, [activeCategory]);

  // GSAP modal entrance + Escape handler
  useEffect(() => {
    if (!selected) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    if (modalRef.current) {
      gsap.fromTo(
        modalRef.current,
        { opacity: 0, y: 20, scale: 0.98 },
        { opacity: 1, y: 0, scale: 1, duration: 0.34, ease: "power3.out" }
      );
    }

    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [selected]);

  return (
    <section id="projects" className="mx-auto max-w-6xl px-6 py-28 sm:px-10 sm:py-36">
      {/* Header row */}
      <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between mb-16">
        <div className="space-y-4 max-w-xl">
          <div className="flex items-center gap-2.5 pixel-chip text-[var(--accent)]">
            <PixelSparkle size={12} />
            <span>01 // Selected Projects</span>
          </div>
          <h2 className="font-display text-3xl font-semibold tracking-tight sm:text-5xl leading-[1.08]">
            Systems &amp; interfaces built to endure.
          </h2>
        </div>

        {/* Category filter tabs */}
        <div className="flex flex-wrap items-center gap-2">
          {CATEGORIES.map((cat) => {
            const active = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`px-3.5 py-2 text-xs font-mono-tech transition-all cursor-pointer border ${
                  active
                    ? "border-[var(--ink)] bg-[var(--ink)] text-[var(--bg)]"
                    : "border-[var(--border)] bg-[var(--surface)] text-[var(--ink-muted)] hover:border-[var(--border-strong)] hover:text-[var(--ink)]"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* Editorial 2-column spacious gallery */}
      <div
        ref={gridRef}
        className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:gap-12"
      >
        {filteredProjects.map((project, index) => {
          const liveRepo = project.githubRepo
            ? repoMap.get(project.githubRepo.toLowerCase())
            : undefined;

          return (
            <article
              key={project.id}
              data-project-card
              onClick={() => setSelected(project)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setSelected(project);
                }
              }}
              tabIndex={0}
              role="button"
              aria-label={`Open case study for ${project.title}`}
              className="group gallery-card flex flex-col overflow-hidden cursor-pointer hover:-translate-y-1.5 focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
            >
              {/* Swiss Architectural Poster Preview */}
              <div
                className="relative h-64 w-full overflow-hidden border-b border-[var(--border)] bg-gallery-dots p-7 flex flex-col justify-between transition-colors"
                style={{ backgroundColor: project.surfaceTint }}
              >
                {/* Top poster metadata */}
                <div className="flex items-center justify-between text-[11px] font-mono-tech text-[var(--ink-muted)]">
                  <span>
                    {String(index + 1).padStart(2, "0")} / {project.category.toUpperCase()}
                  </span>
                  <span>{project.year}</span>
                </div>

                {/* Centerpiece minimal Swiss + Pixel visual */}
                <div className="relative my-auto flex items-center justify-center py-4">
                  <div
                    className="relative flex h-24 w-24 items-center justify-center border border-[var(--border-strong)] bg-[var(--surface)] transition-transform duration-500 ease-out group-hover:scale-105 group-hover:-rotate-2"
                    style={{ color: project.accent }}
                  >
                    <ProjectPixelMotif motif={project.pixelMotif} />
                    {/* Corner pixel ticks */}
                    <span className="absolute -top-1 -left-1 h-2 w-2 bg-[var(--ink)]" />
                    <span
                      className="absolute -bottom-1 -right-1 h-2 w-2"
                      style={{ backgroundColor: project.accent }}
                    />
                  </div>
                </div>

                {/* Bottom preview footer */}
                <div className="flex items-center justify-between gap-2">
                  <span className="pixel-chip text-[var(--ink-muted)]">
                    {project.internalLabel ? project.internalLabel : "CLICK TO INSPECT"}
                  </span>
                  {liveRepo && (
                    <div className="flex items-center gap-3 text-[11px] font-mono-tech text-[var(--ink)] bg-[var(--surface)]/90 border border-[var(--border)] px-2.5 py-1">
                      <span className="inline-flex items-center gap-1">
                        <Star size={11} className="text-[var(--pixel-amber)]" />
                        {liveRepo.stars}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <GitFork size={11} className="text-[var(--ink-muted)]" />
                        {liveRepo.forks}
                      </span>
                    </div>
                  )}
                </div>
              </div>

              {/* Card Body */}
              <div className="flex flex-1 flex-col justify-between p-7 sm:p-8">
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="font-display text-2xl font-semibold tracking-tight text-[var(--ink)] group-hover:text-[var(--accent)] transition-colors">
                        {project.title}
                      </h3>
                      <p className="mt-1 text-xs font-mono-tech text-[var(--ink-muted)]">
                        {project.subtitle}
                      </p>
                    </div>
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center border border-[var(--border)] text-[var(--ink-muted)] transition-all group-hover:border-[var(--ink)] group-hover:bg-[var(--ink)] group-hover:text-[var(--bg)]">
                      <ArrowUpRight size={15} />
                    </span>
                  </div>

                  <p className="mt-5 text-sm leading-relaxed text-[var(--ink-muted)]">
                    {project.description}
                  </p>
                </div>

                <div className="mt-7 flex flex-wrap gap-2 pt-5 border-t border-[var(--border)]">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="border border-[var(--border)] bg-[var(--bg)] px-2.5 py-1 text-[11px] font-mono-tech text-[var(--ink-muted)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Interactive Case-Study Modal */}
      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 backdrop-blur-sm p-4 sm:p-6"
          onClick={() => setSelected(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-project-title"
        >
          <div
            ref={modalRef}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl border border-[var(--border-strong)] bg-[var(--surface)] p-7 sm:p-10 shadow-2xl max-h-[90vh] overflow-y-auto"
          >
            <div className="flex items-start justify-between gap-6 pb-6 border-b border-[var(--border)]">
              <div className="space-y-2">
                <div className="flex items-center gap-2.5 text-xs font-mono-tech text-[var(--ink-muted)]">
                  <span style={{ color: selected.accent }}>
                    {selected.category.toUpperCase()}
                  </span>
                  <span>·</span>
                  <span>{selected.year}</span>
                </div>
                <h3
                  id="modal-project-title"
                  className="font-display text-3xl font-semibold tracking-tight"
                >
                  {selected.title}
                </h3>
                <p className="text-sm text-[var(--ink-muted)]">
                  {selected.subtitle}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close project details"
                className="flex h-9 w-9 shrink-0 items-center justify-center border border-[var(--border)] text-[var(--ink-muted)] hover:border-[var(--ink)] hover:text-[var(--ink)] transition-colors cursor-pointer"
              >
                <X size={16} />
              </button>
            </div>

            <div className="mt-6 space-y-6">
              <p className="text-base leading-relaxed text-[var(--ink)]">
                {selected.description}
              </p>

              <div className="space-y-3">
                <p className="pixel-chip text-[var(--ink-muted)]">
                  Engineering Highlights
                </p>
                <ul className="space-y-2.5">
                  {selected.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm leading-relaxed text-[var(--ink-muted)]"
                    >
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0"
                        style={{ backgroundColor: selected.accent }}
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap gap-2">
                {selected.stack.map((tech) => (
                  <span
                    key={tech}
                    className="border border-[var(--border)] bg-[var(--bg)] px-3 py-1 text-xs font-mono-tech text-[var(--ink)]"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-[var(--border)]">
                {selected.liveUrl && (
                  <a
                    href={selected.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 border border-[var(--ink)] bg-[var(--ink)] px-5 py-2.5 text-xs font-mono-tech uppercase tracking-wider text-[var(--bg)] hover:bg-[var(--accent)] hover:border-[var(--accent)] hover:text-white transition-colors"
                  >
                    <span>Live Preview</span>
                    <ArrowUpRight size={14} />
                  </a>
                )}
                {selected.repoUrl && (
                  <a
                    href={selected.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 border border-[var(--border-strong)] bg-[var(--bg)] px-5 py-2.5 text-xs font-mono-tech uppercase tracking-wider text-[var(--ink)] hover:border-[var(--ink)] transition-colors"
                  >
                    <span>View on GitHub</span>
                    <ArrowUpRight size={14} />
                  </a>
                )}
                {selected.internalLabel && !selected.repoUrl && (
                  <span className="inline-flex items-center gap-2 border border-[var(--border)] bg-[var(--bg)] px-4 py-2 text-xs font-mono-tech text-[var(--ink-muted)]">
                    <span className="h-1.5 w-1.5 bg-[var(--accent)]" />
                    <span>{selected.internalLabel} · Proprietary</span>
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
