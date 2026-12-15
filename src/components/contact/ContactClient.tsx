"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ArrowUpRight, Copy, Send } from "lucide-react";
import { profile } from "@/config/profile";
import { FloatingCanvas } from "../motion/FloatingCanvas";
import { MagneticWrap } from "../motion/MagneticButton";
import {
  PixelCheck,
  PixelEnvelope,
  PixelSparkle,
} from "../pixel/PixelArt";

const TOPICS = [
  "Project Inquiry",
  "Full-Time Role",
  "Open Source",
  "Just Saying Hi",
];

export function ContactClient() {
  const rootRef = useRef<HTMLDivElement>(null);
  const successRef = useRef<HTMLDivElement>(null);

  const [localTime, setLocalTime] = useState<string>("");
  const [copied, setCopied] = useState(false);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState(TOPICS[0]);
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState(""); // honeypot

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [sentNotice, setSentNotice] = useState<string | null>(null);

  // Live local clock
  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat("en-US", {
          timeZone: profile.timezone,
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: false,
        }).format(new Date());
        setLocalTime(formatted);
      } catch {
        setLocalTime(new Date().toTimeString().slice(0, 8));
      }
    };
    updateClock();
    const id = window.setInterval(updateClock, 1000);
    return () => window.clearInterval(id);
  }, []);

  // GSAP entrance
  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-contact-reveal]",
        { opacity: 0, y: 26 },
        {
          opacity: 1,
          y: 0,
          duration: 0.72,
          stagger: 0.08,
          ease: "power3.out",
        }
      );
    }, rootRef);

    return () => ctx.revert();
  }, []);

  // Celebrate sent state with GSAP
  useEffect(() => {
    if (!sentNotice || !successRef.current) return;
    gsap.fromTo(
      successRef.current,
      { opacity: 0, scale: 0.96, y: 12 },
      { opacity: 1, scale: 1, y: 0, duration: 0.45, ease: "power3.out" }
    );
  }, [sentNotice]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, topic, message, website }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setError(data.error || "Something went wrong. Please try again.");
      } else {
        setSentNotice(data.message || "Message sent!");
        setName("");
        setEmail("");
        setMessage("");
      }
    } catch {
      setError("Network error. You can always email me directly.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      ref={rootRef}
      className="relative overflow-hidden py-24 sm:py-32"
    >
      <FloatingCanvas variant="contact" />

      <div className="relative z-10 mx-auto max-w-6xl px-6 sm:px-10">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-12 lg:items-start">
          {/* Left Column — Direct Info & Live Clock */}
          <div className="lg:col-span-5 space-y-10">
            <div className="space-y-5">
              <div
                data-contact-reveal
                className="flex items-center gap-2.5 pixel-chip text-[var(--accent)]"
              >
                <PixelEnvelope size={16} />
                <span>03 // Contact</span>
              </div>

              <h1
                data-contact-reveal
                className="font-display text-4xl font-semibold tracking-[-0.03em] leading-[1.05] sm:text-6xl"
              >
                Let&apos;s build something memorable.
              </h1>

              <p
                data-contact-reveal
                className="text-base leading-relaxed text-[var(--ink-muted)]"
              >
                I respond to every thoughtful note within 24–48 hours. Share a
                quick overview of your project, role, or idea — or copy my
                email directly.
              </p>
            </div>

            {/* Copy Email Card */}
            <div data-contact-reveal className="gallery-card p-6 space-y-4">
              <p className="text-[11px] font-mono-tech uppercase tracking-wider text-[var(--ink-muted)]">
                Direct Email
              </p>
              <div className="flex items-center justify-between gap-3">
                <a
                  href={`mailto:${profile.email}`}
                  className="font-display text-lg font-medium hover:text-[var(--accent)] transition-colors truncate"
                >
                  {profile.email}
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex shrink-0 items-center gap-1.5 border border-[var(--border-strong)] bg-[var(--bg)] px-3 py-2 text-xs font-mono-tech text-[var(--ink)] hover:border-[var(--ink)] transition-colors cursor-pointer"
                >
                  {copied ? (
                    <>
                      <PixelCheck
                        size={13}
                        className="text-[var(--pixel-green)]"
                      />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy size={13} />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Live Status + Time */}
            <div
              data-contact-reveal
              className="grid grid-cols-2 gap-4 text-xs font-mono-tech"
            >
              <div className="gallery-card p-5 space-y-1.5">
                <span className="text-[10px] uppercase tracking-wider text-[var(--ink-muted)]">
                  Local Time
                </span>
                <p className="text-base font-medium tabular-nums text-[var(--ink)]">
                  {localTime || "--:--:--"}
                </p>
                <p className="text-[11px] text-[var(--ink-muted)]">
                  {profile.location}
                </p>
              </div>
              <div className="gallery-card p-5 space-y-1.5">
                <span className="text-[10px] uppercase tracking-wider text-[var(--ink-muted)]">
                  Status
                </span>
                <p className="flex items-center gap-2 text-base font-medium text-[var(--ink)]">
                  <span className="h-2 w-2 bg-[var(--pixel-green)]" />
                  <span>{profile.availability.open ? "Open" : "Booked"}</span>
                </p>
                <p className="text-[11px] text-[var(--ink-muted)]">
                  Replies in ~24h
                </p>
              </div>
            </div>

            {/* Social Links */}
            <div data-contact-reveal className="space-y-3">
              <p className="pixel-chip text-[var(--ink-muted)]">
                Find Me Online
              </p>
              <div className="grid grid-cols-2 gap-2.5">
                {[
                  { label: "GitHub", href: profile.socials.github },
                  { label: "LinkedIn", href: profile.socials.linkedin },
                  { label: "Instagram", href: profile.socials.instagram },
                  { label: "LeetCode", href: profile.socials.leetcode },
                ].map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-center justify-between border border-[var(--border)] bg-[var(--surface)] px-4 py-3 text-xs font-mono-tech text-[var(--ink-muted)] hover:border-[var(--border-strong)] hover:text-[var(--ink)] transition-colors"
                  >
                    <span>{s.label}</span>
                    <ArrowUpRight
                      size={13}
                      className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column — Production Contact Form */}
          <div data-contact-reveal className="lg:col-span-7">
            <div className="gallery-card p-8 sm:p-11">
              {sentNotice ? (
                <div
                  ref={successRef}
                  className="py-12 text-center space-y-6"
                >
                  <div className="mx-auto flex h-16 w-16 items-center justify-center border border-[var(--border-strong)] bg-[var(--bg)] text-[var(--pixel-green)]">
                    <PixelSparkle size={26} />
                  </div>
                  <div className="space-y-2">
                    <p className="pixel-chip text-[var(--pixel-green)]">
                      TRANSMISSION RECEIVED
                    </p>
                    <h2 className="font-display text-3xl font-semibold tracking-tight">
                      Thanks for reaching out!
                    </h2>
                    <p className="mx-auto max-w-md text-sm leading-relaxed text-[var(--ink-muted)]">
                      {sentNotice}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSentNotice(null)}
                    className="border border-[var(--border-strong)] bg-[var(--bg)] px-5 py-2.5 text-xs font-mono-tech uppercase tracking-wider text-[var(--ink)] hover:border-[var(--ink)] transition-colors cursor-pointer"
                  >
                    Send Another Note
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-7" noValidate>
                  {/* Honeypot field for spam bots */}
                  <input
                    type="text"
                    name="website"
                    value={website}
                    onChange={(e) => setWebsite(e.target.value)}
                    tabIndex={-1}
                    autoComplete="off"
                    className="hidden"
                    aria-hidden="true"
                  />

                  {/* Topic selector */}
                  <div className="space-y-3">
                    <label className="block text-[11px] font-mono-tech uppercase tracking-wider text-[var(--ink-muted)]">
                      What are we talking about?
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {TOPICS.map((t) => {
                        const active = topic === t;
                        return (
                          <button
                            key={t}
                            type="button"
                            onClick={() => setTopic(t)}
                            className={`border px-3.5 py-2 text-xs font-mono-tech transition-colors cursor-pointer ${
                              active
                                ? "border-[var(--ink)] bg-[var(--ink)] text-[var(--bg)]"
                                : "border-[var(--border)] bg-[var(--bg)] text-[var(--ink-muted)] hover:border-[var(--border-strong)] hover:text-[var(--ink)]"
                            }`}
                          >
                            {t}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Name & Email */}
                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    <div className="space-y-2">
                      <label
                        htmlFor="contact-name"
                        className="block text-[11px] font-mono-tech uppercase tracking-wider text-[var(--ink-muted)]"
                      >
                        Your Name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Ada Lovelace"
                        className="w-full border border-[var(--border)] bg-[var(--bg)] px-4 py-3 text-sm text-[var(--ink)] placeholder:text-[var(--ink-muted)]/50 focus:border-[var(--ink)] focus:outline-none transition-colors"
                      />
                    </div>
                    <div className="space-y-2">
                      <label
                        htmlFor="contact-email"
                        className="block text-[11px] font-mono-tech uppercase tracking-wider text-[var(--ink-muted)]"
                      >
                        Email Address *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="ada@analytical.io"
                        className="w-full border border-[var(--border)] bg-[var(--bg)] px-4 py-3 text-sm text-[var(--ink)] placeholder:text-[var(--ink-muted)]/50 focus:border-[var(--ink)] focus:outline-none transition-colors"
                      />
                    </div>
                  </div>

                  {/* Message */}
                  <div className="space-y-2">
                    <label
                      htmlFor="contact-message"
                      className="block text-[11px] font-mono-tech uppercase tracking-wider text-[var(--ink-muted)]"
                    >
                      Message *
                    </label>
                    <textarea
                      id="contact-message"
                      required
                      rows={6}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tell me about what you're building, timelines, or just say hello..."
                      className="w-full resize-none border border-[var(--border)] bg-[var(--bg)] px-4 py-3 text-sm leading-relaxed text-[var(--ink)] placeholder:text-[var(--ink-muted)]/50 focus:border-[var(--ink)] focus:outline-none transition-colors"
                    />
                  </div>

                  {error && (
                    <p
                      role="alert"
                      className="border border-[var(--pixel-red)]/40 bg-[var(--pixel-red)]/10 px-4 py-3 text-xs font-mono-tech text-[var(--pixel-red)]"
                    >
                      {error}
                    </p>
                  )}

                  <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between pt-2">
                    <p className="text-[11px] font-mono-tech text-[var(--ink-muted)]">
                      Protected with honeypot spam filtering.
                    </p>
                    <MagneticWrap>
                      <button
                        type="submit"
                        disabled={submitting}
                        className="inline-flex items-center gap-2.5 border border-[var(--ink)] bg-[var(--ink)] px-7 py-3.5 text-xs font-mono-tech uppercase tracking-[0.14em] text-[var(--bg)] hover:bg-[var(--accent)] hover:border-[var(--accent)] hover:text-white disabled:opacity-50 transition-colors cursor-pointer"
                      >
                        <span>{submitting ? "Sending..." : "Send Message"}</span>
                        <Send size={13} />
                      </button>
                    </MagneticWrap>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
