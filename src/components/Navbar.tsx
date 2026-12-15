"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { profile } from "@/config/profile";
import { useTheme } from "./ThemeProvider";
import { PixelDiamond, PixelMoon, PixelSun } from "./pixel/PixelArt";

const NAV_LINKS = [
  { href: "/", label: "Home", index: "01" },
  { href: "/about", label: "About", index: "02" },
  { href: "/contact", label: "Contact", index: "03" },
];

export function Navbar() {
  const pathname = usePathname();
  const { theme, toggleTheme, mounted } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 backdrop-blur-md bg-[var(--bg)]/85 border-b border-[var(--border)] transition-colors">
      <div className="mx-auto flex h-18 max-w-6xl items-center justify-between px-6 sm:px-10">
        {/* Monogram / Wordmark */}
        <Link
          href="/"
          className="group flex items-center gap-3 text-[var(--ink)] focus:outline-none"
        >
          <span className="flex h-8 w-8 items-center justify-center border border-[var(--border-strong)] bg-[var(--surface)] pixel-chip text-[11px] transition-transform duration-300 group-hover:-translate-y-0.5">
            {profile.monogram}
          </span>
          <div className="flex flex-col">
            <span className="font-display text-sm font-semibold tracking-tight leading-none">
              {profile.name}
            </span>
            <span className="mt-1 flex items-center gap-1.5 font-mono-tech text-[10px] text-[var(--ink-muted)] leading-none">
              <span className="inline-block h-1.5 w-1.5 bg-[var(--pixel-green)]" />
              <span>PORTFOLIO · 26</span>
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-10" aria-label="Main">
          {NAV_LINKS.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`group relative flex items-center gap-2 py-2 text-sm transition-colors ${
                  active
                    ? "text-[var(--ink)] font-medium"
                    : "text-[var(--ink-muted)] hover:text-[var(--ink)]"
                }`}
              >
                <span className="font-mono-tech text-[10px] opacity-55">
                  {item.index}
                </span>
                <span>{item.label}</span>
                {active && (
                  <span className="absolute -bottom-[21px] left-1/2 -translate-x-1/2 text-[var(--accent)]">
                    <PixelDiamond size={6} />
                  </span>
                )}
              </Link>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle light or dark theme"
            className="flex h-9 w-9 items-center justify-center border border-[var(--border)] bg-[var(--surface)] text-[var(--ink)] hover:border-[var(--border-strong)] transition-all cursor-pointer active:scale-95"
            title={
              mounted
                ? theme === "light"
                  ? "Switch to Obsidian Dark"
                  : "Switch to Gallery Light"
                : "Toggle theme"
            }
          >
            {mounted && theme === "dark" ? (
              <PixelSun size={16} />
            ) : (
              <PixelMoon size={16} />
            )}
          </button>

          <Link
            href="/contact"
            className="hidden sm:inline-flex items-center gap-2 border border-[var(--ink)] bg-[var(--ink)] px-4 py-2 text-xs font-mono-tech uppercase tracking-wider text-[var(--bg)] hover:bg-[var(--accent)] hover:border-[var(--accent)] hover:text-white transition-colors"
          >
            <span>Let&apos;s Talk</span>
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((o) => !o)}
            aria-label="Toggle navigation menu"
            className="flex md:hidden h-9 w-9 items-center justify-center border border-[var(--border)] bg-[var(--surface)] text-[var(--ink)] cursor-pointer"
          >
            {mobileOpen ? <X size={16} /> : <Menu size={16} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-[var(--border)] bg-[var(--bg)] px-6 py-6">
          <nav className="flex flex-col gap-4" aria-label="Mobile">
            {NAV_LINKS.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center justify-between py-2 border-b border-[var(--border)] text-base ${
                    active
                      ? "text-[var(--ink)] font-medium"
                      : "text-[var(--ink-muted)]"
                  }`}
                >
                  <span>{item.label}</span>
                  <span className="font-mono-tech text-xs text-[var(--accent)]">
                    {item.index}
                  </span>
                </Link>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}
