"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowUpRight,
  GitFork,
  RefreshCw,
  SlidersHorizontal,
  Star,
  Trophy,
} from "lucide-react";
import { profile } from "@/config/profile";
import type { GitHubTelemetry, LeetCodeTelemetry } from "@/lib/types";
import { PixelDiamond, PixelTerminal } from "../pixel/PixelArt";

gsap.registerPlugin(ScrollTrigger);

interface LiveTelemetrySectionProps {
  onGitHubLoaded?: (data: GitHubTelemetry) => void;
}

function formatRelativeUnix(unixSeconds: string): string {
  const diffSec = Math.max(0, Math.floor(Date.now() / 1000) - Number(unixSeconds));
  if (diffSec < 3600) return `${Math.max(1, Math.floor(diffSec / 60))}m ago`;
  if (diffSec < 86400) return `${Math.floor(diffSec / 3600)}h ago`;
  const days = Math.floor(diffSec / 86400);
  if (days < 30) return `${days}d ago`;
  return `${Math.floor(days / 30)}mo ago`;
}

const HEATMAP_LEVEL_COLORS = [
  "bg-[var(--surface-subtle)]",
  "bg-[#16a34a]/30 dark:bg-[#4ade80]/25",
  "bg-[#16a34a]/55 dark:bg-[#4ade80]/50",
  "bg-[#16a34a]/80 dark:bg-[#4ade80]/75",
  "bg-[#16a34a] dark:bg-[#4ade80]",
];

