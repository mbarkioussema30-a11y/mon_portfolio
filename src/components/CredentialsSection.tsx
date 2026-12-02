"use client";

import React from "react";
import {
  Award,
  BadgeCheck,
  BookOpen,
  Calendar,
  GraduationCap,
  HeartHandshake,
  MapPin,
  ShieldAlert,
  Trophy,
} from "lucide-react";
import {
  ACHIEVEMENTS,
  CERTIFICATIONS,
  EDUCATION,
  TRAINING_WORKSHOPS,
} from "@/data/portfolio";
import { Reveal, SectionHeader } from "./MotionPrimitives";

export function CredentialsSection() {
  const featuredAchievements = ACHIEVEMENTS.filter((item) => item.featured);
  const otherAchievements = ACHIEVEMENTS.filter((item) => !item.featured);

  return (
    <>
      {/* Education & Certifications */}
      <section id="education" className="scroll-mt-24 py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SectionHeader
            eyebrow="Academic Background"
            title="Education, certifications & workshops"
            description="Formal computer science training combined with verified cloud, data, LLM prompt engineering, Linux, and English credentials."
            id="education-heading"
          />

          <div className="grid gap-8 lg:grid-cols-12">
            {/* Education Timeline */}
            <div className="space-y-5 lg:col-span-5">
              <h3 className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[var(--text-muted)]">
                <GraduationCap className="h-4 w-4 text-[var(--accent-primary)]" />
                <span>Education</span>
              </h3>

              <div className="space-y-4">
                {EDUCATION.map((edu, idx) => (
                  <Reveal
                    key={edu.institution}
                    delay={idx * 0.08}
                    className="surface-card relative rounded-3xl p-6"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-primary)]/60 px-3 py-1 font-mono text-xs text-[var(--accent-primary)]">
                        <Calendar className="h-3 w-3" />
                        {edu.period}
                      </span>
                      {edu.distinction && (
                        <span className="rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 font-mono text-xs font-medium text-amber-400">
                          {edu.distinction}
                        </span>
                      )}
                    </div>

                    <h4 className="mt-4 font-display text-lg font-semibold text-[var(--text-primary)]">
                      {edu.degree}
                    </h4>
                    <p className="mt-1 text-sm font-medium text-[var(--text-secondary)]">
                      {edu.institution}
                    </p>
                    {edu.location && (
                      <p className="mt-2 flex items-center gap-1.5 text-xs text-[var(--text-muted)]">
                        <MapPin className="h-3.5 w-3.5" />
                        {edu.location}
                      </p>
                    )}
                  </Reveal>
                ))}
              </div>

              {/* Practical Workshop from CV */}
              {TRAINING_WORKSHOPS.map((workshop) => (
                <Reveal
                  key={workshop.title}
                  delay={0.14}
                  className="surface-card rounded-3xl p-6"
                >
                  <div className="mb-2 flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[var(--accent-secondary)]">
                    <BookOpen className="h-4 w-4" />
                    <span>Workshop &amp; Training</span>
                  </div>
                  <h4 className="font-display text-base font-semibold text-[var(--text-primary)]">
                    {workshop.title}
                  </h4>
                  <p className="mt-0.5 text-xs font-medium text-[var(--text-muted)]">
                    {workshop.organization}
                  </p>
                  <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {workshop.description}
                  </p>
                </Reveal>
              ))}
            </div>

            {/* Certifications */}
            <div className="lg:col-span-7">
              <h3 className="mb-5 flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[var(--text-muted)]">
                <BadgeCheck className="h-4 w-4 text-[var(--accent-secondary)]" />
                <span>Certifications</span>
              </h3>

              <div className="grid gap-4 sm:grid-cols-2">
                {CERTIFICATIONS.map((cert, idx) => (
                  <Reveal
                    key={`${cert.issuer}-${cert.title}`}
                    delay={idx * 0.05}
                    className={`surface-card flex flex-col justify-between rounded-3xl p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--border-strong)] ${
                      idx === CERTIFICATIONS.length - 1 ? "sm:col-span-2" : ""
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent-primary)]">
                          {cert.issuer}
                        </span>
                        <span className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-primary)]/60 px-2 py-0.5 font-mono text-[11px] text-[var(--text-muted)]">
                          {cert.category}
                        </span>
                      </div>
                      <h4 className="mt-3 font-display text-base font-semibold leading-snug text-[var(--text-primary)]">
                        {cert.title}
                      </h4>
                    </div>

                    {cert.date && (
                      <p className="mt-4 flex items-center gap-1.5 font-mono text-xs text-[var(--text-muted)]">
                        <Calendar className="h-3.5 w-3.5" />
                        {cert.date}
                      </p>
                    )}
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Achievements & Competitions */}
      <section id="achievements" className="scroll-mt-24 py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SectionHeader
            eyebrow="Competitions & Leadership"
            title="Proven under pressure in hackathons & CTFs"
            description="First-place finishes in competitive software hackathons and cryptography Capture The Flag events, alongside active student leadership."
            id="achievements-heading"
          />

          {/* Two Prominent 1st-Place Achievements */}
          <div className="grid gap-6 md:grid-cols-2">
            {featuredAchievements.map((item, idx) => (
              <Reveal
                key={item.title}
                delay={idx * 0.08}
                className="surface-card relative overflow-hidden rounded-3xl border-amber-500/30 p-7 transition-all duration-300 hover:-translate-y-1"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-20 -right-20 h-44 w-44 rounded-full bg-amber-500/12 blur-3xl"
                />
                <div className="relative flex items-start justify-between gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-amber-500/35 bg-amber-500/15 text-amber-400">
                    <Trophy className="h-6 w-6" />
                  </div>
                  <div className="flex flex-col items-end gap-1">
                    <span className="rounded-full border border-amber-500/40 bg-amber-500/15 px-3.5 py-1 font-mono text-xs font-bold text-amber-300">
                      {item.badge}
                    </span>
                    {item.date && (
                      <span className="font-mono text-[11px] text-[var(--text-muted)]">
                        {item.date}
                      </span>
                    )}
                  </div>
                </div>

                <h3 className="mt-5 font-display text-2xl font-bold text-[var(--text-primary)]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                  {item.description}
                </p>
              </Reveal>
            ))}
          </div>

          {/* Additional Engagement & Competitions */}
          <div className="mt-6 grid gap-5 md:grid-cols-3">
            {otherAchievements.map((item, idx) => (
              <Reveal
                key={item.title}
                delay={idx * 0.06}
                className="surface-card rounded-3xl p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--border-strong)]"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/60 text-[var(--accent-secondary)]">
                    {item.category === "competition" ? (
                      <ShieldAlert className="h-4 w-4" />
                    ) : item.title.includes("IDER") ? (
                      <HeartHandshake className="h-4 w-4 text-emerald-400" />
                    ) : (
                      <Award className="h-4 w-4" />
                    )}
                  </div>
                  <span className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)]/60 px-2.5 py-1 font-mono text-[11px] text-[var(--text-secondary)]">
                    {item.badge}
                  </span>
                </div>

                <h4 className="mt-4 font-display text-lg font-semibold text-[var(--text-primary)]">
                  {item.title}
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {item.description}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
