"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Cpu,
  ExternalLink,
  FolderGit2,
  GitBranch,
  Layers,
  Lock,
  Maximize2,
  Network,
  ShieldCheck,
  Sparkles,
  UserCheck,
  X,
} from "lucide-react";
import {
  BANKAI_PROJECT,
  GITHUB_EXPLORER_PROJECT,
  type ProjectScreenshot,
} from "@/data/portfolio";
import { Reveal, SectionHeader } from "./MotionPrimitives";

export function ProjectsSection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const screenshots = BANKAI_PROJECT.screenshots;
  const heroShot = screenshots[0];
  const storyShots = screenshots.slice(1);

  useEffect(() => {
    if (activeIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveIndex(null);
      if (e.key === "ArrowRight")
        setActiveIndex((prev) => (prev === null ? 0 : (prev + 1) % screenshots.length));
      if (e.key === "ArrowLeft")
        setActiveIndex((prev) =>
          prev === null ? 0 : (prev - 1 + screenshots.length) % screenshots.length
        );
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [activeIndex, screenshots.length]);

  const activeShot: ProjectScreenshot | null =
    activeIndex !== null ? screenshots[activeIndex] : null;

  return (
    <section id="projects" className="scroll-mt-24 py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeader
          eyebrow="Featured Projects"
          title="Selected engineering work"
          description="Two focused projects: a flagship neuro-symbolic AI banking & insurance platform built in a hackathon context, and a public full-stack Django web application."
          id="projects-heading"
        />

        {/* PROJECT 1 — BANKAI / HACKWEEN FLAGSHIP CASE STUDY */}
        <article
          aria-labelledby="bankai-title"
          className="surface-card relative overflow-hidden rounded-[2rem] p-6 sm:p-10"
        >
          {/* Ambient corner light */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-36 -right-36 h-80 w-80 rounded-full bg-emerald-500/10 blur-[110px]"
          />

          {/* Case study header */}
          <Reveal className="relative border-b border-[var(--border-subtle)] pb-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/35 bg-emerald-500/10 px-3.5 py-1 font-mono text-xs font-medium text-[var(--accent-primary)]">
                <Sparkles className="h-3.5 w-3.5" />
                {BANKAI_PROJECT.badge}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-primary)]/60 px-3 py-1 font-mono text-xs text-[var(--text-muted)]">
                <Lock className="h-3 w-3" />
                Private Hackathon Project · Visual Case Study
              </span>
            </div>

            <h3
              id="bankai-title"
              className="mt-5 font-display text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl"
            >
              {BANKAI_PROJECT.title}
            </h3>

            <p className="mt-3 max-w-3xl text-base leading-relaxed text-[var(--text-secondary)]">
              {BANKAI_PROJECT.context}
            </p>
          </Reveal>

          {/* Problem -> Solution */}
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            <Reveal className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/50 p-6">
              <div className="mb-2.5 flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-amber-400">
                <Layers className="h-4 w-4" />
                <span>01 · The Problem</span>
              </div>
              <p className="text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                {BANKAI_PROJECT.problem}
              </p>
            </Reveal>

            <Reveal
              delay={0.06}
              className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/50 p-6"
            >
              <div className="mb-2.5 flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[var(--accent-secondary)]">
                <Cpu className="h-4 w-4" />
                <span>02 · The Solution</span>
              </div>
              <p className="text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                {BANKAI_PROJECT.solution}
              </p>
            </Reveal>
          </div>

          {/* Hero Screenshot Showcase */}
          <Reveal className="mt-10">
            <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
              <div>
                <p className="font-mono text-xs uppercase tracking-wider text-[var(--accent-primary)]">
                  Visual Proof · Platform Interface
                </p>
                <h4 className="mt-1 font-display text-xl font-semibold text-[var(--text-primary)]">
                  {heroShot.title}
                </h4>
              </div>
              <button
                type="button"
                onClick={() => setActiveIndex(0)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 py-2 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent-primary)]"
              >
                <Maximize2 className="h-3.5 w-3.5 text-[var(--accent-primary)]" />
                Inspect Fullscreen
              </button>
            </div>

            <div
              onClick={() => setActiveIndex(0)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setActiveIndex(0);
                }
              }}
              aria-label={`Inspect ${heroShot.title} screenshot`}
              className="group relative cursor-pointer overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-slate-950/90 shadow-2xl transition-all duration-300 hover:border-emerald-500/50"
            >
              {/* Subtle top bar */}
              <div className="flex items-center justify-between border-b border-white/10 bg-slate-900/90 px-4 py-2.5">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-slate-600" />
                  <span className="h-2.5 w-2.5 rounded-full bg-slate-600" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/80" />
                  <span className="ml-2 font-mono text-[11px] text-slate-400">
                    bankai / admin / application-review
                  </span>
                </div>
                <span className="rounded-md bg-emerald-500/15 px-2 py-0.5 font-mono text-[11px] text-emerald-300">
                  {heroShot.tag}
                </span>
              </div>

              <div className="relative w-full overflow-hidden bg-white">
                <Image
                  src={heroShot.src}
                  alt={heroShot.alt}
                  width={1280}
                  height={988}
                  priority
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 92vw, 1100px"
                  className="h-auto w-full object-contain transition-transform duration-500 group-hover:scale-[1.01]"
                />
              </div>
            </div>

            <div className="mt-4 flex flex-col justify-between gap-4 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/45 p-4 sm:flex-row sm:items-center">
              <p className="max-w-3xl text-sm leading-relaxed text-[var(--text-secondary)]">
                {heroShot.caption}
              </p>
              <div className="flex flex-wrap gap-2 shrink-0">
                {heroShot.highlights.map((chip) => (
                  <span
                    key={chip}
                    className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 py-1 font-mono text-[11px] text-[var(--text-primary)]"
                  >
                    {chip}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>

          {/* 3-Panel Visual Story Grid for the remaining screenshots */}
          <div className="mt-8 grid gap-6 lg:grid-cols-3">
            {storyShots.map((shot, idx) => {
              const modalIdx = idx + 1;
              return (
                <Reveal
                  key={shot.id}
                  delay={idx * 0.08}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/50 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--border-strong)]"
                >
                  <button
                    type="button"
                    onClick={() => setActiveIndex(modalIdx)}
                    aria-label={`Expand ${shot.title} screenshot`}
                    className="relative block w-full overflow-hidden border-b border-[var(--border-subtle)] bg-slate-950 text-left"
                  >
                    <div className="relative aspect-[16/12] w-full bg-slate-950">
                      <Image
                        src={shot.src}
                        alt={shot.alt}
                        fill
                        sizes="(max-width: 1024px) 100vw, 360px"
                        className="object-contain p-1 transition-transform duration-500 group-hover:scale-[1.02]"
                      />
                    </div>
                    <span className="absolute top-3 left-3 rounded-md border border-white/15 bg-slate-950/80 px-2.5 py-1 font-mono text-[11px] text-emerald-300 backdrop-blur-md">
                      {shot.tag}
                    </span>
                    <span className="absolute right-3 bottom-3 flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 bg-slate-950/80 text-white opacity-90 transition-opacity group-hover:opacity-100">
                      <Maximize2 className="h-3.5 w-3.5" />
                    </span>
                  </button>

                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <h5 className="font-display text-base font-semibold text-[var(--text-primary)]">
                        {shot.title}
                      </h5>
                      <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                        {shot.caption}
                      </p>
                    </div>
                    <div className="mt-4 flex flex-wrap gap-1.5 pt-3 border-t border-[var(--border-subtle)]">
                      {shot.highlights.map((item) => (
                        <span
                          key={item}
                          className="rounded-md bg-[var(--bg-elevated)] px-2 py-0.5 font-mono text-[11px] text-[var(--text-muted)]"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>

          {/* Clear Attribution: My Contribution vs Overall System Capabilities */}
          <div className="mt-10 grid gap-6 lg:grid-cols-12">
            <Reveal className="rounded-2xl border border-emerald-500/30 bg-emerald-500/[0.04] p-6 sm:p-7 lg:col-span-6">
              <div className="mb-4 flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-500/15 text-[var(--accent-primary)]">
                  <UserCheck className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--accent-primary)]">
                    Direct Ownership (CV)
                  </p>
                  <h4 className="font-display text-lg font-semibold text-[var(--text-primary)]">
                    My Frontend Contribution
                  </h4>
                </div>
              </div>
              <ul className="space-y-3">
                {BANKAI_PROJECT.myContributions.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-primary)]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal
              delay={0.08}
              className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/45 p-6 sm:p-7 lg:col-span-6"
            >
              <div className="mb-4 flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-sky-500/15 text-[var(--accent-secondary)]">
                  <Network className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--accent-secondary)]">
                    Platform Architecture (README)
                  </p>
                  <h4 className="font-display text-lg font-semibold text-[var(--text-primary)]">
                    Overall System Capabilities
                  </h4>
                </div>
              </div>
              <ul className="space-y-3">
                {BANKAI_PROJECT.systemCapabilities.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                    <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-secondary)]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          {/* Technologies & Key Technical Concepts */}
          <Reveal className="mt-8 grid gap-6 border-t border-[var(--border-subtle)] pt-8 lg:grid-cols-3">
            <div>
              <p className="mb-3 font-mono text-xs uppercase tracking-wider text-[var(--accent-primary)]">
                My Frontend Stack
              </p>
              <div className="flex flex-wrap gap-2">
                {BANKAI_PROJECT.frontendStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-mono text-xs text-[var(--accent-primary)]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <p className="mb-3 font-mono text-xs uppercase tracking-wider text-[var(--text-muted)]">
                Platform Ecosystem
              </p>
              <div className="flex flex-wrap gap-2">
                {BANKAI_PROJECT.ecosystemStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)]/60 px-3 py-1 font-mono text-xs text-[var(--text-primary)]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <p className="mb-3 font-mono text-xs uppercase tracking-wider text-[var(--text-muted)]">
                Key Technical Concepts
              </p>
              <div className="flex flex-wrap gap-2">
                {BANKAI_PROJECT.keyConcepts.map((concept) => (
                  <span
                    key={concept}
                    className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-1 text-xs text-[var(--text-secondary)]"
                  >
                    {concept}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        </article>

        {/* PROJECT 2 — GITHUB PROFILE EXPLORER (DJANGO) */}
        <Reveal className="mt-10">
          <article
            aria-labelledby="github-explorer-title"
            className="surface-card group relative overflow-hidden rounded-[2rem] p-6 transition-all duration-300 hover:border-[var(--border-strong)] sm:p-9"
          >
            <div className="grid items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-500/30 bg-sky-500/10 px-3 py-1 font-mono text-xs text-[var(--accent-secondary)]">
                    <FolderGit2 className="h-3.5 w-3.5" />
                    {GITHUB_EXPLORER_PROJECT.badge}
                  </span>
                  <span className="font-mono text-xs text-[var(--text-muted)]">
                    {GITHUB_EXPLORER_PROJECT.subtitle}
                  </span>
                </div>

                <h3
                  id="github-explorer-title"
                  className="mt-4 font-display text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl"
                >
                  {GITHUB_EXPLORER_PROJECT.title}
                </h3>

                <p className="mt-3 text-base leading-relaxed text-[var(--text-secondary)]">
                  {GITHUB_EXPLORER_PROJECT.description}
                </p>

                <ul className="mt-5 space-y-2.5">
                  {GITHUB_EXPLORER_PROJECT.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-[var(--text-secondary)]"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-secondary)]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap gap-2">
                  {GITHUB_EXPLORER_PROJECT.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)]/60 px-3 py-1 font-mono text-xs text-[var(--text-primary)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-7">
                  <a
                    href={GITHUB_EXPLORER_PROJECT.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-5 py-3 text-sm font-semibold text-[var(--text-primary)] transition-all hover:-translate-y-0.5 hover:border-[var(--accent-secondary)] hover:text-[var(--accent-secondary)]"
                  >
                    <GitBranch className="h-4 w-4" />
                    <span>{GITHUB_EXPLORER_PROJECT.ctaLabel}</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              </div>

              {/* Clean architectural technical summary card instead of fake screenshot */}
              <div className="lg:col-span-5">
                <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/70 p-5 font-mono text-xs">
                  <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-3 text-[var(--text-muted)]">
                    <span>repository / architecture</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </div>
                  <div className="mt-4 space-y-3 text-[var(--text-secondary)]">
                    <div className="flex items-center justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 py-2.5">
                      <span className="text-[var(--text-muted)]">Framework</span>
                      <span className="font-semibold text-[var(--text-primary)]">Django (Python)</span>
                    </div>
                    <div className="flex items-center justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 py-2.5">
                      <span className="text-[var(--text-muted)]">Integration</span>
                      <span className="font-semibold text-[var(--accent-secondary)]">GitHub REST API</span>
                    </div>
                    <div className="flex items-center justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 py-2.5">
                      <span className="text-[var(--text-muted)]">Persistence</span>
                      <span className="font-semibold text-[var(--text-primary)]">SQLite · CRUD</span>
                    </div>
                    <div className="flex items-center justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 py-2.5">
                      <span className="text-[var(--text-muted)]">UI Features</span>
                      <span className="font-semibold text-[var(--text-primary)]">Pagination · Charts · Dark Mode</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </article>
        </Reveal>
      </div>

      {/* Lightbox Modal for inspecting BankAI screenshots without cropping */}
      <AnimatePresence>
        {activeShot && activeIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-label={activeShot.title}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md sm:p-8"
            onClick={() => setActiveIndex(null)}
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[92vh] w-full max-w-6xl flex-col overflow-hidden rounded-2xl border border-white/15 bg-slate-950 shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-white/10 px-5 py-3.5">
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-wider text-emerald-400">
                    {activeShot.tag} · {activeIndex + 1} / {screenshots.length}
                  </span>
                  <h4 className="font-display text-base font-semibold text-white sm:text-lg">
                    {activeShot.title}
                  </h4>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    aria-label="Previous screenshot"
                    onClick={() =>
                      setActiveIndex(
                        (activeIndex - 1 + screenshots.length) % screenshots.length
                      )
                    }
                    className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-white hover:bg-white/10"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next screenshot"
                    onClick={() =>
                      setActiveIndex((activeIndex + 1) % screenshots.length)
                    }
                    className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-white hover:bg-white/10"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    aria-label="Close screenshot preview"
                    onClick={() => setActiveIndex(null)}
                    className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-white hover:bg-white/10"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="relative flex-1 overflow-auto bg-slate-900/70 p-4">
                <div className="relative mx-auto flex min-h-[55vh] max-w-5xl items-center justify-center">
                  <Image
                    src={activeShot.src}
                    alt={activeShot.alt}
                    width={1280}
                    height={1000}
                    className="max-h-[70vh] w-auto rounded-lg object-contain"
                  />
                </div>
              </div>

              <div className="border-t border-white/10 bg-slate-950 px-5 py-3.5">
                <p className="text-sm text-slate-300">{activeShot.caption}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
