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
      className="resume-print-backdrop fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/75 p-3 backdrop-blur-sm sm:p-6"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="print-only-sheet relative my-2 w-full max-w-[816px] overflow-hidden rounded-xl border border-[var(--border)] bg-white text-[#111827] shadow-[var(--shadow-elevated)]"
      >
        {/* Action bar (hidden when printing) */}
        <div className="no-print flex items-center justify-between gap-4 border-b border-[var(--border)] bg-[var(--bg-surface)] px-5 py-3 text-[var(--text-primary)]">
          <div>
            <p className="font-mono text-xs font-medium text-[var(--text-primary)]">
              One-Page Engineering Resume
            </p>
            <p className="text-[11px] text-[var(--text-muted)]">
              ATS single-page print &amp; PDF layout
            </p>
          </div>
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

        {/* Crisp One-Page White ATS Resume Sheet */}
        <article className="resume-paper-body bg-white px-7 py-6 font-sans text-[#111827] sm:px-10 sm:py-8">
          {/* Centered Classic ATS Header */}
          <header className="text-center">
            <h1
              className="text-[22px] font-bold tracking-[0.04em] text-[#111827] uppercase leading-tight print:text-[18pt]"
            >
              {PROFILE.fullName}
            </h1>
            <p className="mt-1 text-[11.5px] leading-snug text-[#1F2937] print:text-[9.5pt]">
              {PROFILE.roleTitle}
              <span className="mx-1.5 text-[#6B7280]">|</span>
              {PROFILE.location}
              <span className="mx-1.5 text-[#6B7280]">|</span>
              <a
                href={`mailto:${PROFILE.email}`}
                className="text-[#1F2937] hover:underline"
              >
                {PROFILE.email}
              </a>
            </p>
            <p className="mt-0.5 text-[11.5px] leading-snug print:text-[9.5pt]">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#1D4ED8] hover:underline"
              >
                github.com/samarthrbhatt10
              </a>
              <span className="mx-1.5 text-[#6B7280]">|</span>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#1D4ED8] hover:underline"
              >
                linkedin.com/in/samarth-bhatt-3085a12a8
              </a>
            </p>
          </header>

          {/* SUMMARY */}
          <section className="mt-3.5 print:mt-3">
            <h2
              className="border-b-[1.5px] border-[#111827] pb-0.5 text-[11.5px] font-bold tracking-[0.04em] text-[#111827] uppercase print:text-[10pt]"
            >
              Summary
            </h2>
            <p className="mt-1.5 text-[11px] leading-[1.42] text-[#1F2937] print:text-[9pt] print:leading-[1.36]">
              {PROFILE.bio}
            </p>
          </section>

          {/* TECHNICAL SKILLS & CERTIFICATIONS */}
          <section className="mt-3 print:mt-2.5">
            <h2
              className="border-b-[1.5px] border-[#111827] pb-0.5 text-[11.5px] font-bold tracking-[0.04em] text-[#111827] uppercase print:text-[10pt]"
            >
              Technical Skills &amp; Certifications
            </h2>
            <ul className="mt-1.5 list-disc space-y-1 pl-4 text-[11px] leading-[1.38] text-[#1F2937] print:text-[8.8pt] print:leading-[1.32]">
              {SKILL_GROUPS.map((group) => (
                <li key={group.title}>
                  <span className="font-bold text-[#111827]">{group.title}:</span>{' '}
                  {group.items.join(' · ')}
                </li>
              ))}
            </ul>
          </section>

          {/* SELECTED SHIPPED PROJECTS */}
          <section className="mt-3 print:mt-2.5">
            <h2
              className="border-b-[1.5px] border-[#111827] pb-0.5 text-[11.5px] font-bold tracking-[0.04em] text-[#111827] uppercase print:text-[10pt]"
            >
              Selected Shipped Projects
            </h2>
            <div className="mt-1.5 space-y-2.5 print:space-y-2">
              {FLAGSHIP_PROJECTS.map((project) => (
                <div key={project.slug}>
                  <div className="flex items-baseline justify-between gap-3">
                    <div className="flex flex-wrap items-baseline gap-x-2 text-[11.5px] leading-snug print:text-[9.3pt]">
                      <span className="font-bold text-[#111827]">
                        {project.name} — {project.subtitle}
                      </span>
                      <span className="text-[10.5px] font-normal print:text-[8.6pt]">
                        {project.liveUrl && (
                          <>
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-[#1D4ED8] underline underline-offset-2"
                            >
                              Live Demo
                            </a>
                            <span className="mx-1 text-[#6B7280]">|</span>
                          </>
                        )}
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[#1D4ED8] underline underline-offset-2"
                        >
                          GitHub
                        </a>
                      </span>
                    </div>
                    <span className="shrink-0 text-[11px] font-bold text-[#111827] print:text-[9pt]">
                      {project.year}
                    </span>
                  </div>
                  <p className="text-[10.5px] italic leading-snug text-[#4B5563] print:text-[8.5pt]">
                    Stack: {project.stack.join(' · ')}
                  </p>
                  <ul className="mt-0.5 list-disc pl-4 text-[11px] leading-[1.36] text-[#1F2937] print:text-[8.8pt] print:leading-[1.32]">
                    <li>
                      {project.outcomeHeadline} {project.cardSummary}
                    </li>
                  </ul>
                </div>
              ))}

              {/* Additional Builds */}
              <div className="pt-0.5 text-[11px] leading-[1.36] text-[#1F2937] print:text-[8.8pt] print:leading-[1.32]">
                <p className="font-bold text-[#111827]">Additional Builds:</p>
                <ul className="mt-0.5 list-disc space-y-0.5 pl-4">
                  {ADDITIONAL_BUILDS.map((build) => (
                    <li key={build.id}>
                      <span className="font-semibold text-[#111827]">
                        {build.name}
                      </span>{' '}
                      <span className="text-[#4B5563]">({build.category})</span>
                      {build.repoUrl && (
                        <>
                          {' '}
                          <a
                            href={build.repoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[10.5px] text-[#1D4ED8] underline underline-offset-2 print:text-[8.5pt]"
                          >
                            GitHub
                          </a>
                        </>
                      )}
                      : {build.tagline}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          {/* EDUCATION & EXPERIENCE */}
          <section className="mt-3 print:mt-2.5">
            <h2
              className="border-b-[1.5px] border-[#111827] pb-0.5 text-[11.5px] font-bold tracking-[0.04em] text-[#111827] uppercase print:text-[10pt]"
            >
              Education &amp; Experience
            </h2>
            <div className="mt-1.5 space-y-2 print:space-y-1.5">
              {TIMELINE.map((item) => (
                <div key={item.title}>
                  <div className="flex items-baseline justify-between gap-3">
                    <p className="text-[11.5px] leading-snug text-[#111827] print:text-[9.2pt]">
                      <span className="font-bold">{item.title}</span>
                      <span className="mx-1.5 text-[#6B7280]">·</span>
                      <span className="font-medium text-[#1F2937]">
                        {item.organization}
                      </span>
                    </p>
                    <span className="shrink-0 text-[11px] font-bold text-[#111827] print:text-[8.8pt]">
                      {item.period}
                    </span>
                  </div>
                  <ul className="mt-0.5 list-disc pl-4 text-[11px] leading-[1.36] text-[#1F2937] print:text-[8.8pt] print:leading-[1.32]">
                    <li>{item.summary}</li>
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* Subtle Classic Resume Footer */}
          <footer className="mt-4 flex items-center justify-between border-t border-[#D1D5DB] pt-1.5 text-[10px] text-[#6B7280] print:mt-3 print:text-[8pt]">
            <span>{PROFILE.fullName} — Resume</span>
            <span>Page 1 of 1</span>
          </footer>
        </article>
      </div>
    </div>
  );
}
