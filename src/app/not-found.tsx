import Link from "next/link";
import { PixelMascot } from "@/components/pixel/PixelArt";

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[70vh] max-w-3xl flex-col items-center justify-center px-6 py-24 text-center">
      <div className="mb-8 flex h-24 w-24 items-center justify-center border border-[var(--border-strong)] bg-[var(--surface)] text-[var(--ink)]">
        <PixelMascot size={52} blink />
      </div>
      <p className="pixel-chip text-[var(--accent)]">ERROR 404 // LOST PIXEL</p>
      <h1 className="mt-4 font-display text-4xl font-semibold tracking-tight sm:text-5xl">
        This page wandered off the grid.
      </h1>
      <p className="mt-4 max-w-md text-sm leading-relaxed text-[var(--ink-muted)]">
        The route you&apos;re looking for doesn&apos;t exist or moved somewhere quieter.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex items-center border border-[var(--ink)] bg-[var(--ink)] px-6 py-3 text-xs font-mono-tech uppercase tracking-wider text-[var(--bg)] hover:bg-[var(--accent)] hover:border-[var(--accent)] hover:text-white transition-colors"
      >
        Return Home
      </Link>
    </section>
  );
}
