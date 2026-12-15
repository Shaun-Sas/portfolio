"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, Award, GraduationCap, Trophy } from "lucide-react";
import { profile } from "@/config/profile";
import { FloatingCanvas } from "../motion/FloatingCanvas";
import { MagneticWrap } from "../motion/MagneticButton";
import {
  PixelCoffee,
  PixelDiamond,
  PixelDivider,
  PixelMascot,
  PixelSparkle,
} from "../pixel/PixelArt";

gsap.registerPlugin(ScrollTrigger);

export function AboutClient() {
  const pageRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);
  const trackerRef = useRef<HTMLDivElement>(null);
  const mascotBoxRef = useRef<HTMLButtonElement>(null);

  const [mascotStep, setMascotStep] = useState<0 | 1>(0);
  const [mascotBlink, setMascotBlink] = useState(false);
  const [coffees, setCoffees] = useState(2);
  const [steamToggle, setSteamToggle] = useState(false);

  useEffect(() => {
    const id = window.setInterval(() => setSteamToggle((s) => !s), 750);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    const page = pageRef.current;
    if (!page) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-about-hero]",
        { opacity: 0, y: 28 },
        {
          opacity: 1,
          y: 0,
          duration: 0.78,
          stagger: 0.08,
          ease: "power3.out",
        }
      );

      gsap.fromTo(
        "[data-pillar]",
        { opacity: 0, y: 28 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: {
            trigger: "[data-pillars-grid]",
            start: "top 82%",
            once: true,
          },
        }
      );

      gsap.utils.toArray<HTMLElement>("[data-scroll-card]").forEach((item) => {
        gsap.fromTo(
          item,
          { opacity: 0, y: 22 },
          {
            opacity: 1,
            y: 0,
            duration: 0.65,
            ease: "power3.out",
            scrollTrigger: {
              trigger: item,
              start: "top 85%",
              once: true,
            },
          }
        );
      });

      if (timelineRef.current && trackerRef.current) {
        gsap.to(trackerRef.current, {
          top: "100%",
          ease: "none",
          scrollTrigger: {
            trigger: timelineRef.current,
            start: "top 65%",
            end: "bottom 65%",
            scrub: 0.4,
          },
        });
      }
    }, pageRef);

    return () => ctx.revert();
  }, []);

  const pokeMascot = () => {
    setMascotStep((s) => (s === 0 ? 1 : 0));
    setMascotBlink(true);
    window.setTimeout(() => setMascotBlink(false), 260);
    if (mascotBoxRef.current) {
      gsap.fromTo(
        mascotBoxRef.current,
        { y: 0 },
        { y: -10, duration: 0.14, yoyo: true, repeat: 1, ease: "power2.out" }
      );
    }
  };

  return (
    <div ref={pageRef}>
      {/* ABOUT HERO */}
      <section className="relative overflow-hidden py-24 sm:py-32">
        <FloatingCanvas variant="about" />

        <div className="relative z-10 mx-auto max-w-6xl px-6 sm:px-10">
          <div className="grid grid-cols-1 gap-16 lg:grid-cols-12 lg:items-start">
            {/* Editorial Intro */}
            <div className="lg:col-span-8 space-y-8">
              <div
                data-about-hero
                className="flex items-center gap-2.5 pixel-chip text-[var(--accent)]"
              >
                <PixelSparkle size={12} />
                <span>02 // About &amp; Philosophy</span>
              </div>

              <h1
                data-about-hero
                className="font-display text-4xl font-semibold tracking-[-0.03em] leading-[1.06] sm:text-6xl"
              >
                {profile.aboutHeadline}
              </h1>

              <div data-about-hero className="space-y-6 pt-2">
                {profile.aboutBio.map((paragraph, i) => (
                  <p
                    key={i}
                    className="max-w-2xl text-base leading-[1.8] text-[var(--ink-muted)] sm:text-lg"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>

            {/* Interactive Pixel Studio Companion Card */}
            <div data-about-hero className="lg:col-span-4">
              <div className="gallery-card bg-gallery-dots p-8 text-center space-y-6">
                <div className="flex items-center justify-between text-[10px] font-mono-tech text-[var(--ink-muted)]">
                  <span>STUDIO.AVATAR</span>
                  <span>12×12 PX</span>
                </div>

                <div className="py-8 flex flex-col items-center justify-center">
                  <button
                    ref={mascotBoxRef}
                    type="button"
                    onClick={pokeMascot}
                    title="Click to say hi!"
                    className="flex h-32 w-32 items-center justify-center border border-[var(--border-strong)] bg-[var(--surface)] text-[var(--ink)] hover:border-[var(--accent)] transition-colors cursor-pointer"
                  >
                    <PixelMascot
                      size={68}
                      step={mascotStep}
                      blink={mascotBlink}
                    />
                  </button>
                  <p className="mt-4 pixel-chip text-[var(--ink-muted)]">
                    CLICK MASCOT TO HOP
                  </p>
                </div>

                <div className="space-y-2 border-t border-[var(--border)] pt-5 text-left text-xs font-mono-tech">
                  <div className="flex justify-between gap-2">
                    <span className="text-[var(--ink-muted)]">NAME</span>
                    <span>{profile.name}</span>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span className="text-[var(--ink-muted)]">BASE</span>
                    <span>{profile.location}</span>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span className="text-[var(--ink-muted)]">ROLE</span>
                    <span className="text-[var(--accent)]">JR SWE · DI</span>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span className="text-[var(--ink-muted)]">INTEREST</span>
                    <span>AI ENTHUSIAST</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-6 sm:px-10">
        <PixelDivider />
      </div>

      {/* CRAFT PILLARS */}
      <section className="mx-auto max-w-6xl px-6 py-24 sm:px-10 sm:py-28">
        <div className="mb-14 max-w-xl space-y-4">
          <p className="pixel-chip text-[var(--accent)]">How I Work</p>
          <h2 className="font-display text-3xl font-semibold tracking-tight sm:text-5xl">
            Three principles behind every release.
          </h2>
        </div>

        <div
          data-pillars-grid
          className="grid grid-cols-1 gap-8 md:grid-cols-3"
        >
          {profile.pillars.map((pillar) => (
            <div
              key={pillar.index}
              data-pillar
              className="gallery-card p-8 sm:p-9 space-y-5"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono-tech text-xs text-[var(--accent)]">
                  {pillar.index}
                </span>
                <PixelDiamond size={6} className="text-[var(--ink-muted)]" />
              </div>
              <h3 className="font-display text-2xl font-semibold tracking-tight">
                {pillar.title}
              </h3>
              <p className="text-sm leading-relaxed text-[var(--ink-muted)]">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-6 sm:px-10">
        <PixelDivider />
      </div>

      {/* EXPERIENCE TIMELINE */}
      <section className="mx-auto max-w-6xl px-6 py-24 sm:px-10 sm:py-28">
        <div className="mb-14 max-w-xl space-y-4">
          <p className="pixel-chip text-[var(--accent)]">Experience</p>
          <h2 className="font-display text-3xl font-semibold tracking-tight sm:text-5xl">
            Current role &amp; impact.
          </h2>
        </div>

        <div ref={timelineRef} className="relative pl-8 sm:pl-14">
          <div className="absolute left-2 sm:left-4 top-2 bottom-2 w-px bg-[var(--border-strong)]">
            <div
              ref={trackerRef}
              className="absolute -left-[4px] top-0 h-2.5 w-2.5 bg-[var(--accent)]"
            />
          </div>

          <div className="space-y-10">
            {profile.experience.map((exp) => (
              <article
                key={`${exp.role}-${exp.period}`}
                data-scroll-card
                className="gallery-card p-7 sm:p-10"
              >
                <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                  <span className="font-mono-tech text-xs uppercase tracking-wider text-[var(--accent)]">
                    {exp.period}
                  </span>
                  <span className="font-mono-tech text-xs text-[var(--ink-muted)]">
                    {exp.location}
                  </span>
                </div>

                <h3 className="mt-3 font-display text-2xl sm:text-3xl font-semibold tracking-tight">
                  {exp.role}
                </h3>

                <p className="mt-4 max-w-3xl text-sm leading-relaxed text-[var(--ink-muted)] sm:text-base">
                  {exp.summary}
                </p>

                <ul className="mt-6 space-y-3.5 border-t border-[var(--border)] pt-6">
                  {exp.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-3 text-sm leading-relaxed text-[var(--ink)]"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-[var(--accent)]" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-7 flex flex-wrap gap-2">
                  {exp.tags.map((tag) => (
                    <span
                      key={tag}
                      className="border border-[var(--border)] bg-[var(--bg)] px-2.5 py-1 text-[11px] font-mono-tech text-[var(--ink-muted)]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-6 sm:px-10">
        <PixelDivider />
      </div>

      {/* EDUCATION + CERTIFICATES & HACKATHONS */}
      <section className="mx-auto max-w-6xl px-6 py-24 sm:px-10 sm:py-28 space-y-16">
        {/* Education */}
        <div data-scroll-card className="gallery-card p-8 sm:p-11 space-y-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between border-b border-[var(--border)] pb-6">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 pixel-chip text-[var(--accent)]">
                <GraduationCap size={14} />
                <span>Education</span>
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight">
                {profile.education.institution}
              </h2>
              <p className="text-sm sm:text-base text-[var(--ink-muted)]">
                {profile.education.degree}
              </p>
            </div>
            <div className="flex sm:flex-col items-start sm:items-end gap-3 sm:gap-1 font-mono-tech">
              <span className="border border-[var(--border-strong)] bg-[var(--bg)] px-3 py-1.5 text-xs font-medium text-[var(--ink)]">
                CGPA {profile.education.gpa}
              </span>
              <span className="text-xs text-[var(--ink-muted)]">
                {profile.education.period}
              </span>
            </div>
          </div>

          <div className="space-y-3">
            <p className="text-[11px] font-mono-tech uppercase tracking-wider text-[var(--ink-muted)]">
              Relevant Coursework
            </p>
            <div className="flex flex-wrap gap-2">
              {profile.education.coursework.map((course) => (
                <span
                  key={course}
                  className="border border-[var(--border)] bg-[var(--bg)] px-3 py-1.5 text-xs font-mono-tech text-[var(--ink-muted)]"
                >
                  {course}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Certificates & Hackathons 2-Column Grid */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {/* Certificates */}
          <div data-scroll-card className="gallery-card p-8 sm:p-9 space-y-6">
            <div className="flex items-center justify-between border-b border-[var(--border)] pb-4">
              <div className="inline-flex items-center gap-2 pixel-chip text-[var(--accent)]">
                <Award size={14} />
                <span>Certificates</span>
              </div>
              <span className="font-mono-tech text-[11px] text-[var(--ink-muted)]">
                {String(profile.certificates.length).padStart(2, "0")} EARNED
              </span>
            </div>

            <div className="space-y-4">
              {profile.certificates.map((cert) => (
                <div
                  key={cert.title}
                  className="flex items-start justify-between gap-4 border border-[var(--border)] bg-[var(--bg)]/60 p-4"
                >
                  <div>
                    <p className="font-display text-base font-medium text-[var(--ink)]">
                      {cert.title}
                    </p>
                    <p className="mt-1 text-xs font-mono-tech text-[var(--ink-muted)]">
                      {cert.issuer}
                    </p>
                  </div>
                  <PixelDiamond
                    size={7}
                    className="mt-1.5 shrink-0 text-[var(--accent)]"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Hackathons */}
          <div data-scroll-card className="gallery-card p-8 sm:p-9 space-y-6">
            <div className="flex items-center justify-between border-b border-[var(--border)] pb-4">
              <div className="inline-flex items-center gap-2 pixel-chip text-[var(--accent)]">
                <Trophy size={14} />
                <span>Hackathons</span>
              </div>
              <span className="font-mono-tech text-[11px] text-[var(--ink-muted)]">
                COMPETITIONS
              </span>
            </div>

            <div className="space-y-4">
              {profile.hackathons.map((hack) => (
                <div
                  key={hack.name}
                  className="flex flex-col gap-2 border border-[var(--border)] bg-[var(--bg)]/60 p-5"
                >
                  <div className="flex items-center justify-between gap-3">
                    <p className="font-display text-lg font-semibold text-[var(--ink)]">
                      {hack.name}
                    </p>
                    <span className="text-xs font-mono-tech text-[var(--ink-muted)]">
                      {hack.venue}
                    </span>
                  </div>
                  <p className="inline-flex items-center gap-2 text-xs font-mono-tech text-[var(--pixel-green)]">
                    <span className="h-1.5 w-1.5 bg-[var(--pixel-green)]" />
                    <span>{hack.result}</span>
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-6 sm:px-10">
        <PixelDivider />
      </div>

      {/* SKILLS MATRIX + CURRENTLY */}
      <section className="mx-auto max-w-6xl px-6 py-24 sm:px-10 sm:py-28 space-y-24">
        <div>
          <div className="mb-14 max-w-xl space-y-4">
            <p className="pixel-chip text-[var(--accent)]">Skills &amp; AI Stack</p>
            <h2 className="font-display text-3xl font-semibold tracking-tight sm:text-5xl">
              Languages, databases &amp; tools.
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {profile.skills.map((group) => (
              <div
                key={group.code}
                data-scroll-card
                className="gallery-card p-6 sm:p-7 space-y-5"
              >
                <div className="flex items-center justify-between border-b border-[var(--border)] pb-3">
                  <h3 className="font-display text-base font-semibold">
                    {group.label}
                  </h3>
                  <span className="font-mono-tech text-[10px] text-[var(--ink-muted)]">
                    {group.code}
                  </span>
                </div>
                <ul className="space-y-2.5">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2.5 text-sm text-[var(--ink-muted)]"
                    >
                      <span className="h-1 w-1 bg-[var(--accent)]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Currently / Off-Screen */}
        <div data-scroll-card className="gallery-card p-8 sm:p-12">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between pb-8 border-b border-[var(--border)]">
            <div>
              <p className="pixel-chip text-[var(--accent)]">Right Now</p>
              <h3 className="mt-2 font-display text-2xl font-semibold tracking-tight">
                What&apos;s on my desk
              </h3>
            </div>

            <button
              type="button"
              onClick={() => setCoffees((c) => c + 1)}
              className="inline-flex items-center gap-3 self-start border border-[var(--border-strong)] bg-[var(--bg)] px-4 py-2.5 text-xs font-mono-tech text-[var(--ink)] hover:border-[var(--accent)] transition-colors cursor-pointer active:scale-95"
            >
              <PixelCoffee size={20} steamOffset={steamToggle} />
              <span>Cups of coffee today: {coffees}</span>
            </button>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { label: "Building", value: profile.currently.building },
              { label: "Exploring", value: profile.currently.exploring },
              { label: "AI Stack", value: profile.currently.aiStack },
              { label: "Focus", value: profile.currently.focus },
            ].map((entry) => (
              <div key={entry.label} className="space-y-2">
                <p className="text-[11px] font-mono-tech uppercase tracking-wider text-[var(--ink-muted)]">
                  {entry.label}
                </p>
                <p className="text-sm leading-relaxed text-[var(--ink)]">
                  {entry.value}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-10 pt-8 border-t border-[var(--border)] flex flex-wrap items-center justify-between gap-4">
            <p className="text-sm text-[var(--ink-muted)]">
              Want to collaborate on AI tools, data systems, or web projects?
            </p>
            <MagneticWrap>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2.5 border border-[var(--ink)] bg-[var(--ink)] px-6 py-3 text-xs font-mono-tech uppercase tracking-wider text-[var(--bg)] hover:bg-[var(--accent)] hover:border-[var(--accent)] hover:text-white transition-colors"
              >
                <span>Get in Touch</span>
                <ArrowRight size={14} />
              </Link>
            </MagneticWrap>
          </div>
        </div>
      </section>
    </div>
  );
}
