"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { profile } from "@/config/profile";
import { PixelDiamond, PixelMascot } from "./pixel/PixelArt";

const STATUS_MESSAGES = [
  "01 // MOUNTING GSAP MOTION ENGINE",
  "02 // SYNCING GITHUB REPOSITORIES",
  "03 // QUERYING LEETCODE GRAPHQL",
  "04 // CALIBRATING PIXEL GALLERY",
  "READY // ENTERING STUDIO",
];

const SESSION_KEY = "portfolio_preloader_seen_v1";

export function Preloader() {
  const [visible, setVisible] = useState(false);
  const [percent, setPercent] = useState(0);
  const [step, setStep] = useState<0 | 1>(0);
  const [statusIdx, setStatusIdx] = useState(0);

  const rootRef = useRef<HTMLDivElement>(null);
  const topCurtainRef = useRef<HTMLDivElement>(null);
  const bottomCurtainRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const mascotRef = useRef<HTMLDivElement>(null);
  const barFillRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);

  const runSequence = useCallback(() => {
    setVisible(true);
    setPercent(0);
    setStatusIdx(0);
  }, []);

  useEffect(() => {
    // Check if preloader has already played in this tab session
    try {
      const seen = sessionStorage.getItem(SESSION_KEY);
      if (!seen) {
        setVisible(true);
      }
    } catch {
      setVisible(true);
    }

    const handleReplay = () => {
      runSequence();
    };
    window.addEventListener("preloader:replay", handleReplay);
    return () => window.removeEventListener("preloader:replay", handleReplay);
  }, [runSequence]);

  // Alternate pixel mascot stride while visible
  useEffect(() => {
    if (!visible) return;
    const stride = window.setInterval(() => {
      setStep((s) => (s === 0 ? 1 : 0));
    }, 135);
    return () => window.clearInterval(stride);
  }, [visible]);

  // GSAP choreography for walk + progress + curtain split
  useEffect(() => {
    if (!visible) return;
    const root = rootRef.current;
    const topCurtain = topCurtainRef.current;
    const bottomCurtain = bottomCurtainRef.current;
    const stage = stageRef.current;
    const mascot = mascotRef.current;
    const barFill = barFillRef.current;

    if (!root || !topCurtain || !bottomCurtain || !stage || !mascot || !barFill) {
      return;
    }

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const counter = { value: 0 };

    const ctx = gsap.context(() => {
      gsap.set([topCurtain, bottomCurtain], { yPercent: 0 });
      gsap.set(stage, { opacity: 1, y: 0 });
      gsap.set(mascot, { left: "0%", y: 0, scale: 1 });
      gsap.set(barFill, { scaleX: 0, transformOrigin: "left center" });

      const tl = gsap.timeline({
        onComplete: () => {
          document.body.style.overflow = prevOverflow;
          try {
            sessionStorage.setItem(SESSION_KEY, "1");
          } catch {
            // ignore
          }
          setVisible(false);
          window.dispatchEvent(new CustomEvent("preloader:done"));
        },
      });

      timelineRef.current = tl;

      const walkDuration = prefersReduced ? 0.45 : 1.75;

      // Walk the mascot smoothly across the track while counting 0 -> 100
      tl.to(
        counter,
        {
          value: 100,
          duration: walkDuration,
          ease: "power2.inOut",
          onUpdate: () => {
            const p = Math.round(counter.value);
            setPercent(p);
            if (p < 25) setStatusIdx(0);
            else if (p < 52) setStatusIdx(1);
            else if (p < 78) setStatusIdx(2);
            else if (p < 98) setStatusIdx(3);
            else setStatusIdx(4);
          },
        },
        0
      )
        .to(
          barFill,
          {
            scaleX: 1,
            duration: walkDuration,
            ease: "power2.inOut",
          },
          0
        )
        .to(
          mascot,
          {
            left: "100%",
            duration: walkDuration,
            ease: "power2.inOut",
          },
          0
        )
        // Joyful pixel hop at 100%
        .to(mascot, {
          y: -12,
          duration: 0.14,
          ease: "power2.out",
        })
        .to(mascot, {
          y: 0,
          duration: 0.16,
          ease: "bounce.out",
        })
        // Fade center stage cleanly
        .to(
          stage,
          {
            opacity: 0,
            y: -10,
            duration: 0.28,
            ease: "power2.in",
          },
          "+=0.08"
        )
        // Split Swiss curtains open
        .to(
          topCurtain,
          {
            yPercent: -100,
            duration: prefersReduced ? 0.25 : 0.72,
            ease: "power4.inOut",
          },
          "<0.05"
        )
        .to(
          bottomCurtain,
          {
            yPercent: 100,
            duration: prefersReduced ? 0.25 : 0.72,
            ease: "power4.inOut",
          },
          "<"
        );
    }, rootRef);

    return () => {
      document.body.style.overflow = prevOverflow;
      ctx.revert();
    };
  }, [visible]);

  const handleSkip = () => {
    if (timelineRef.current) {
      timelineRef.current.progress(1);
    } else {
      setVisible(false);
    }
  };

  if (!visible) return null;

  return (
    <div
      ref={rootRef}
      className="fixed inset-0 z-[100] pointer-events-auto select-none"
      role="status"
      aria-label="Loading portfolio"
    >
      {/* Top Curtain */}
      <div
        ref={topCurtainRef}
        className="absolute inset-x-0 top-0 h-1/2 bg-[var(--bg)] border-b border-[var(--border)]"
      />
      {/* Bottom Curtain */}
      <div
        ref={bottomCurtainRef}
        className="absolute inset-x-0 bottom-0 h-1/2 bg-[var(--bg)] border-t border-[var(--border)]"
      />

      {/* Center Stage */}
      <div
        ref={stageRef}
        className="relative z-10 flex h-full w-full flex-col items-center justify-center px-6"
      >
        <div className="w-full max-w-md">
          {/* Top micro header */}
          <div className="mb-10 flex items-center justify-between text-xs font-mono-tech text-[var(--ink-muted)]">
            <span className="flex items-center gap-2">
              <PixelDiamond size={6} className="text-[var(--accent)]" />
              <span>{profile.monogram}.STUDIO</span>
            </span>
            <span className="tabular-nums text-[var(--ink)] font-medium">
              {String(percent).padStart(3, "0")}%
            </span>
          </div>

          {/* Walking track */}
          <div className="relative pt-10 pb-3">
            {/* Mascot riding progress */}
            <div
              ref={mascotRef}
              className="absolute top-0 -translate-x-1/2 text-[var(--ink)]"
              style={{ left: "0%" }}
            >
              <PixelMascot size={36} step={step} blink={percent > 96} />
            </div>

            {/* Subtle pixel footprints */}
            <div className="pointer-events-none absolute top-8 inset-x-0 flex justify-between px-2 opacity-25">
              {Array.from({ length: 14 }).map((_, idx) => {
                const threshold = ((idx + 1) / 14) * 100;
                const lit = percent >= threshold;
                return (
                  <span
                    key={idx}
                    className={`h-1 w-1 transition-opacity duration-200 ${
                      lit ? "bg-[var(--accent)] opacity-80" : "opacity-0"
                    }`}
                  />
                );
              })}
            </div>

            {/* Hairline bar */}
            <div className="relative h-[2px] w-full bg-[var(--border)] overflow-hidden">
              <div
                ref={barFillRef}
                className="h-full w-full bg-[var(--ink)]"
              />
            </div>
          </div>

          {/* Floating telemetry status line */}
          <div className="mt-5 flex items-center justify-between gap-4">
            <p className="pixel-chip text-[var(--ink-muted)] truncate">
              {STATUS_MESSAGES[statusIdx]}
            </p>
            <button
              type="button"
              onClick={handleSkip}
              className="text-[11px] font-mono-tech text-[var(--ink-muted)] hover:text-[var(--ink)] underline underline-offset-4 transition-colors cursor-pointer shrink-0"
            >
              skip
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
