"use client";

import React from "react";

interface PixelProps {
  className?: string;
  size?: number;
}

/**
 * Hand-plotted crisp-edge 12x12 pixel studio mascot (a minimalist retro companion).
 * `step` alternates between walking frames 0 and 1 during the loading walk.
 */
export function PixelMascot({
  className = "",
  size = 36,
  step = 0,
  blink = false,
}: PixelProps & { step?: 0 | 1; blink?: boolean }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 12 12"
      fill="none"
      shapeRendering="crispEdges"
      className={className}
      aria-hidden="true"
    >
      {/* Tiny pixel ears / antenna */}
      <rect x="2" y="1" width="2" height="1" fill="currentColor" />
      <rect x="8" y="1" width="2" height="1" fill="currentColor" />
      <rect x="2" y="2" width="1" height="1" fill="currentColor" />
      <rect x="9" y="2" width="1" height="1" fill="currentColor" />
      {/* Head / Body shell */}
      <rect x="2" y="3" width="8" height="6" fill="currentColor" />
      <rect x="1" y="4" width="1" height="4" fill="currentColor" />
      <rect x="10" y="4" width="1" height="4" fill="currentColor" />
      {/* Inner face screen */}
      <rect x="3" y="4" width="6" height="4" fill="var(--bg)" />
      {/* Eyes */}
      {blink ? (
        <>
          <rect x="4" y="6" width="1" height="1" fill="var(--accent)" />
          <rect x="7" y="6" width="1" height="1" fill="var(--accent)" />
        </>
      ) : (
        <>
          <rect x="4" y="5" width="1" height="2" fill="var(--accent)" />
          <rect x="7" y="5" width="1" height="2" fill="var(--accent)" />
        </>
      )}
      {/* Little vermilion blush pixel */}
      <rect x="5" y="7" width="2" height="1" fill="var(--accent)" opacity="0.55" />
      {/* Walking legs (2 crisp frames) */}
      {step === 0 ? (
        <>
          <rect x="3" y="9" width="2" height="2" fill="currentColor" />
          <rect x="7" y="9" width="2" height="1" fill="currentColor" />
          <rect x="8" y="10" width="2" height="1" fill="currentColor" />
        </>
      ) : (
        <>
          <rect x="2" y="10" width="2" height="1" fill="currentColor" />
          <rect x="3" y="9" width="2" height="1" fill="currentColor" />
          <rect x="7" y="9" width="2" height="2" fill="currentColor" />
        </>
      )}
    </svg>
  );
}

export function PixelSun({ className = "", size = 18 }: PixelProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 11 11"
      fill="none"
      shapeRendering="crispEdges"
      className={className}
      aria-hidden="true"
    >
      <rect x="5" y="0" width="1" height="2" fill="currentColor" />
      <rect x="5" y="9" width="1" height="2" fill="currentColor" />
      <rect x="0" y="5" width="2" height="1" fill="currentColor" />
      <rect x="9" y="5" width="2" height="1" fill="currentColor" />
      <rect x="1" y="1" width="1" height="1" fill="currentColor" />
      <rect x="9" y="1" width="1" height="1" fill="currentColor" />
      <rect x="1" y="9" width="1" height="1" fill="currentColor" />
      <rect x="9" y="9" width="1" height="1" fill="currentColor" />
      <rect x="4" y="3" width="3" height="5" fill="currentColor" />
      <rect x="3" y="4" width="5" height="3" fill="currentColor" />
      <rect x="5" y="5" width="1" height="1" fill="var(--accent)" />
    </svg>
  );
}

export function PixelMoon({ className = "", size = 18 }: PixelProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 11 11"
      fill="none"
      shapeRendering="crispEdges"
      className={className}
      aria-hidden="true"
    >
      <rect x="4" y="1" width="3" height="1" fill="currentColor" />
      <rect x="2" y="2" width="3" height="1" fill="currentColor" />
      <rect x="2" y="3" width="2" height="1" fill="currentColor" />
      <rect x="1" y="4" width="3" height="3" fill="currentColor" />
      <rect x="2" y="7" width="3" height="1" fill="currentColor" />
      <rect x="3" y="8" width="5" height="1" fill="currentColor" />
      <rect x="4" y="9" width="4" height="1" fill="currentColor" />
      <rect x="7" y="7" width="2" height="1" fill="currentColor" />
      <rect x="8" y="2" width="1" height="1" fill="var(--accent)" />
      <rect x="9" y="4" width="1" height="1" fill="var(--accent)" opacity="0.65" />
    </svg>
  );
}