export function LiveTelemetrySection({
  onGitHubLoaded,
}: LiveTelemetrySectionProps) {
  const [ghData, setGhData] = useState<GitHubTelemetry | null>(null);
  const [lcData, setLcData] = useState<LeetCodeTelemetry | null>(null);
  const [loading, setLoading] = useState(true);
  const [showHandleBar, setShowHandleBar] = useState(false);
  const [ghInput, setGhInput] = useState("");
  const [lcInput, setLcInput] = useState("");
  const [activeGhUser, setActiveGhUser] = useState(profile.githubUsername);
  const [activeLcUser, setActiveLcUser] = useState(profile.leetcodeUsername);

  const sectionRef = useRef<HTMLElement>(null);
  const ringRef = useRef<SVGCircleElement>(null);

  const fetchTelemetry = useCallback(
    async (ghUser: string, lcUser: string) => {
      setLoading(true);
      try {
        const [ghRes, lcRes] = await Promise.all([
          fetch(`/api/github?username=${encodeURIComponent(ghUser)}`),
          fetch(`/api/leetcode?username=${encodeURIComponent(lcUser)}`),
        ]);
        if (ghRes.ok) {
          const ghJson: GitHubTelemetry = await ghRes.json();
          setGhData(ghJson);
          onGitHubLoaded?.(ghJson);
        }
        if (lcRes.ok) {
          const lcJson: LeetCodeTelemetry = await lcRes.json();
          setLcData(lcJson);
        }
      } finally {
        setLoading(false);
      }
    },
    [onGitHubLoaded]
  );

  useEffect(() => {
    fetchTelemetry(activeGhUser, activeLcUser);
  }, [activeGhUser, activeLcUser, fetchTelemetry]);

  // Animate LeetCode SVG radial ring & card entrance on scroll
  useEffect(() => {
    if (!sectionRef.current || !lcData) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>("[data-telemetry-card]");
      gsap.fromTo(
        cards,
        { opacity: 0, y: 28 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          stagger: 0.14,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
            once: true,
          },
        }
      );

      if (ringRef.current) {
        const circumference = 2 * Math.PI * 44;
        const pct = Math.min(
          1,
          lcData.totalQuestions > 0 ? lcData.totalSolved / lcData.totalQuestions : 0.12
        );
        // Guarantee a crisp visible arc even for small percentages
        const visualPct = Math.max(0.08, pct);
        gsap.fromTo(
          ringRef.current,
          { strokeDashoffset: circumference },
          {
            strokeDashoffset: circumference * (1 - visualPct),
            duration: 1.25,
            ease: "power3.out",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 78%",
              once: true,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [lcData]);

  const handleApplyHandles = (e: React.FormEvent) => {
    e.preventDefault();
    if (ghInput.trim()) setActiveGhUser(ghInput.trim());
    if (lcInput.trim()) setActiveLcUser(lcInput.trim());
  };

  const handleResetHandles = () => {
    setGhInput("");
    setLcInput("");
    setActiveGhUser(profile.githubUsername);
    setActiveLcUser(profile.leetcodeUsername);
  };

  const circumference = 2 * Math.PI * 44;

  return (
    <section
      ref={sectionRef}
      id="telemetry"
      className="mx-auto max-w-6xl px-6 py-24 sm:px-10 sm:py-32"
    >
      {/* Section Header */}
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between mb-14">
        <div className="space-y-4 max-w-xl">
          <div className="flex items-center gap-2.5 pixel-chip text-[var(--accent)]">
            <PixelTerminal size={14} />
            <span>02 // Live Coding Telemetry</span>
          </div>
          <h2 className="font-display text-3xl font-semibold tracking-tight sm:text-5xl leading-[1.08]">
            Shipped in public, sharpened daily.
          </h2>
          <p className="text-sm leading-relaxed text-[var(--ink-muted)]">
            Synced server-side via Next.js cached routes from GitHub REST and
            LeetCode GraphQL with automatic fallback resilience.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => setShowHandleBar((v) => !v)}
            className="inline-flex items-center gap-2 border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2 text-xs font-mono-tech text-[var(--ink-muted)] hover:border-[var(--border-strong)] hover:text-[var(--ink)] transition-colors cursor-pointer"
          >
            <SlidersHorizontal size={13} />
            <span>Preview any handle</span>
          </button>
          <button
            type="button"
            onClick={() => fetchTelemetry(activeGhUser, activeLcUser)}
            aria-label="Refresh telemetry"
            className="inline-flex h-9 w-9 items-center justify-center border border-[var(--border)] bg-[var(--surface)] text-[var(--ink-muted)] hover:border-[var(--border-strong)] hover:text-[var(--ink)] transition-colors cursor-pointer"
          >
            <RefreshCw size={13} className={loading ? "animate-spin" : ""} />
          </button>
        </div>
      </div>

      {/* Optional live username tester */}
      {showHandleBar && (
        <form
          onSubmit={handleApplyHandles}
          className="mb-10 flex flex-col gap-3 border border-[var(--border-strong)] bg-[var(--surface)] p-5 sm:flex-row sm:items-end"
        >
          <div className="flex-1 space-y-1.5">
            <label className="block text-[11px] font-mono-tech uppercase tracking-wider text-[var(--ink-muted)]">
              GitHub Username
            </label>
            <input
              type="text"
              value={ghInput}
              onChange={(e) => setGhInput(e.target.value)}
              placeholder="e.g. torvalds or your-handle"
              className="w-full border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-sm font-mono-tech text-[var(--ink)] focus:border-[var(--ink)] focus:outline-none"
            />
          </div>
          <div className="flex-1 space-y-1.5">
            <label className="block text-[11px] font-mono-tech uppercase tracking-wider text-[var(--ink-muted)]">
              LeetCode Username
            </label>
            <input
              type="text"
              value={lcInput}
              onChange={(e) => setLcInput(e.target.value)}
              placeholder="e.g. neal_wu or your-handle"
              className="w-full border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-sm font-mono-tech text-[var(--ink)] focus:border-[var(--ink)] focus:outline-none"
            />
          </div>
          <div className="flex items-center gap-2">
            <button
              type="submit"
              className="border border-[var(--ink)] bg-[var(--ink)] px-4 py-2 text-xs font-mono-tech uppercase tracking-wider text-[var(--bg)] hover:bg-[var(--accent)] hover:border-[var(--accent)] hover:text-white transition-colors cursor-pointer"
            >
              Fetch Live
            </button>
            <button
              type="button"
              onClick={handleResetHandles}
              className="border border-[var(--border)] px-3.5 py-2 text-xs font-mono-tech text-[var(--ink-muted)] hover:text-[var(--ink)] cursor-pointer"
            >
              Reset
            </button>
          </div>
        </form>
      )}

      {/* 2-column Bento Telemetry Cards */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* GITHUB TELEMETRY CARD */}
        <div
          data-telemetry-card
          className="gallery-card lg:col-span-6 p-7 sm:p-9 flex flex-col justify-between"
        >
          <div>
            {/* Card top bar */}
            <div className="flex items-center justify-between gap-4 pb-6 border-b border-[var(--border)]">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center border border-[var(--border-strong)] bg-[var(--bg)] pixel-chip text-xs">
                  GH
                </span>
                <div>
                  <a
                    href={ghData?.profileUrl || profile.socials.github}
                    target="_blank"
                    rel="noreferrer"
                    className="group inline-flex items-center gap-1.5 font-display text-lg font-semibold hover:text-[var(--accent)] transition-colors"
                  >
                    <span>@{ghData?.username || activeGhUser}</span>
                    <ArrowUpRight
                      size={14}
                      className="opacity-60 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                    />
                  </a>
                  <p className="text-xs font-mono-tech text-[var(--ink-muted)]">
                    GitHub Open Source
                  </p>
                </div>
              </div>

              <span className="inline-flex items-center gap-1.5 border border-[var(--border)] bg-[var(--bg)] px-2.5 py-1 pixel-chip">
                <span
                  className={`h-1.5 w-1.5 ${
                    ghData?.source === "live"
                      ? "bg-[var(--pixel-green)]"
                      : "bg-[var(--pixel-amber)]"
                  }`}
                />
                <span>{ghData?.source === "live" ? "LIVE" : "DEMO"}</span>
              </span>
            </div>

            {/* Key stats row */}
            <div className="grid grid-cols-3 gap-4 py-6 border-b border-[var(--border)]">
              <div>
                <p className="font-display text-3xl font-semibold tabular-nums">
                  {ghData ? ghData.totalStars.toLocaleString() : "—"}
                </p>
                <p className="mt-1 text-[11px] font-mono-tech uppercase tracking-wider text-[var(--ink-muted)]">
                  Total Stars
                </p>
              </div>
              <div>
                <p className="font-display text-3xl font-semibold tabular-nums">
                  {ghData ? ghData.publicRepos.toLocaleString() : "—"}
                </p>
                <p className="mt-1 text-[11px] font-mono-tech uppercase tracking-wider text-[var(--ink-muted)]">
                  Public Repos
                </p>
              </div>
              <div>
                <p className="font-display text-3xl font-semibold tabular-nums">
                  {ghData ? ghData.followers.toLocaleString() : "—"}
                </p>
                <p className="mt-1 text-[11px] font-mono-tech uppercase tracking-wider text-[var(--ink-muted)]">
                  Followers
                </p>
              </div>
            </div>

            {/* Language Distribution Bar */}
            {ghData && ghData.languages.length > 0 && (
              <div className="py-6 border-b border-[var(--border)] space-y-3">
                <div className="flex items-center justify-between text-[11px] font-mono-tech text-[var(--ink-muted)]">
                  <span>LANGUAGE MIX</span>
                  <span>TOP {ghData.languages.length}</span>
                </div>
                <div className="flex h-2.5 w-full gap-1 bg-[var(--bg)] p-0.5 border border-[var(--border)]">
                  {ghData.languages.map((lang) => (
                    <div
                      key={lang.name}
                      style={{
                        width: `${Math.max(lang.percentage, 4)}%`,
                        backgroundColor: lang.color,
                      }}
                      title={`${lang.name}: ${lang.percentage}%`}
                    />
                  ))}
                </div>
                <div className="flex flex-wrap gap-x-4 gap-y-1.5">
                  {ghData.languages.map((lang) => (
                    <span
                      key={lang.name}
                      className="inline-flex items-center gap-1.5 text-xs font-mono-tech text-[var(--ink-muted)]"
                    >
                      <span
                        className="h-2 w-2"
                        style={{ backgroundColor: lang.color }}
                      />
                      <span className="text-[var(--ink)]">{lang.name}</span>
                      <span>{lang.percentage}%</span>
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Top Repos List */}
            <div className="pt-6 space-y-3">
              <p className="text-[11px] font-mono-tech uppercase tracking-wider text-[var(--ink-muted)]">
                Highlighted Repositories
              </p>
              <div className="space-y-2.5">
                {(ghData?.topRepos || []).slice(0, 4).map((repo) => (
                  <a
                    key={repo.id}
                    href={repo.htmlUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-start justify-between gap-4 border border-[var(--border)] bg-[var(--bg)]/60 p-3.5 hover:border-[var(--border-strong)] hover:bg-[var(--bg)] transition-colors"
                  >
                    <div className="min-w-0">
                      <p className="font-mono-tech text-xs font-medium text-[var(--ink)] group-hover:text-[var(--accent)] truncate transition-colors">
                        {repo.name}
                      </p>
                      <p className="mt-1 text-xs text-[var(--ink-muted)] line-clamp-1">
                        {repo.description || "Clean modular engineering repository."}
                      </p>
                    </div>
                    <div className="flex shrink-0 items-center gap-3 text-[11px] font-mono-tech text-[var(--ink-muted)]">
                      <span className="inline-flex items-center gap-1">
                        <Star size={11} className="text-[var(--pixel-amber)]" />
                        {repo.stars}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <GitFork size={11} />
                        {repo.forks}
                      </span>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {ghData?.notice && (
            <p className="mt-5 pt-4 border-t border-[var(--border)] text-[11px] font-mono-tech text-[var(--ink-muted)]">
              {ghData.notice}
            </p>
          )}
        </div>

        {/* LEETCODE TELEMETRY CARD */}
        <div
          data-telemetry-card
          className="gallery-card lg:col-span-6 p-7 sm:p-9 flex flex-col justify-between"
        >
          <div>
            {/* Card top bar */}
            <div className="flex items-center justify-between gap-4 pb-6 border-b border-[var(--border)]">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center border border-[var(--border-strong)] bg-[var(--bg)] pixel-chip text-xs text-[var(--accent)]">
                  LC
                </span>
                <div>
                  <a
                    href={lcData?.profileUrl || profile.socials.leetcode}
                    target="_blank"
                    rel="noreferrer"
                    className="group inline-flex items-center gap-1.5 font-display text-lg font-semibold hover:text-[var(--accent)] transition-colors"
                  >
                    <span>@{lcData?.username || activeLcUser}</span>
                    <ArrowUpRight
                      size={14}
                      className="opacity-60 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                    />
                  </a>
                  <p className="text-xs font-mono-tech text-[var(--ink-muted)]">
                    LeetCode Algorithms
                  </p>
                </div>
              </div>

              <span className="inline-flex items-center gap-1.5 border border-[var(--border)] bg-[var(--bg)] px-2.5 py-1 pixel-chip">
                <span
                  className={`h-1.5 w-1.5 ${
                    lcData?.source === "live"
                      ? "bg-[var(--pixel-green)]"
                      : "bg-[var(--pixel-amber)]"
                  }`}
                />
                <span>{lcData?.source === "live" ? "LIVE" : "DEMO"}</span>
              </span>
            </div>

            {/* Radial Solved Ring + Difficulty Bars */}
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-center py-6 border-b border-[var(--border)]">
              {/* SVG Ring */}
              <div className="sm:col-span-5 flex items-center justify-center">
                <div className="relative flex h-32 w-32 items-center justify-center">
                  <svg className="h-full w-full -rotate-90" viewBox="0 0 100 100">
                    <circle
                      cx="50"
                      cy="50"
                      r="44"
                      fill="none"
                      stroke="var(--border)"
                      strokeWidth="6"
                    />
                    <circle
                      ref={ringRef}
                      cx="50"
                      cy="50"
                      r="44"
                      fill="none"
                      stroke="var(--accent)"
                      strokeWidth="6"
                      strokeLinecap="square"
                      strokeDasharray={circumference}
                      strokeDashoffset={circumference * 0.85}
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                    <span className="font-display text-2xl font-semibold tabular-nums leading-none">
                      {lcData ? lcData.totalSolved : "—"}
                    </span>
                    <span className="mt-1 text-[10px] font-mono-tech uppercase tracking-wider text-[var(--ink-muted)]">
                      Solved
                    </span>
                  </div>
                </div>
              </div>

              {/* Difficulty Breakdown */}
              <div className="sm:col-span-7 space-y-3.5">
                {[
                  {
                    label: "Easy",
                    solved: lcData?.easySolved ?? 0,
                    total: lcData?.easyTotal ?? 850,
                    color: "var(--pixel-green)",
                  },
                  {
                    label: "Medium",
                    solved: lcData?.mediumSolved ?? 0,
                    total: lcData?.mediumTotal ?? 1750,
                    color: "var(--pixel-amber)",
                  },
                  {
                    label: "Hard",
                    solved: lcData?.hardSolved ?? 0,
                    total: lcData?.hardTotal ?? 800,
                    color: "var(--pixel-red)",
                  },
                ].map((tier) => {
                  const pct =
                    tier.total > 0
                      ? Math.min(100, Math.round((tier.solved / tier.total) * 100))
                      : 0;
                  return (
                    <div key={tier.label} className="space-y-1.5">
                      <div className="flex items-center justify-between text-xs font-mono-tech">
                        <span className="text-[var(--ink-muted)]">
                          {tier.label}
                        </span>
                        <span className="tabular-nums text-[var(--ink)]">
                          {tier.solved}
                          <span className="text-[var(--ink-muted)]">
                            /{tier.total}
                          </span>
                        </span>
                      </div>
                      <div className="h-1.5 w-full bg-[var(--surface-subtle)]">
                        <div
                          className="h-full transition-all duration-700"
                          style={{
                            width: `${Math.max(pct, tier.solved > 0 ? 4 : 0)}%`,
                            backgroundColor: tier.color,
                          }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Contest & Ranking Strip */}
            <div className="grid grid-cols-3 gap-3 py-5 border-b border-[var(--border)] text-center sm:text-left">
              <div>
                <p className="inline-flex items-center gap-1.5 font-display text-xl font-semibold tabular-nums">
                  <Trophy size={14} className="text-[var(--pixel-amber)]" />
                  <span>{lcData?.contestRating ?? "N/A"}</span>
                </p>
                <p className="text-[10px] font-mono-tech uppercase tracking-wider text-[var(--ink-muted)]">
                  Contest Rating
                </p>
              </div>
              <div>
                <p className="font-display text-xl font-semibold tabular-nums">
                  {lcData?.contestTopPercentage
                    ? `Top ${lcData.contestTopPercentage}%`
                    : lcData?.ranking
                    ? `#${lcData.ranking.toLocaleString()}`
                    : "—"}
                </p>
                <p className="text-[10px] font-mono-tech uppercase tracking-wider text-[var(--ink-muted)]">
                  Global Standing
                </p>
              </div>
              <div>
                <p className="font-display text-xl font-semibold tabular-nums">
                  {lcData ? `${lcData.streakDays}d` : "—"}
                </p>
                <p className="text-[10px] font-mono-tech uppercase tracking-wider text-[var(--ink-muted)]">
                  Max Streak
                </p>
              </div>
            </div>

            {/* Pixel-Art Submission Heatmap (16 weeks) */}
            {lcData && lcData.heatmap.length > 0 && (
              <div className="py-5 border-b border-[var(--border)] space-y-3">
                <div className="flex items-center justify-between text-[11px] font-mono-tech text-[var(--ink-muted)]">
                  <span>16-WEEK PIXEL ACTIVITY</span>
                  <span>{lcData.activeDays} active days</span>
                </div>
                <div className="grid grid-flow-col grid-rows-7 gap-1 overflow-x-auto pb-1">
                  {lcData.heatmap.map((day) => (
                    <span
                      key={day.date}
                      title={`${day.date}: ${day.count} submission${day.count === 1 ? "" : "s"}`}
                      className={`h-2.5 w-2.5 sm:h-3 sm:w-3 ${HEATMAP_LEVEL_COLORS[day.level]} transition-transform hover:scale-125`}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* Recent Accepted Problems */}
            <div className="pt-5 space-y-2.5">
              <p className="text-[11px] font-mono-tech uppercase tracking-wider text-[var(--ink-muted)]">
                Recent Accepted Submissions
              </p>
              {(lcData?.recentAccepted || []).slice(0, 3).map((sub) => (
                <a
                  key={`${sub.titleSlug}-${sub.timestamp}`}
                  href={`https://leetcode.com/problems/${sub.titleSlug}/`}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center justify-between gap-3 border border-[var(--border)] bg-[var(--bg)]/60 px-3.5 py-2.5 hover:border-[var(--border-strong)] hover:bg-[var(--bg)] transition-colors"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <PixelDiamond
                      size={6}
                      className="text-[var(--pixel-green)] shrink-0"
                    />
                    <span className="text-xs font-medium text-[var(--ink)] group-hover:text-[var(--accent)] truncate transition-colors">
                      {sub.title}
                    </span>
                  </div>
                  <div className="flex shrink-0 items-center gap-2 text-[10px] font-mono-tech text-[var(--ink-muted)]">
                    <span className="uppercase">{sub.lang}</span>
                    <span>·</span>
                    <span>{formatRelativeUnix(sub.timestamp)}</span>
                  </div>
                </a>
              ))}
            </div>
          </div>

          {lcData?.notice && (
            <p className="mt-5 pt-4 border-t border-[var(--border)] text-[11px] font-mono-tech text-[var(--ink-muted)]">
              {lcData.notice}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
