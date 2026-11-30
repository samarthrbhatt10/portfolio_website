import { useEffect } from 'react';
import { Printer, X } from 'lucide-react';
import {
  ADDITIONAL_BUILDS,
  FLAGSHIP_PROJECTS,
  PROFILE,
  SKILL_GROUPS,
  TIMELINE,
} from '../data/portfolioData';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export function ResumeModal({ open, onClose }: ResumeModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Samarth Bhatt Engineering Resume"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/75 p-4 backdrop-blur-sm sm:p-8"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="print-only-sheet relative my-4 w-full max-w-4xl rounded-2xl border border-[var(--border)] bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-[var(--shadow-elevated)]"
      >
        {/* Action bar (hidden when printing) */}
        <div className="no-print flex items-center justify-between gap-4 border-b border-[var(--border)] px-6 py-4">
          <p className="font-mono text-xs text-[var(--text-muted)]">
            One-Page Engineering Resume
          </p>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex h-9 items-center gap-1.5 rounded-md bg-[var(--accent)] px-3.5 text-xs font-semibold text-[var(--accent-contrast)] whitespace-nowrap shrink-0 transition-colors hover:bg-[var(--accent-hover)]"
            >
              <Printer className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Print / Save PDF</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume preview"
              className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[var(--border)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Printable Resume Sheet */}
        <div className="space-y-7 p-6 sm:p-10">
          <div className="flex flex-col justify-between gap-4 border-b border-[var(--border)] pb-5 sm:flex-row sm:items-end">
            <div>
              <h2 className="font-display text-3xl font-medium text-[var(--text-primary)]">
                {PROFILE.fullName}
              </h2>
              <p className="mt-1 text-sm font-medium text-[var(--accent)]">
                {PROFILE.roleTitle} · {PROFILE.location}
              </p>
            </div>
            <div className="space-y-1 text-xs text-[var(--text-secondary)] sm:text-right">
              <p>{PROFILE.email}</p>
              <p>github.com/samarthrbhatt10</p>
              <p>linkedin.com/in/samarth-bhatt-3085a12a8</p>
            </div>
          </div>

          <section>
            <h3 className="font-mono text-xs font-semibold text-[var(--accent)]">
              SUMMARY
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
              {PROFILE.bio}
            </p>
          </section>

          <section>
            <h3 className="font-mono text-xs font-semibold text-[var(--accent)]">
              SELECTED SHIPPED PROJECTS
            </h3>
            <div className="mt-3 space-y-4">
              {FLAGSHIP_PROJECTS.map((project) => (
                <div key={project.slug}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h4 className="text-sm font-semibold text-[var(--text-primary)]">
                      {project.name} — {project.subtitle}
                    </h4>
                    <span className="font-mono text-xs text-[var(--text-muted)]">
                      {project.year}
                    </span>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                    {project.outcomeHeadline} {project.cardSummary}
                  </p>
                  <p className="mt-1 font-mono text-[11px] text-[var(--text-muted)]">
                    Stack: {project.stack.join(' · ')}
                  </p>
                </div>
              ))}
              {ADDITIONAL_BUILDS.map((build) => (
                <div key={build.id}>
                  <h4 className="text-sm font-semibold text-[var(--text-primary)]">
                    {build.name} — {build.category}
                  </h4>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                    {build.tagline}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section className="grid grid-cols-1 gap-6 border-t border-[var(--border)] pt-5 sm:grid-cols-2">
            <div>
              <h3 className="font-mono text-xs font-semibold text-[var(--accent)]">
                EDUCATION &amp; EXPERIENCE
              </h3>
              <div className="mt-3 space-y-3">
                {TIMELINE.map((item) => (
                  <div key={item.title}>
                    <p className="text-xs font-semibold text-[var(--text-primary)]">
                      {item.title} · {item.organization}
                    </p>
                    <p className="font-mono text-[11px] text-[var(--text-muted)]">
                      {item.period}
                    </p>
                    <p className="mt-0.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                      {item.summary}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="font-mono text-xs font-semibold text-[var(--accent)]">
                TECHNICAL SKILLS &amp; CERTIFICATIONS
              </h3>
              <div className="mt-3 space-y-3">
                {SKILL_GROUPS.map((group) => (
                  <div key={group.title}>
                    <p className="text-xs font-semibold text-[var(--text-primary)]">
                      {group.title}
                    </p>
                    <p className="mt-0.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                      {group.items.join(' · ')}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