export function PixelSparkle({ className = "", size = 16 }: PixelProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 9 9"
      fill="none"
      shapeRendering="crispEdges"
      className={className}
      aria-hidden="true"
    >
      <rect x="4" y="0" width="1" height="9" fill="currentColor" />
      <rect x="0" y="4" width="9" height="1" fill="currentColor" />
      <rect x="3" y="3" width="3" height="3" fill="currentColor" />
      <rect x="4" y="4" width="1" height="1" fill="var(--bg)" />
    </svg>
  );
}

export function PixelDiamond({ className = "", size = 10 }: PixelProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 5 5"
      fill="none"
      shapeRendering="crispEdges"
      className={className}
      aria-hidden="true"
    >
      <rect x="2" y="0" width="1" height="5" fill="currentColor" />
      <rect x="0" y="2" width="5" height="1" fill="currentColor" />
      <rect x="1" y="1" width="3" height="3" fill="currentColor" />
    </svg>
  );
}

export function PixelCloud({ className = "", size = 44 }: PixelProps) {
  return (
    <svg
      width={size}
      height={Math.round(size * 0.55)}
      viewBox="0 0 16 9"
      fill="none"
      shapeRendering="crispEdges"
      className={className}
      aria-hidden="true"
    >
      <rect x="5" y="1" width="4" height="1" fill="currentColor" />
      <rect x="4" y="2" width="6" height="1" fill="currentColor" />
      <rect x="2" y="3" width="10" height="1" fill="currentColor" />
      <rect x="1" y="4" width="13" height="3" fill="currentColor" />
      <rect x="2" y="7" width="12" height="1" fill="currentColor" />
      <rect x="5" y="2" width="2" height="1" fill="var(--bg)" opacity="0.4" />
    </svg>
  );
}

export function PixelTerminal({ className = "", size = 24 }: PixelProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 12 12"
      fill="none"
      shapeRendering="crispEdges"
      className={className}
      aria-hidden="true"
    >
      <rect x="1" y="2" width="10" height="1" fill="currentColor" />
      <rect x="1" y="9" width="10" height="1" fill="currentColor" />
      <rect x="1" y="2" width="1" height="8" fill="currentColor" />
      <rect x="10" y="2" width="1" height="8" fill="currentColor" />
      <rect x="3" y="4" width="1" height="1" fill="var(--accent)" />
      <rect x="4" y="5" width="1" height="1" fill="var(--accent)" />
      <rect x="3" y="6" width="1" height="1" fill="var(--accent)" />
      <rect x="6" y="7" width="3" height="1" fill="currentColor" />
    </svg>
  );
}

export function PixelGridIcon({ className = "", size = 24 }: PixelProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 12 12"
      fill="none"
      shapeRendering="crispEdges"
      className={className}
      aria-hidden="true"
    >
      <rect x="1" y="1" width="3" height="3" fill="currentColor" />
      <rect x="5" y="1" width="2" height="2" fill="var(--accent)" />
      <rect x="8" y="1" width="3" height="3" fill="currentColor" />
      <rect x="1" y="5" width="2" height="2" fill="currentColor" opacity="0.5" />
      <rect x="5" y="5" width="3" height="3" fill="currentColor" />
      <rect x="9" y="5" width="2" height="2" fill="var(--accent)" />
      <rect x="1" y="8" width="3" height="3" fill="currentColor" />
      <rect x="8" y="9" width="3" height="2" fill="currentColor" opacity="0.6" />
    </svg>
  );
}

