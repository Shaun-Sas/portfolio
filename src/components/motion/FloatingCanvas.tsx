"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PixelCloud, PixelDiamond, PixelSparkle } from "../pixel/PixelArt";

gsap.registerPlugin(ScrollTrigger);

interface FloatingTextCanvasProps {
  variant?: "home" | "about" | "contact";
}

/**
 * Ambient floating typography + sparse crisp pixel accents driven by GSAP
 * sine-wave float and subtle pointer parallax — intentionally light & airy.
 */
export function FloatingCanvas({ variant = "home" }: FloatingTextCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      const floaters = gsap.utils.toArray<HTMLElement>("[data-float]");
      floaters.forEach((el, idx) => {
        const ampY = Number(el.dataset.ampY || 14);
        const ampX = Number(el.dataset.ampX || 8);
        const dur = Number(el.dataset.dur || 5.2 + idx * 0.7);

        gsap.to(el, {
          y: idx % 2 === 0 ? -ampY : ampY,
          x: idx % 3 === 0 ? ampX : -ampX,
          duration: dur,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
      });

      // Gentle pointer depth response
      const parallaxEls = gsap.utils.toArray<HTMLElement>("[data-depth]");
      const setters = parallaxEls.map((el) => ({
        depth: Number(el.dataset.depth || 16),
        xTo: gsap.quickTo(el, "marginLeft", { duration: 0.9, ease: "power2.out" }),
        yTo: gsap.quickTo(el, "marginTop", { duration: 0.9, ease: "power2.out" }),
      }));

      const handlePointer = (e: MouseEvent) => {
        const nx = (e.clientX / window.innerWidth - 0.5) * 2;
        const ny = (e.clientY / window.innerHeight - 0.5) * 2;
        setters.forEach(({ depth, xTo, yTo }) => {
          xTo(nx * depth);
          yTo(ny * depth);
        });
      };

      window.addEventListener("mousemove", handlePointer, { passive: true });
      return () => window.removeEventListener("mousemove", handlePointer);
    }, containerRef);

    return () => ctx.revert();
  }, [variant]);

  const tags =
    variant === "home"
      ? {
          tl: "01 // MOTION & SYSTEMS",
          tr: "CRAFTED AT 60FPS",
          bl: "SWISS GRID × 8-BIT",
          br: "LIVE TELEMETRY",
        }
      : variant === "about"
      ? {
          tl: "02 // PRACTICE & CRAFT",
          tr: "CLEAN ARCHITECTURE",
          bl: "STILLNESS & DETAIL",
          br: "ALWAYS LEARNING",
        }
      : {
          tl: "03 // DIRECT CHANNEL",
          tr: "OPEN FOR COLLAB",
          bl: "SAY HELLO",
          br: "FAST RESPONSE",
        };

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
    >
      {/* Floating micro-label top-left */}
      <div
        data-float
        data-amp-y="12"
        data-amp-x="6"
        data-dur="6.4"
        data-depth="12"
        className="hidden md:flex items-center gap-2 absolute top-28 left-[6%] font-mono-tech text-[11px] tracking-[0.18em] text-[var(--ink-muted)] opacity-55"
      >
        <PixelDiamond size={6} className="text-[var(--accent)]" />
        <span>{tags.tl}</span>
      </div>

      {/* Floating pixel cloud top-right */}
      <div
        data-float
        data-amp-y="10"
        data-amp-x="14"
        data-dur="7.6"
        data-depth="-18"
        className="hidden sm:block absolute top-32 right-[9%] text-[var(--ink-muted)] opacity-25"
      >
        <PixelCloud size={52} />
      </div>

      {/* Floating micro-label mid-right */}
      <div
        data-float
        data-amp-y="16"
        data-amp-x="8"
        data-dur="5.8"
        data-depth="16"
        className="hidden lg:flex items-center gap-2 absolute top-[54%] right-[5%] pixel-chip text-[var(--ink-muted)] opacity-50"
      >
        <PixelSparkle size={12} className="text-[var(--accent)]" />
        <span>{tags.tr}</span>
      </div>

      {/* Floating sparkle left-mid */}
      <div
        data-float
        data-amp-y="18"
        data-amp-x="6"
        data-dur="5.1"
        data-depth="-14"
        className="hidden md:block absolute bottom-[28%] left-[10%] text-[var(--accent)] opacity-45"
      >
        <PixelSparkle size={16} />
      </div>

      {/* Floating micro-label bottom-left */}
      <div
        data-float
        data-amp-y="11"
        data-amp-x="10"
        data-dur="6.9"
        data-depth="10"
        className="hidden lg:flex items-center gap-2 absolute bottom-16 left-[7%] font-mono-tech text-[10px] tracking-[0.2em] text-[var(--ink-muted)] opacity-45"
      >
        <span>{tags.bl}</span>
      </div>

      {/* Floating micro-label bottom-right */}
      <div
        data-float
        data-amp-y="13"
        data-amp-x="9"
        data-dur="6.1"
        data-depth="-12"
        className="hidden md:flex items-center gap-2 absolute bottom-20 right-[11%] font-mono-tech text-[10px] tracking-[0.2em] text-[var(--ink-muted)] opacity-45"
      >
        <span className="w-1.5 h-1.5 bg-[var(--pixel-green)]" />
        <span>{tags.br}</span>
      </div>
    </div>
  );
}
