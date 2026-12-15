"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { PixelDiamond } from "../pixel/PixelArt";

const ITEMS = [
  "DATABASE INTEGRATION",
  "MCP SERVERS & AGENT SKILLS",
  "JIRA AUTOMATION PIPELINES",
  "DATAPATCH & HOTFIX ENGINES",
  "CLAUDE · ANTIGRAVITY · CODEX",
  "PYTHON · SQL · POSTGRESQL",
  "AI-NATIVE WORKFLOWS",
];

export function KineticMarquee() {
  const trackRef = useRef<HTMLDivElement>(null);
  const tweenRef = useRef<gsap.core.Tween | null>(null);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      tweenRef.current = gsap.to(track, {
        xPercent: -50,
        duration: 32,
        ease: "none",
        repeat: -1,
      });
    }, trackRef);

    return () => ctx.revert();
  }, []);

  const handleEnter = () => tweenRef.current?.timeScale(0.25);
  const handleLeave = () => tweenRef.current?.timeScale(1);

  return (
    <div
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
      className="relative w-full overflow-hidden border-y border-[var(--border)] bg-[var(--surface)]/60 py-5 select-none"
      aria-hidden="true"
    >
      <div
        ref={trackRef}
        className="flex w-max items-center whitespace-nowrap will-change-transform"
      >
        {[0, 1].map((dup) => (
          <div key={dup} className="flex items-center">
            {ITEMS.map((item) => (
              <div
                key={`${dup}-${item}`}
                className="flex items-center gap-8 px-6 text-xs font-mono-tech tracking-[0.22em] text-[var(--ink-muted)]"
              >
                <span>{item}</span>
                <PixelDiamond size={6} className="text-[var(--accent)] opacity-75" />
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
