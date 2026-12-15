"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight, RotateCcw } from "lucide-react";
import { profile } from "@/config/profile";
import { PixelDivider, PixelMascot } from "./pixel/PixelArt";

export function Footer() {
  const replayPreloader = () => {
    window.scrollTo({ top: 0, behavior: "instant" });
    window.dispatchEvent(new CustomEvent("preloader:replay"));
  };

  return (
    <footer className="mt-24 pb-14">
      <div className="mx-auto max-w-6xl px-6 sm:px-10">
        <PixelDivider className="mb-14" />

        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          {/* Identity + Replay mascot */}
          <div className="md:col-span-5 space-y-5">
            <div className="flex items-center gap-3">
              <PixelMascot size={28} className="text-[var(--ink)]" />
              <span className="font-display text-lg font-semibold tracking-tight">
                {profile.name}
              </span>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-[var(--ink-muted)]">
              {profile.tagline} Built with Next.js, GSAP motion choreography,
              live GitHub &amp; LeetCode telemetry, and hand-plotted pixels.
            </p>
            <button
              type="button"
              onClick={replayPreloader}
              className="inline-flex items-center gap-2 border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2 text-[11px] font-mono-tech text-[var(--ink-muted)] hover:border-[var(--border-strong)] hover:text-[var(--ink)] transition-colors cursor-pointer"
            >
              <RotateCcw size={12} />
              <span>Replay Pixel Intro</span>
            </button>
          </div>

          {/* Pages */}
          <div className="md:col-span-3 space-y-3">
            <p className="pixel-chip text-[var(--ink-muted)]">Navigation</p>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link
                  href="/"
                  className="text-[var(--ink-muted)] hover:text-[var(--ink)] transition-colors"
                >
                  01 / Home &amp; Work
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="text-[var(--ink-muted)] hover:text-[var(--ink)] transition-colors"
                >
                  02 / About &amp; Craft
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-[var(--ink-muted)] hover:text-[var(--ink)] transition-colors"
                >
                  03 / Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Socials */}
          <div className="md:col-span-4 space-y-3">
            <p className="pixel-chip text-[var(--ink-muted)]">Elsewhere</p>
            <div className="grid grid-cols-2 gap-2.5 text-sm">
              {[
                { label: "GitHub", href: profile.socials.github },
                { label: "LinkedIn", href: profile.socials.linkedin },
                { label: "Instagram", href: profile.socials.instagram },
                { label: "LeetCode", href: profile.socials.leetcode },
              ].map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center justify-between border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2.5 text-xs font-mono-tech text-[var(--ink-muted)] hover:border-[var(--border-strong)] hover:text-[var(--ink)] transition-colors"
                >
                  <span>{social.label}</span>
                  <ArrowUpRight
                    size={13}
                    className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-[var(--border)] pt-6 text-xs font-mono-tech text-[var(--ink-muted)] sm:flex-row sm:items-center sm:justify-between">
          <span>
            © {new Date().getFullYear()} {profile.name}. All rights reserved.
          </span>
          <span>{profile.location} · Handcrafted in Next.js + GSAP</span>
        </div>
      </div>
    </footer>
  );
}
