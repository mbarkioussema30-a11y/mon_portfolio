import React from "react";
import { ArrowUp, Github, Linkedin, Mail } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

export function Footer() {
  return (
    <footer className="border-t border-[var(--border-subtle)] py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-4 sm:flex-row sm:px-6">
        <div className="flex items-center gap-3">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-strong)] bg-[var(--accent-soft)] font-display text-xs font-bold text-[var(--accent-primary)]">
            {PROFILE.monogram}
          </span>
          <div>
            <p className="font-display text-sm font-semibold text-[var(--text-primary)]">
              {PROFILE.displayName}
            </p>
            <p className="font-mono text-xs text-[var(--text-muted)]">
              ISI Kef · Seeking PFE ({PROFILE.pfePeriod})
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <a
            href={PROFILE.contact.emailHref}
            aria-label="Email Mbarki Oussema"
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
          >
            <Mail className="h-4 w-4" />
          </a>
          <a
            href={PROFILE.contact.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
          >
            <Linkedin className="h-4 w-4" />
          </a>
          <a
            href={PROFILE.contact.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
          >
            <Github className="h-4 w-4" />
          </a>
          <a
            href="#top"
            aria-label="Back to top"
            className="ml-2 inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-2 font-mono text-xs text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
          >
            <ArrowUp className="h-3.5 w-3.5" />
            <span>Top</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
