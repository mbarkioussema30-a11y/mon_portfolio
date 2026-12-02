"use client";

import React from "react";
import {
  BrainCircuit,
  Code2,
  Database,
  Globe,
  Languages as LanguagesIcon,
  Shield,
  Terminal,
  Wrench,
} from "lucide-react";
import { LANGUAGES, PROFILE, SKILL_GROUPS } from "@/data/portfolio";
import { Reveal, SectionHeader } from "./MotionPrimitives";

const SKILL_ICON_MAP: Record<string, React.ReactNode> = {
  languages: <Code2 className="h-4 w-4 text-[var(--accent-primary)]" />,
  web: <Globe className="h-4 w-4 text-[var(--accent-secondary)]" />,
  "data-ai": <BrainCircuit className="h-4 w-4 text-emerald-400" />,
  databases: <Database className="h-4 w-4 text-sky-400" />,
  tools: <Wrench className="h-4 w-4 text-amber-400" />,
  systems: <Shield className="h-4 w-4 text-violet-400" />,
};

export function AboutAndSkills() {
  return (
    <>
      {/* About & Profile Bento */}
      <section id="about" className="scroll-mt-24 py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SectionHeader
            eyebrow="Profile"
            title="Engineering mindset, grounded in fundamentals"
            description="Combining academic computer science foundations with full-stack web craft and hands-on AI application engineering."
            id="about-heading"
          />

          <div className="grid gap-6 lg:grid-cols-12">
            <Reveal className="surface-card rounded-3xl p-6 sm:p-8 lg:col-span-8">
              <div className="mb-4 flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[var(--text-muted)]">
                <Terminal className="h-4 w-4 text-[var(--accent-primary)]" />
                <span>About Me</span>
              </div>
              <p className="text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
                {PROFILE.about}
              </p>

              <div className="mt-8 grid gap-4 border-t border-[var(--border-subtle)] pt-6 sm:grid-cols-3">
                <div>
                  <p className="font-mono text-xs uppercase tracking-wider text-[var(--text-muted)]">
                    Software &amp; Web
                  </p>
                  <p className="mt-1 text-sm font-medium text-[var(--text-primary)]">
                    Strict TypeScript, React hybrid SSR/Client, Django &amp; SQLite
                  </p>
                </div>
                <div>
                  <p className="font-mono text-xs uppercase tracking-wider text-[var(--text-muted)]">
                    AI Integration
                  </p>
                  <p className="mt-1 text-sm font-medium text-[var(--text-primary)]">
                    Machine Learning, Prompt Engineering &amp; AI platform interfaces
                  </p>
                </div>
                <div>
                  <p className="font-mono text-xs uppercase tracking-wider text-[var(--text-muted)]">
                    Security &amp; Problem Solving
                  </p>
                  <p className="mt-1 text-sm font-medium text-[var(--text-primary)]">
                    Linux, Cryptography CTFs &amp; team hackathon execution
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal
              delay={0.08}
              className="surface-card flex flex-col justify-between rounded-3xl p-6 sm:p-8 lg:col-span-4"
            >
              <div>
                <div className="mb-5 flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[var(--text-muted)]">
                  <LanguagesIcon className="h-4 w-4 text-[var(--accent-secondary)]" />
                  <span>Languages</span>
                </div>
                <ul className="space-y-3">
                  {LANGUAGES.map((lang) => (
                    <li
                      key={lang.name}
                      className="flex items-center justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/45 px-4 py-3"
                    >
                      <div className="flex items-center gap-3">
                        <span className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2 py-0.5 font-mono text-[11px] font-semibold text-[var(--accent-primary)]">
                          {lang.code}
                        </span>
                        <span className="text-sm font-medium text-[var(--text-primary)]">
                          {lang.name}
                        </span>
                      </div>
                      <span className="text-xs text-[var(--text-secondary)]">
                        {lang.level}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="scroll-mt-24 py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SectionHeader
            eyebrow="Technical Stack"
            title="Verified skills across languages, web, data & systems"
            description="Every language, framework, database, and tool below reflects coursework, project implementation, and technical training."
            id="skills-heading"
          />

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {SKILL_GROUPS.map((group, idx) => (
              <Reveal
                key={group.id}
                delay={idx * 0.05}
                className="surface-card group rounded-3xl p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--border-strong)]"
              >
                <div className="mb-4 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/70">
                      {SKILL_ICON_MAP[group.id]}
                    </div>
                    <div>
                      <h3 className="font-display text-base font-semibold text-[var(--text-primary)]">
                        {group.category}
                      </h3>
                      <p className="text-xs text-[var(--text-muted)]">{group.subtitle}</p>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)]/60 px-3 py-1.5 font-mono text-xs text-[var(--text-primary)] transition-colors group-hover:border-[var(--border-strong)]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