export function PixelOrb({ className = "", size = 24 }: PixelProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 12 12"
      fill="none"
      shapeRendering="crispEdges"
      className={className}
      aria-hidden="true"
    >
      <rect x="4" y="1" width="4" height="1" fill="currentColor" />
      <rect x="2" y="2" width="8" height="1" fill="currentColor" />
      <rect x="1" y="4" width="10" height="4" fill="currentColor" />
      <rect x="2" y="3" width="8" height="6" fill="currentColor" />
      <rect x="4" y="10" width="4" height="1" fill="currentColor" />
      <rect x="3" y="3" width="2" height="2" fill="var(--bg)" />
      <rect x="5" y="5" width="3" height="3" fill="var(--accent)" />
    </svg>
  );
}

export function PixelCoffee({
  className = "",
  size = 24,
  steamOffset = false,
}: PixelProps & { steamOffset?: boolean }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 12 12"
      fill="none"
      shapeRendering="crispEdges"
      className={className}
      aria-hidden="true"
    >
      {/* Steam pixels */}
      <rect
        x={steamOffset ? "4" : "3"}
        y="1"
        width="1"
        height="2"
        fill="var(--accent)"
      />
      <rect
        x={steamOffset ? "7" : "6"}
        y="0"
        width="1"
        height="2"
        fill="var(--accent)"
        opacity="0.7"
      />
      {/* Cup body */}
      <rect x="2" y="4" width="7" height="6" fill="currentColor" />
      <rect x="3" y="5" width="5" height="1" fill="var(--bg)" opacity="0.4" />
      {/* Handle */}
      <rect x="9" y="5" width="2" height="1" fill="currentColor" />
      <rect x="10" y="6" width="1" height="2" fill="currentColor" />
      <rect x="9" y="8" width="2" height="1" fill="currentColor" />
      {/* Saucer */}
      <rect x="1" y="10" width="9" height="1" fill="currentColor" />
    </svg>
  );
}

export function PixelEnvelope({ className = "", size = 28 }: PixelProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 14 10"
      fill="none"
      shapeRendering="crispEdges"
      className={className}
      aria-hidden="true"
    >
      <rect x="1" y="1" width="12" height="1" fill="currentColor" />
      <rect x="1" y="8" width="12" height="1" fill="currentColor" />
      <rect x="1" y="1" width="1" height="8" fill="currentColor" />
      <rect x="12" y="1" width="1" height="8" fill="currentColor" />
      <rect x="2" y="2" width="2" height="1" fill="currentColor" />
      <rect x="10" y="2" width="2" height="1" fill="currentColor" />
      <rect x="4" y="3" width="2" height="1" fill="currentColor" />
      <rect x="8" y="3" width="2" height="1" fill="currentColor" />
      <rect x="6" y="4" width="2" height="2" fill="var(--accent)" />
    </svg>
  );
}

export function PixelCheck({ className = "", size = 16 }: PixelProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 9 9"
      fill="none"
      shapeRendering="crispEdges"
      className={className}
      aria-hidden="true"
    >
      <rect x="1" y="4" width="1" height="2" fill="currentColor" />
      <rect x="2" y="5" width="1" height="2" fill="currentColor" />
      <rect x="3" y="6" width="1" height="2" fill="currentColor" />
      <rect x="4" y="5" width="1" height="2" fill="currentColor" />
      <rect x="5" y="4" width="1" height="2" fill="currentColor" />
      <rect x="6" y="3" width="1" height="2" fill="currentColor" />
      <rect x="7" y="2" width="1" height="2" fill="currentColor" />
    </svg>
  );
}

export function PixelDivider({ className = "" }: { className?: string }) {
  return (
    <div
      className={`flex items-center gap-4 w-full ${className}`}
      aria-hidden="true"
    >
      <div className="h-px flex-1 bg-[var(--border)]" />
      <div className="flex items-center gap-1.5 text-[var(--ink-muted)]">
        <span className="w-1 h-1 bg-current opacity-40" />
        <PixelDiamond size={7} className="text-[var(--accent)]" />
        <span className="w-1 h-1 bg-current opacity-40" />
      </div>
      <div className="h-px flex-1 bg-[var(--border)]" />
    </div>
  );
}
