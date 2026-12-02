"use client";

import React, { useState } from "react";
import {
  ArrowUpRight,
  CalendarCheck,
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  Phone,
  Send,
} from "lucide-react";
import { PFE_FOCUS_AREAS, PROFILE } from "@/data/portfolio";
import { Reveal, SectionHeader } from "./MotionPrimitives";

export function PfeAndContact() {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.contact.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      // Fallback: ignore if clipboard access is unavailable
    }
  };

  return (
    <>
      {/* PFE Availability Callout */}
      <section id="pfe" className="scroll-mt-24 py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <Reveal className="surface-card relative overflow-hidden rounded-[2rem] border-emerald-500/30 p-7 sm:p-12">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-28 -left-28 h-80 w-80 rounded-full bg-emerald-500/12 blur-[110px]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-28 -right-28 h-72 w-72 rounded-full bg-sky-500/10 blur-[110px]"
            />

            <div className="relative grid items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/35 bg-emerald-500/10 px-3.5 py-1.5 font-mono text-xs font-medium text-[var(--accent-primary)]">
                  <CalendarCheck className="h-3.5 w-3.5" />
                  <span>PFE Opportunity · {PROFILE.pfePeriod}</span>
                </div>

                <h2 className="mt-5 font-display text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
                  Ready to join your engineering team for my Final Year Project (PFE)
                </h2>

                <p className="mt-4 text-base leading-relaxed text-[var(--text-secondary)]">
                  I am actively looking for a PFE internship for{" "}
                  <span className="font-semibold text-[var(--text-primary)]">
                    {PROFILE.pfePeriod}
                  </span>{" "}
                  where I can contribute to production-grade web applications,
                  software systems, or AI-integrated products while learning alongside
                  experienced engineers.
                </p>

                <div className="mt-7 flex flex-wrap gap-3.5">
                  <a
                    href={PROFILE.contact.emailHref}
                    className="inline-flex items-center gap-2 rounded-xl bg-[var(--accent-primary)] px-6 py-3.5 text-sm font-semibold text-slate-950 transition-all hover:-translate-y-0.5 hover:opacity-95"
                  >
                    <Send className="h-4 w-4" />
                    <span>Discuss a PFE Opportunity</span>
                  </a>
                  <a
                    href={PROFILE.contact.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-5 py-3.5 text-sm font-semibold text-[var(--text-primary)] transition-all hover:-translate-y-0.5 hover:border-[var(--accent-primary)]"
                  >
                    <Linkedin className="h-4 w-4 text-[var(--accent-secondary)]" />
                    <span>Connect on LinkedIn</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/60 p-6">
                  <p className="font-mono text-xs uppercase tracking-wider text-[var(--text-muted)]">
                    Target PFE Tracks
                  </p>
                  <ul className="mt-4 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-1">
                    {PFE_FOCUS_AREAS.map((area) => (
                      <li
                        key={area}
                        className="flex items-center gap-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 py-2.5 text-sm font-medium text-[var(--text-primary)]"
                      >
                        <span
                          className="h-2 w-2 rounded-full bg-[var(--accent-primary)]"
                          aria-hidden="true"
                        />
                        {area}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="scroll-mt-24 py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SectionHeader
            eyebrow="Contact"
            title="Let's connect"
            description="Reach out directly by email, phone, LinkedIn, or GitHub regarding PFE internships or technical collaborations."
            id="contact-heading"
          />

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {/* Email Card with Copy & Mailto */}
            <Reveal className="surface-card flex flex-col justify-between rounded-3xl p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--border-strong)]">
              <div>
                <div className="flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-emerald-500/30 bg-emerald-500/10 text-[var(--accent-primary)]">
                    <Mail className="h-5 w-5" />
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)]/60 px-2.5 py-1 font-mono text-[11px] text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-primary)] hover:text-[var(--text-primary)]"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="h-3 w-3 text-emerald-400" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
                <p className="mt-4 font-mono text-xs uppercase tracking-wider text-[var(--text-muted)]">
                  Email
                </p>
                <p className="mt-1 break-all text-sm font-semibold text-[var(--text-primary)]">
                  {PROFILE.contact.email}
                </p>
              </div>
              <a
                href={PROFILE.contact.emailHref}
                className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-primary)] hover:underline"
              >
                <span>Send an email</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </Reveal>

            {/* Phone Card */}
            <Reveal
              delay={0.05}
              className="surface-card flex flex-col justify-between rounded-3xl p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--border-strong)]"
            >
              <div>
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-sky-500/30 bg-sky-500/10 text-[var(--accent-secondary)]">
                  <Phone className="h-5 w-5" />
                </div>
                <p className="mt-4 font-mono text-xs uppercase tracking-wider text-[var(--text-muted)]">
                  Phone
                </p>
                <p className="mt-1 font-mono text-sm font-semibold text-[var(--text-primary)]">
                  {PROFILE.contact.phoneDisplay}
                </p>
              </div>
              <a
                href={PROFILE.contact.phoneHref}
                className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-secondary)] hover:underline"
              >
                <span>Call directly</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </Reveal>

            {/* LinkedIn Card */}
            <Reveal
              delay={0.1}
              className="surface-card flex flex-col justify-between rounded-3xl p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--border-strong)]"
            >
              <div>
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/70 text-[var(--text-primary)]">
                  <Linkedin className="h-5 w-5 text-sky-400" />
                </div>
                <p className="mt-4 font-mono text-xs uppercase tracking-wider text-[var(--text-muted)]">
                  LinkedIn
                </p>
                <p className="mt-1 text-sm font-semibold text-[var(--text-primary)]">
                  Mbarki Oussema
                </p>
              </div>
              <a
                href={PROFILE.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-secondary)] hover:underline"
              >
                <span>Open profile</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </Reveal>

            {/* GitHub Card */}
            <Reveal
              delay={0.15}
              className="surface-card flex flex-col justify-between rounded-3xl p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--border-strong)]"
            >
              <div>
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/70 text-[var(--text-primary)]">
                  <Github className="h-5 w-5" />
                </div>
                <p className="mt-4 font-mono text-xs uppercase tracking-wider text-[var(--text-muted)]">
                  GitHub
                </p>
                <p className="mt-1 font-mono text-sm font-semibold text-[var(--text-primary)]">
                  @mbarkioussema30-a11y
                </p>
              </div>
              <a
                href={PROFILE.contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-primary)] hover:underline"
              >
                <span>View repositories</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
