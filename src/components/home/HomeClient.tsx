"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";
import { profile } from "@/config/profile";
import type { GitHubRepoSummary, GitHubTelemetry } from "@/lib/types";
import { FloatingCanvas } from "../motion/FloatingCanvas";
import { MagneticWrap } from "../motion/MagneticButton";
import {
  PixelDivider,
  PixelEnvelope,
  PixelMascot,
  PixelSparkle,
} from "../pixel/PixelArt";
import { KineticMarquee } from "./KineticMarquee";
import { ProjectShowcase } from "./ProjectShowcase";
import { LiveTelemetrySection } from "./LiveTelemetrySection";

export function HomeClient() {
  const heroRef = useRef<HTMLElement>(null);
  const [githubRepos, setGithubRepos] = useState<GitHubRepoSummary[]>([]);
  const [mascotStep, setMascotStep] = useState<0 | 1>(0);

  const handleGitHubLoaded = useCallback((data: GitHubTelemetry) => {
    setGithubRepos(data.topRepos);
  }, []);

  // Gentle hero entrance animation (triggers immediately or right after preloader finishes)
  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const runHeroIntro = () => {
      const ctx = gsap.context(() => {
        const lines = gsap.utils.toArray<HTMLElement>("[data-hero-reveal]");
        gsap.fromTo(
          lines,
          { y: 36, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.85,
            stagger: 0.09,
            ease: "power3.out",
            clearProps: "transform",
          }
        );
      }, heroRef);
      return ctx;
    };

    let ctx = runHeroIntro();
    const onPreloaderDone = () => {
      ctx.revert();
      ctx = runHeroIntro();
    };
    window.addEventListener("preloader:done", onPreloaderDone);

    return () => {
      window.removeEventListener("preloader:done", onPreloaderDone);
      ctx.revert();
    };
  }, []);

  // Subtle idle mascot wave in hero pill
  useEffect(() => {
    const id = window.setInterval(() => {
      setMascotStep((s) => (s === 0 ? 1 : 0));
    }, 680);
    return () => window.clearInterval(id);
  }, []);

  return (
    <div>
      {/* HERO SECTION — Spacious Gallery Composition */}
      <section
        ref={heroRef}
        className="relative flex min-h-[84vh] items-center overflow-hidden py-24 sm:py-32"
      >
        <FloatingCanvas variant="home" />

        <div className="relative z-10 mx-auto max-w-6xl px-6 sm:px-10 w-full">
          <div className="max-w-4xl">
            {/* Availability & Pixel Companion Pill */}
            <div
              data-hero-reveal
              className="mb-10 inline-flex items-center gap-3 border border-[var(--border)] bg-[var(--surface)] px-4 py-2"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping bg-[var(--pixel-green)] opacity-60" />
                <span className="relative inline-flex h-2 w-2 bg-[var(--pixel-green)]" />
              </span>
              <span className="font-mono-tech text-xs text-[var(--ink-muted)]">
                {profile.availability.label}
              </span>
              <span className="hidden sm:inline-block text-[var(--border-strong)]">
                |
              </span>
              <span className="hidden sm:inline-flex items-center gap-1.5 text-[var(--ink)]">
                <PixelMascot size={18} step={mascotStep} />
                <span className="pixel-chip text-[10px]">HI!</span>
              </span>
            </div>

            {/* Oversized Editorial Headline */}
            <h1 className="font-display text-5xl font-semibold tracking-[-0.035em] leading-[1.02] sm:text-7xl lg:text-[5.25rem]">
              <span data-hero-reveal className="block">
                Engineering data
              </span>
              <span data-hero-reveal className="block">
                systems &amp;{" "}
                <span className="relative inline-block text-[var(--accent)]">
                  AI tools
                  <PixelSparkle
                    size={16}
                    className="hidden sm:inline-block absolute -top-2 -right-5 text-[var(--accent)]"
                  />
                </span>
              </span>
              <span
                data-hero-reveal
                className="block text-[var(--ink-muted)] font-normal"
              >
                built for speed.
              </span>
            </h1>

            {/* Generously spaced summary */}
            <p
              data-hero-reveal
              className="mt-10 max-w-2xl text-base leading-relaxed text-[var(--ink-muted)] sm:text-lg"
            >
              {profile.heroSummary}
            </p>

            {/* AI Workflow Tools Ribbon */}
            <div
              data-hero-reveal
              className="mt-7 flex flex-wrap items-center gap-2"
            >
              <span className="pixel-chip text-[var(--accent)] mr-1">
                AI STACK:
              </span>
              {profile.aiTools.map((tool) => (
                <span
                  key={tool}
                  className="border border-[var(--border)] bg-[var(--surface)] px-3 py-1 text-[11px] font-mono-tech text-[var(--ink-muted)]"
                >
                  {tool}
                </span>
              ))}
            </div>

            {/* Primary & Secondary Magnetic CTAs */}
            <div
              data-hero-reveal
              className="mt-12 flex flex-wrap items-center gap-4 sm:gap-5"
            >
              <MagneticWrap>
                <a
                  href="#projects"
                  className="group inline-flex items-center gap-3 border border-[var(--ink)] bg-[var(--ink)] px-7 py-4 text-xs font-mono-tech uppercase tracking-[0.14em] text-[var(--bg)] hover:bg-[var(--accent)] hover:border-[var(--accent)] hover:text-white transition-colors"
                >
                  <span>Selected Work</span>
                  <ArrowRight
                    size={15}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </a>
              </MagneticWrap>

              <MagneticWrap strength={0.2}>
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2.5 border border-[var(--border-strong)] bg-[var(--surface)] px-7 py-4 text-xs font-mono-tech uppercase tracking-[0.14em] text-[var(--ink)] hover:border-[var(--ink)] transition-colors"
                >
                  <span>About &amp; Practice</span>
                  <ArrowUpRight size={14} />
                </Link>
              </MagneticWrap>

              <a
                href="#telemetry"
                className="ml-1 inline-flex items-center gap-2 px-3 py-2 text-xs font-mono-tech text-[var(--ink-muted)] hover:text-[var(--ink)] transition-colors"
              >
                <span>GitHub &amp; LeetCode</span>
                <ArrowDown size={13} />
              </a>
            </div>
          </div>

          {/* Bottom scroll micro-bar */}
          <div
            data-hero-reveal
            className="mt-24 flex items-center justify-between border-t border-[var(--border)] pt-6 text-[11px] font-mono-tech text-[var(--ink-muted)]"
          >
            <span>{profile.role}</span>
            <span className="hidden sm:inline-flex items-center gap-2">
              <span className="h-1.5 w-1.5 bg-[var(--accent)]" />
              <span>SCROLL TO EXPLORE</span>
            </span>
            <span>{profile.location}</span>
          </div>
        </div>
      </section>

      {/* KINETIC MARQUEE */}
      <KineticMarquee />

      {/* SELECTED PROJECTS SHOWCASE */}
      <ProjectShowcase githubRepos={githubRepos} />

      <div className="mx-auto max-w-6xl px-6 sm:px-10">
        <PixelDivider />
      </div>

      {/* LIVE GITHUB & LEETCODE TELEMETRY */}
      <LiveTelemetrySection onGitHubLoaded={handleGitHubLoaded} />

      {/* CLOSING HIGH-WHITESPACE INVITATION BAND */}
      <section className="mx-auto max-w-6xl px-6 pt-12 pb-8 sm:px-10">
        <div className="gallery-card relative overflow-hidden bg-gallery-dots p-10 sm:p-16 text-center">
          <div className="mx-auto max-w-2xl space-y-6">
            <div className="inline-flex items-center justify-center text-[var(--ink)]">
              <PixelEnvelope size={34} />
            </div>
            <p className="pixel-chip text-[var(--accent)]">
              03 // Start a Conversation
            </p>
            <h2 className="font-display text-3xl font-semibold tracking-tight sm:text-5xl leading-[1.08]">
              Have an ambitious product or idea in mind?
            </h2>
            <p className="mx-auto max-w-lg text-sm leading-relaxed text-[var(--ink-muted)] sm:text-base">
              Whether it&apos;s an interactive web launch, a full-stack system, or a
              creative engineering role — I&apos;d love to hear what you&apos;re building.
            </p>
            <div className="pt-4">
              <MagneticWrap>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-3 border border-[var(--ink)] bg-[var(--ink)] px-8 py-4 text-xs font-mono-tech uppercase tracking-[0.16em] text-[var(--bg)] hover:bg-[var(--accent)] hover:border-[var(--accent)] hover:text-white transition-colors"
                >
                  <span>Go to Contact Page</span>
                  <ArrowRight size={15} />
                </Link>
              </MagneticWrap>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
