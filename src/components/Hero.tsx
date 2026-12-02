"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Award,
  Calendar,
  Code2,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  MapPin,
  Sparkles,
} from "lucide-react";
import { PROFILE } from "@/data/portfolio";

export function Hero() {
  const prefersReduced = useReducedMotion();

  const fadeUp = (delay: number) =>
    prefersReduced
      ? {}
      : {
          initial: { opacity: 0, y: 18 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] as const },
        };

  return (
    <section
      id="top"
      className="relative overflow-hidden pt-28 pb-20 sm:pt-36 sm:pb-28"
    >
      {/* Subtle spatial backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div className="bg-architectural-grid absolute inset-0 opacity-80 [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_80%)]" />
        <div className="absolute -top-32 left-1/4 h-[420px] w-[420px] rounded-full bg-emerald-500/10 blur-[120px]" />
        <div className="absolute top-12 right-1/5 h-[360px] w-[360px] rounded-full bg-sky-500/10 blur-[120px]" />
      </div>

      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10">
        {/* Left column: Identity & Positioning */}
        <div className="lg:col-span-7">
          <motion.div
            {...fadeUp(0)}
            className="mb-6 inline-flex flex-wrap items-center gap-2.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-medium text-[var(--accent-primary)]"
          >
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            <span>Seeking PFE Internship · {PROFILE.pfePeriod}</span>
          </motion.div>

          <motion.p
            {...fadeUp(0.06)}
            className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--text-muted)] sm:text-sm"
          >
            {PROFILE.status}
          </motion.p>

          <motion.h1
            {...fadeUp(0.12)}
            className="mt-3 font-display text-4xl font-bold tracking-tight text-[var(--text-primary)] sm:text-6xl lg:text-[3.75rem] lg:leading-[1.06]"
          >
            {PROFILE.name}
          </motion.h1>

          <motion.p
            {...fadeUp(0.18)}
            className="mt-4 text-xl font-medium tracking-tight text-[var(--text-secondary)] sm:text-2xl"
          >
            Building reliable{" "}
            <span className="text-gradient-accent font-semibold">
              software, modern web platforms
            </span>{" "}
            &amp;{" "}
            <span className="text-[var(--text-primary)] font-semibold">
              AI-integrated applications
            </span>
            .
          </motion.p>

          <motion.p
            {...fadeUp(0.24)}
            className="mt-5 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)]"
          >
            Third-year Computer Science student at{" "}
            <span className="font-medium text-[var(--text-primary)]">ISI Kef</span>{" "}
            with hands-on experience in strict TypeScript/React frontends, Django
            web systems, and competitive hackathons &amp; cryptography CTFs. Ready to
            bring rigor and execution to your engineering team for a{" "}
            <span className="font-medium text-[var(--text-primary)]">
              February–May 2027 PFE internship
            </span>
            .
          </motion.p>

          {/* Primary & Secondary CTAs + Social Icon Links */}
          <motion.div
            {...fadeUp(0.3)}
            className="mt-8 flex flex-wrap items-center gap-3.5"
          >
            <a
              href="#projects"
              className="group inline-flex items-center gap-2.5 rounded-xl bg-[var(--accent-primary)] px-6 py-3.5 text-sm font-semibold text-slate-950 shadow-lg shadow-emerald-500/15 transition-all hover:-translate-y-0.5 hover:opacity-95"
            >
              <span>View Projects</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-6 py-3.5 text-sm font-semibold text-[var(--text-primary)] transition-all hover:-translate-y-0.5 hover:border-[var(--accent-primary)]"
            >
              <Mail className="h-4 w-4 text-[var(--accent-primary)]" />
              <span>Contact Me</span>
            </a>

            <div className="flex items-center gap-2 pl-1">
              <a
                href={PROFILE.contact.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Mbarki Oussema on GitHub"
                className="flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] transition-all hover:-translate-y-0.5 hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
              >
                <Github className="h-5 w-5" />
              </a>
              <a
                href={PROFILE.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Mbarki Oussema on LinkedIn"
                className="flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] transition-all hover:-translate-y-0.5 hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
              >
                <Linkedin className="h-5 w-5" />
              </a>
            </div>
          </motion.div>
        </div>

        {/* Right column: Sophisticated Non-Photographic Identity Monogram Card */}
        <motion.div {...fadeUp(0.2)} className="lg:col-span-5">
          <div className="surface-card relative overflow-hidden rounded-3xl p-6 sm:p-8">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -right-24 h-56 w-56 rounded-full bg-gradient-to-br from-emerald-500/20 to-sky-500/10 blur-3xl"
            />

            {/* Monogram emblem header */}
            <div className="relative flex items-center justify-between border-b border-[var(--border-subtle)] pb-6">
              <div className="flex items-center gap-4">
                <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl border border-emerald-500/35 bg-gradient-to-br from-emerald-500/20 via-slate-900/40 to-sky-500/20 shadow-inner">
                  <span className="font-display text-2xl font-bold tracking-wider text-[var(--accent-primary)]">
                    {PROFILE.monogram}
                  </span>
                </div>
                <div>
                  <p className="font-display text-lg font-semibold text-[var(--text-primary)]">
                    {PROFILE.displayName}
                  </p>
                  <p className="flex items-center gap-1.5 text-xs text-[var(--text-secondary)]">
                    <MapPin className="h-3.5 w-3.5 text-[var(--accent-primary)]" />
                    ISI Kef · Tunisia
                  </p>
                </div>
              </div>
              <span className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)]/60 px-2.5 py-1 font-mono text-[11px] text-[var(--text-muted)]">
                L3 CS
              </span>
            </div>

            {/* Verified CV snapshot rows */}
            <div className="mt-6 space-y-3.5">
              <div className="flex items-start gap-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/45 p-3.5">
                <GraduationCap className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-primary)]" />
                <div>
                  <p className="text-xs font-mono uppercase tracking-wider text-[var(--text-muted)]">
                    Academic Track
                  </p>
                  <p className="mt-0.5 text-sm font-medium text-[var(--text-primary)]">
                    Licence en Informatique (2024 – Present)
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/45 p-3.5">
                <Code2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-secondary)]" />
                <div>
                  <p className="text-xs font-mono uppercase tracking-wider text-[var(--text-muted)]">
                    Core Focus
                  </p>
                  <p className="mt-0.5 text-sm font-medium text-[var(--text-primary)]">
                    TypeScript · React · Python · Django · AI/ML
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/45 p-3.5">
                <Award className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                <div>
                  <p className="text-xs font-mono uppercase tracking-wider text-[var(--text-muted)]">
                    Competition Highlights
                  </p>
                  <p className="mt-0.5 text-sm font-medium text-[var(--text-primary)]">
                    1st Place GDSC Hackathon · 1st Place (2×) SECURINETS CTF
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 rounded-2xl border border-emerald-500/25 bg-emerald-500/5 p-3.5">
                <Calendar className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-primary)]" />
                <div className="flex w-full items-center justify-between gap-2">
                  <div>
                    <p className="text-xs font-mono uppercase tracking-wider text-[var(--accent-primary)]">
                      PFE Availability
                    </p>
                    <p className="mt-0.5 text-sm font-semibold text-[var(--text-primary)]">
                      {PROFILE.pfePeriod}
                    </p>
                  </div>
                  <Sparkles className="h-4 w-4 text-[var(--accent-primary)]" />
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
