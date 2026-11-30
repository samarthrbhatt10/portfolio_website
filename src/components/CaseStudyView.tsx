import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ExternalLink,
  Github,
  Maximize2,
  X,
} from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { FLAGSHIP_PROJECTS, type CaseStudyProject } from '../data/portfolioData';
import { getAdjacentProjects } from '../utils/portfolioFilters';
import { useCursor } from './CursorContext';
import { EASE_EXPO } from './ScrollReveal';
import { TransitOpsSchematic } from './TransitOpsSchematic';

interface CaseStudyViewProps {
  project: CaseStudyProject;
  onClose: () => void;
  onSelectProject: (slug: string) => void;
  onDiscussProject: (projectName: string) => void;
}

const OUTLINE_LINKS = [
  { id: 'cs-story', label: '01. Context & Story' },
  { id: 'cs-problem', label: '02. What Was Hard' },
  { id: 'cs-decisions', label: '03. Engineering Decisions' },
  { id: 'cs-architecture', label: '04. System Architecture' },
  { id: 'cs-changed', label: '05. What Changed' },
  { id: 'cs-outcomes', label: '06. Outcomes & Reflection' },
] as const;

export function CaseStudyView({
  project,
  onClose,
  onSelectProject,
  onDiscussProject,
}: CaseStudyViewProps) {
  const prefersReduced = useReducedMotion();
  const { setCursor, resetCursor } = useCursor();
  const [activeShotIndex, setActiveShotIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const { prev, next } = getAdjacentProjects(FLAGSHIP_PROJECTS, project.slug);
  const activeShot = project.screenshots[activeShotIndex] || null;

  useEffect(() => {
    setActiveShotIndex(0);
    setLightboxOpen(false);
    resetCursor();
    window.scrollTo({ top: 0, behavior: prefersReduced ? 'auto' : 'smooth' });
  }, [project.slug, prefersReduced, resetCursor]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        if (lightboxOpen) {
          setLightboxOpen(false);
        } else {
          onClose();
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxOpen, onClose]);

  return (
    <motion.article
      initial={prefersReduced ? false : { opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={prefersReduced ? undefined : { opacity: 0, y: -10 }}
      transition={{ duration: 0.34, ease: EASE_EXPO }}
      className="min-h-screen bg-[var(--bg-base)] pb-24"
    >
      {/* Case Study Sub-Header Bar */}
      <div className="border-b border-[var(--border)] bg-[var(--bg-surface)]/75">
        <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-4 px-6 py-4">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-2 text-sm font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to all work</span>
          </button>

          <div className="flex flex-wrap items-center gap-3">
            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                onMouseEnter={() => setCursor('LIVE APP', 'accent')}
                onMouseLeave={resetCursor}
                className="inline-flex h-9 items-center gap-1.5 rounded-md bg-[var(--accent)] px-3.5 text-xs font-semibold text-[var(--accent-contrast)] whitespace-nowrap shrink-0 transition-colors hover:bg-[var(--accent-hover)]"
              >
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{project.liveLabel}</span>
              </a>
            ) : (
              <button
                type="button"
                onClick={() => onDiscussProject(project.name)}
                className="inline-flex h-9 items-center gap-1.5 rounded-md border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3.5 text-xs font-medium text-[var(--text-primary)] whitespace-nowrap shrink-0 transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                <span>Request live walkthrough</span>
              </button>
            )}

            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              onMouseEnter={() => setCursor('GITHUB', 'default')}
              onMouseLeave={resetCursor}
              className="inline-flex h-9 items-center gap-1.5 rounded-md border border-[var(--border)] bg-[var(--bg-base)] px-3.5 text-xs font-medium text-[var(--text-primary)] whitespace-nowrap shrink-0 transition-colors hover:border-[var(--border-strong)]"
            >
              <Github className="h-3.5 w-3.5" aria-hidden="true" />
              <span>View GitHub repo</span>
            </a>
          </div>
        </div>
      </div>

      {/* Editorial Title & Executive Brief */}
      <header className="border-b border-[var(--border)] py-14 sm:py-20">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--text-muted)]">
            <span className="font-mono text-[var(--accent)]">Case Study {project.index}</span>
            <span aria-hidden="true">·</span>
            <span>{project.year}</span>
            <span aria-hidden="true">·</span>
            <span>{project.context}</span>
          </div>

          <h1 className="font-display text-balance mt-4 max-w-4xl text-4xl font-medium leading-[1.1] tracking-tight text-[var(--text-primary)] sm:text-5xl">
            {project.name} — {project.subtitle}
          </h1>

          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-[var(--text-secondary)]">
            {project.caseStudy.tldr}
          </p>

          <div className="mt-8 grid grid-cols-1 gap-6 border-t border-[var(--border)] pt-6 sm:grid-cols-3">
            <div>
              <p className="font-mono text-xs text-[var(--text-muted)]">Core Proof</p>
              <p className="mt-1.5 text-sm font-medium text-[var(--text-primary)]">
                {project.proofMetric}
              </p>
            </div>
            <div>
              <p className="font-mono text-xs text-[var(--text-muted)]">Stack</p>
              <p className="mt-1.5 font-mono text-xs leading-relaxed text-[var(--text-secondary)]">
                {project.stack.join(' · ')}
              </p>
            </div>
            <div>
              <p className="font-mono text-xs text-[var(--text-muted)]">Verification</p>
              <div className="mt-1.5 flex flex-wrap items-center gap-4 text-sm">
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-medium text-[var(--accent)] hover:underline"
                >
                  <span>Source code</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                {project.liveUrl ? (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-medium text-[var(--text-primary)] hover:text-[var(--accent)]"
                  >
                    <span>Production URL</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ) : (
                  <span className="text-xs text-[var(--text-muted)]">Live demo on request</span>
                )}
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Primary Visual Showcase / Interactive Gallery */}
      <section aria-label="Product screens and visual architecture" className="border-b border-[var(--border)] bg-[var(--bg-surface)]/40 py-12">
        <div className="mx-auto max-w-[1200px] px-6">
          {activeShot ? (
            <div>
              <div className="surface-dot-grid rounded-2xl border border-[var(--border)] p-2.5 shadow-[var(--shadow-card)]">
                <div className="relative aspect-[16/9] overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--bg-surface)]">
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={activeShot.src}
                      src={activeShot.src}
                      alt={`${project.name} — ${activeShot.title}`}
                      referrerPolicy="no-referrer"
                      initial={prefersReduced ? false : { opacity: 0, scale: 1.02 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={prefersReduced ? undefined : { opacity: 0, scale: 0.99 }}
                      transition={{ duration: 0.26, ease: EASE_EXPO }}
                      className={`h-full w-full object-cover ${
                        activeShot.cropDesktopChrome || project.cropDesktopChrome
                          ? 'scale-[1.22] object-[50%_54%]'
                          : 'object-top'
                      }`}
                    />
                  </AnimatePresence>
                  <button
                    type="button"
                    onClick={() => setLightboxOpen(true)}
                    onMouseEnter={() => setCursor('INSPECT FULLSCREEN', 'accent')}
                    onMouseLeave={resetCursor}
                    aria-label={`Inspect ${activeShot.title} in fullscreen`}
                    className="absolute right-4 bottom-4 inline-flex h-10 items-center gap-2 rounded-md border border-[var(--border-strong)] bg-[var(--bg-base)]/92 px-3.5 text-xs font-medium text-[var(--text-primary)] backdrop-blur-sm transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                  >
                    <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Inspect full capture</span>
                  </button>
                </div>
              </div>

              <div className="mt-4 flex flex-col justify-between gap-2 sm:flex-row sm:items-baseline">
                <p className="text-sm font-semibold text-[var(--text-primary)]">
                  {activeShot.title}
                </p>
                <p className="font-mono text-xs text-[var(--text-muted)]">
                  Screen {activeShotIndex + 1} of {project.screenshots.length}
                </p>
              </div>
              <p className="mt-1 max-w-3xl text-sm leading-relaxed text-[var(--text-secondary)]">
                {activeShot.caption}
              </p>

              {/* Thumbnail selector */}
              {project.screenshots.length > 1 && (
                <div
                  role="tablist"
                  aria-label="Project screenshot gallery"
                  className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-6"
                >
                  {project.screenshots.map((shot, idx) => {
                    const selected = idx === activeShotIndex;
                    return (
                      <button
                        key={shot.src}
                        type="button"
                        role="tab"
                        aria-selected={selected}
                        aria-label={`View screenshot: ${shot.title}`}
                        onClick={() => setActiveShotIndex(idx)}
                        className={`group overflow-hidden rounded-lg border text-left transition-all ${
                          selected
                            ? 'border-[var(--accent)] ring-1 ring-[var(--accent)]'
                            : 'border-[var(--border)] opacity-75 hover:border-[var(--border-strong)] hover:opacity-100'
                        }`}
                      >
                        <div className="aspect-[16/10] overflow-hidden bg-[var(--bg-surface-2)]">
                          <img
                            src={shot.src}
                            alt={shot.title}
                            loading="lazy"
                            referrerPolicy="no-referrer"
                            className={`h-full w-full object-cover ${
                              shot.cropDesktopChrome || project.cropDesktopChrome
                                ? 'scale-[1.15] object-center'
                                : 'object-top'
                            }`}
                          />
                        </div>
                        <div className="truncate bg-[var(--bg-surface)] px-2 py-1.5 text-[11px] font-medium text-[var(--text-secondary)]">
                          {shot.title}
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          ) : (
            <TransitOpsSchematic />
          )}
        </div>
      </section>

      {/* Deep Humanized Case Study Body + Sticky Outline */}
      <div className="mx-auto max-w-[1200px] px-6 pt-16">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Sticky left outline on desktop */}
          <aside className="hidden lg:col-span-3 lg:block">
            <div className="sticky top-24">
              <p className="font-mono text-xs text-[var(--text-muted)]">Contents</p>
              <nav aria-label="Case study sections" className="mt-4 flex flex-col gap-2.5">
                {OUTLINE_LINKS.map((item) => (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    className="text-sm text-[var(--text-secondary)] transition-colors hover:text-[var(--accent)]"
                  >
                    {item.label}
                  </a>
                ))}
              </nav>

              <div className="mt-8 border-t border-[var(--border)] pt-6">
                <button
                  type="button"
                  onClick={() => onDiscussProject(project.name)}
                  className="text-left text-sm font-semibold text-[var(--accent)] hover:text-[var(--accent-hover)]"
                >
                  Ask me about this architecture →
                </button>
              </div>
            </div>
          </aside>

          {/* Main editorial reading column (optimal 65-72ch measure) */}
          <div className="max-w-[70ch] space-y-16 lg:col-span-9">
            <section id="cs-story">
              <p className="font-mono text-xs text-[var(--accent)]">01. Context &amp; Story</p>
              <h2 className="font-display mt-2 text-2xl font-medium text-[var(--text-primary)] sm:text-3xl">
                Why this problem was worth solving properly
              </h2>
              <p className="mt-5 text-base leading-[1.8] text-[var(--text-secondary)]">
                {project.caseStudy.openingStory}
              </p>
            </section>

            <section id="cs-problem" className="border-t border-[var(--border)] pt-12">
              <p className="font-mono text-xs text-[var(--accent)]">02. What Was Hard</p>
              <h2 className="font-display mt-2 text-2xl font-medium text-[var(--text-primary)] sm:text-3xl">
                The real operational friction
              </h2>
              <ul className="mt-6 space-y-4">
                {project.caseStudy.problemContext.map((point, idx) => (
                  <li
                    key={idx}
                    className="grid grid-cols-[24px_1fr] gap-3 text-base leading-[1.75] text-[var(--text-secondary)]"
                  >
                    <span className="font-mono text-xs text-[var(--accent)] pt-1.5">
                      0{idx + 1}
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section id="cs-decisions" className="border-t border-[var(--border)] pt-12">
              <p className="font-mono text-xs text-[var(--accent)]">03. Engineering Decisions</p>
              <h2 className="font-display mt-2 text-2xl font-medium text-[var(--text-primary)] sm:text-3xl">
                Key architectural calls and tradeoffs
              </h2>
              <div className="mt-8 space-y-10">
                {project.caseStudy.decisions.map((decision, idx) => (
                  <div
                    key={decision.title}
                    className="border-b border-[var(--border)] pb-8 last:border-b-0 last:pb-0"
                  >
                    <p className="font-mono text-xs text-[var(--text-muted)]">
                      Decision 0{idx + 1}
                    </p>
                    <h3 className="font-display mt-1.5 text-xl font-medium text-[var(--text-primary)]">
                      {decision.title}
                    </h3>
                    <p className="mt-3 text-base leading-[1.75] text-[var(--text-secondary)]">
                      {decision.reasoning}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)]">
                      <span className="font-semibold text-[var(--text-primary)]">Tradeoff: </span>
                      {decision.tradeoff}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            <section id="cs-architecture" className="border-t border-[var(--border)] pt-12">
              <p className="font-mono text-xs text-[var(--accent)]">04. System Architecture</p>
              <h2 className="font-display mt-2 text-2xl font-medium text-[var(--text-primary)] sm:text-3xl">
                How the pieces fit together
              </h2>
              <p className="mt-4 text-base leading-[1.75] text-[var(--text-secondary)]">
                {project.caseStudy.architectureIntro}
              </p>

              <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {project.caseStudy.architectureSteps.map((step, idx) => (
                  <div
                    key={step.layer}
                    className="rounded-xl border border-[var(--border)] bg-[var(--bg-surface)] p-5"
                  >
                    <p className="font-mono text-xs text-[var(--accent)]">
                      Layer 0{idx + 1}
                    </p>
                    <h3 className="mt-1.5 text-base font-semibold text-[var(--text-primary)]">
                      {step.layer}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {step.detail}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            <section id="cs-changed" className="border-t border-[var(--border)] pt-12">
              <p className="font-mono text-xs text-[var(--accent)]">05. Iteration &amp; Friction</p>
              <h2 className="font-display mt-2 text-2xl font-medium text-[var(--text-primary)] sm:text-3xl">
                What broke — and what I redesigned
              </h2>
              <p className="mt-4 text-base leading-[1.8] text-[var(--text-secondary)]">
                {project.caseStudy.whatBrokeOrChanged}
              </p>
            </section>

            <section id="cs-outcomes" className="border-t border-[var(--border)] pt-12">
              <p className="font-mono text-xs text-[var(--accent)]">06. Outcomes &amp; Reflection</p>
              <h2 className="font-display mt-2 text-2xl font-medium text-[var(--text-primary)] sm:text-3xl">
                What shipped and what stuck with me
              </h2>
              <ul className="mt-5 space-y-3">
                {project.caseStudy.outcomes.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-base leading-relaxed text-[var(--text-secondary)]"
                  >
                    <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 rounded-xl border border-[var(--border)] bg-[var(--bg-surface)] p-6">
                <p className="font-mono text-xs text-[var(--text-muted)]">Personal takeaway</p>
                <p className="font-display mt-2 text-lg leading-relaxed text-[var(--text-primary)]">
                  “{project.caseStudy.reflection}”
                </p>
              </div>
            </section>
          </div>
        </div>

        {/* Next / Previous Case Study Footer Navigation */}
        <nav
          aria-label="Case study pagination"
          className="mt-20 grid grid-cols-1 gap-4 border-t border-[var(--border)] pt-10 sm:grid-cols-2"
        >
          {prev && (
            <button
              type="button"
              onClick={() => onSelectProject(prev.slug)}
              onMouseEnter={() => setCursor('PREVIOUS', 'default')}
              onMouseLeave={resetCursor}
              className="group flex flex-col items-start rounded-xl border border-[var(--border)] bg-[var(--bg-surface)] p-6 text-left transition-colors hover:border-[var(--accent)]"
            >
              <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--text-muted)]">
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Previous case study</span>
              </span>
              <span className="font-display mt-2 text-xl font-medium text-[var(--text-primary)] group-hover:text-[var(--accent)]">
                {prev.index}. {prev.name}
              </span>
              <span className="mt-1 text-sm text-[var(--text-secondary)]">{prev.subtitle}</span>
            </button>
          )}

          {next && (
            <button
              type="button"
              onClick={() => onSelectProject(next.slug)}
              onMouseEnter={() => setCursor('NEXT STUDY', 'accent')}
              onMouseLeave={resetCursor}
              className={`group flex flex-col items-start rounded-xl border border-[var(--border)] bg-[var(--bg-surface)] p-6 text-left transition-colors hover:border-[var(--accent)] sm:items-end sm:text-right ${
                !prev ? 'sm:col-start-2' : ''
              }`}
            >
              <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--text-muted)]">
                <span>Next case study</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
              <span className="font-display mt-2 text-xl font-medium text-[var(--text-primary)] group-hover:text-[var(--accent)]">
                {next.index}. {next.name}
              </span>
              <span className="mt-1 text-sm text-[var(--text-secondary)]">{next.subtitle}</span>
            </button>
          )}
        </nav>
      </div>

      {/* Fullscreen Lightbox Viewer */}
      <AnimatePresence>
        {lightboxOpen && activeShot && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`Fullscreen view: ${activeShot.title}`}
            initial={prefersReduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReduced ? undefined : { opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setLightboxOpen(false)}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black/90 p-4 backdrop-blur-sm sm:p-8"
          >
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={prefersReduced ? undefined : { opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.25, ease: EASE_EXPO }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[92vh] w-full max-w-6xl flex-col overflow-hidden rounded-xl border border-white/15 bg-[#0b0e11]"
            >
              <div className="flex items-center justify-between gap-4 border-b border-white/10 px-5 py-3">
                <div>
                  <p className="text-sm font-semibold text-white">{activeShot.title}</p>
                  <p className="text-xs text-slate-300">{activeShot.caption}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setLightboxOpen(false)}
                  aria-label="Close fullscreen viewer"
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-white/15 text-white transition-colors hover:bg-white/10"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <div className="overflow-auto p-4">
                <img
                  src={activeShot.src}
                  alt={activeShot.title}
                  referrerPolicy="no-referrer"
                  className="mx-auto max-h-[76vh] w-auto object-contain"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.article>
  );
}
