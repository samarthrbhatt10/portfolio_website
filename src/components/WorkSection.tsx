import { useState } from 'react';
import { ArrowUpRight, ChevronDown, ChevronUp, ExternalLink, Github } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import {
  ADDITIONAL_BUILDS,
  FLAGSHIP_PROJECTS,
  type CaseStudyProject,
} from '../data/portfolioData';
import { filterProjects, type ProjectCategory } from '../utils/portfolioFilters';
import { EASE_EXPO, ScrollReveal } from './ScrollReveal';
import { TransitOpsSchematic } from './TransitOpsSchematic';

interface WorkSectionProps {
  onOpenCaseStudy: (slug: string) => void;
  onRequestDemo: (projectName: string) => void;
}

const FILTER_OPTIONS: ReadonlyArray<{ value: ProjectCategory; label: string }> = [
  { value: 'all', label: 'All Work' },
  { value: 'ai-systems', label: 'AI Systems' },
  { value: 'full-stack', label: 'Full-Stack' },
  { value: 'operations', label: 'Operations' },
];

function ProjectMediaFrame({
  project,
  onOpenCaseStudy,
}: {
  project: CaseStudyProject;
  onOpenCaseStudy: (slug: string) => void;
}) {
  const [imgFailed, setImgFailed] = useState(false);

  if (!project.heroImage || imgFailed) {
    return (
      <button
        type="button"
        onClick={() => onOpenCaseStudy(project.slug)}
        aria-label={`Open full case study for ${project.name}`}
        className="group block w-full text-left"
      >
        <div className="transition-transform duration-300 group-hover:-translate-y-1">
          <TransitOpsSchematic />
        </div>
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={() => onOpenCaseStudy(project.slug)}
      aria-label={`Open full case study for ${project.name}`}
      className="group relative block w-full overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--bg-surface)] text-left shadow-[var(--shadow-card)] transition-all duration-300 hover:border-[var(--border-strong)] hover:shadow-[var(--shadow-elevated)]"
    >
      <div className="aspect-[16/10] overflow-hidden bg-[var(--bg-surface-2)]">
        <img
          src={project.heroImage}
          alt={project.heroAlt}
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className={`h-full w-full object-cover transition-transform duration-500 ease-out ${
            project.cropDesktopChrome
              ? 'scale-[1.15] object-center group-hover:scale-[1.18]'
              : 'object-top group-hover:scale-[1.03]'
          }`}
        />
      </div>
      <div className="flex items-center justify-between gap-4 border-t border-[var(--border)] bg-[var(--bg-surface)] px-4 py-3 text-xs text-[var(--text-secondary)]">
        <span className="truncate font-mono">{project.proofMetric}</span>
        <span className="inline-flex items-center gap-1 font-semibold text-[var(--accent)] whitespace-nowrap shrink-0">
          <span>Case study</span>
          <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </span>
      </div>
    </button>
  );
}

export function WorkSection({ onOpenCaseStudy, onRequestDemo }: WorkSectionProps) {
  const prefersReduced = useReducedMotion();
  const [activeFilter, setActiveFilter] = useState<ProjectCategory>('all');
  const [expandedNoteId, setExpandedNoteId] = useState<string | null>(null);

  const visibleProjects = filterProjects(FLAGSHIP_PROJECTS, activeFilter);

  return (
    <section id="work" className="border-b border-[var(--border)] py-20 sm:py-28">
      <div className="mx-auto max-w-[1200px] px-6">
        {/* Section header + interactive category filter */}
        <ScrollReveal>
          <div className="flex flex-col gap-6 border-b border-[var(--border)] pb-8 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="font-mono text-xs text-[var(--accent)]">
                01. Selected Engineering Work
              </p>
              <h2 className="font-display text-balance mt-3 text-3xl font-medium tracking-tight text-[var(--text-primary)] sm:text-4xl">
                Shipped systems, written as honest case studies.
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[var(--text-secondary)]">
                Every project leads with what was hard, the architecture decisions made under real constraints, and links you can verify directly.
              </p>
            </div>

            <div className="flex flex-col items-start gap-2 md:items-end">
              <div
                role="tablist"
                aria-label="Filter selected projects by discipline"
                className="flex flex-wrap items-center gap-1 rounded-lg border border-[var(--border)] bg-[var(--bg-surface)] p-1"
              >
                {FILTER_OPTIONS.map((option) => {
                  const isActive = activeFilter === option.value;
                  return (
                    <button
                      key={option.value}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveFilter(option.value)}
                      className={`rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                        isActive
                          ? 'bg-[var(--accent)] text-[var(--accent-contrast)]'
                          : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                      }`}
                    >
                      {option.label}
                    </button>
                  );
                })}
              </div>
              <p className="font-mono text-xs text-[var(--text-muted)]" aria-live="polite">
                Showing {visibleProjects.length} of {FLAGSHIP_PROJECTS.length} flagship case studies
              </p>
            </div>
          </div>
        </ScrollReveal>

        {/* Flagship Case Studies List */}
        <div className="mt-12 space-y-20 sm:space-y-24">
          {visibleProjects.map((project, idx) => {
            const reversed = idx % 2 === 1;
            return (
              <motion.article
                key={project.slug}
                initial={prefersReduced ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.45, ease: EASE_EXPO }}
                className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12"
              >
                {/* Media Showcase */}
                <div className={`lg:col-span-7 ${reversed ? 'lg:order-2' : ''}`}>
                  <ProjectMediaFrame
                    project={project}
                    onOpenCaseStudy={onOpenCaseStudy}
                  />
                </div>

                {/* Editorial Content Column */}
                <div className={`lg:col-span-5 ${reversed ? 'lg:order-1' : ''}`}>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--text-muted)]">
                    <span className="font-mono text-[var(--accent)]">{project.index}.</span>
                    <span>{project.year}</span>
                    <span aria-hidden="true">·</span>
                    <span>{project.context}</span>
                  </div>

                  <h3 className="font-display mt-3 text-2xl font-medium tracking-tight text-[var(--text-primary)] sm:text-[1.85rem]">
                    {project.name}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-[var(--text-muted)]">
                    {project.subtitle}
                  </p>

                  <p className="mt-4 text-base font-medium leading-relaxed text-[var(--text-primary)]">
                    {project.outcomeHeadline}
                  </p>

                  <p className="mt-3 text-sm leading-[1.7] text-[var(--text-secondary)]">
                    {project.cardSummary}
                  </p>

                  {/* Unboxed stack metadata with typographic separators */}
                  <p className="mt-5 font-mono text-xs leading-relaxed text-[var(--text-muted)]">
                    {project.stack.join(' · ')}
                  </p>

                  {/* Action bar */}
                  <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[var(--border)] pt-5">
                    <button
                      type="button"
                      onClick={() => onOpenCaseStudy(project.slug)}
                      className="inline-flex h-10 items-center gap-1.5 rounded-md bg-[var(--accent)] px-4 text-sm font-semibold text-[var(--accent-contrast)] whitespace-nowrap shrink-0 transition-colors hover:bg-[var(--accent-hover)]"
                    >
                      <span>Read case study</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </button>

                    {project.liveUrl ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex h-10 items-center gap-1.5 rounded-md border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3.5 text-sm font-medium text-[var(--text-primary)] whitespace-nowrap shrink-0 transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                      >
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Live demo</span>
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={() => onRequestDemo(project.name)}
                        className="inline-flex h-10 items-center gap-1.5 rounded-md border border-[var(--border)] bg-[var(--bg-surface)] px-3.5 text-sm font-medium text-[var(--text-secondary)] whitespace-nowrap shrink-0 transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                      >
                        <span>Demo on request</span>
                      </button>
                    )}

                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`View ${project.name} repository on GitHub`}
                      className="inline-flex h-10 items-center gap-1.5 px-2 text-sm font-medium text-[var(--text-secondary)] whitespace-nowrap shrink-0 transition-colors hover:text-[var(--text-primary)]"
                    >
                      <Github className="h-4 w-4" aria-hidden="true" />
                      <span>GitHub</span>
                    </a>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Additional Engineering Notes (Debug Dungeon & PriceGlance) */}
        <ScrollReveal className="mt-24 border-t border-[var(--border)] pt-14">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono text-xs text-[var(--text-muted)]">
                Additional Engineering Notes
              </p>
              <h3 className="font-display mt-2 text-2xl font-medium text-[var(--text-primary)]">
                Security audits &amp; systems experiments
              </h3>
            </div>
            <p className="text-sm text-[var(--text-secondary)]">
              Walkthroughs &amp; private repositories shared on request.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            {ADDITIONAL_BUILDS.map((build) => {
              const isExpanded = expandedNoteId === build.id;
              return (
                <div
                  key={build.id}
                  className="rounded-xl border border-[var(--border)] bg-[var(--bg-surface)] p-6 transition-colors hover:border-[var(--border-strong)]"
                >
                  <p className="font-mono text-xs text-[var(--accent)]">{build.category}</p>
                  <h4 className="font-display mt-2 text-xl font-medium text-[var(--text-primary)]">
                    {build.name}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {build.tagline}
                  </p>
                  <p className="mt-3 font-mono text-xs text-[var(--text-muted)]">
                    {build.stack.join(' · ')}
                  </p>

                  {isExpanded && (
                    <div className="mt-4 space-y-3 border-t border-[var(--border)] pt-4 text-sm leading-[1.7] text-[var(--text-secondary)]">
                      <p>{build.story}</p>
                      <p className="font-medium text-[var(--text-primary)]">
                        Takeaway: {build.keyTakeaway}
                      </p>
                      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                        <span className="text-xs text-[var(--text-muted)]">
                          {build.statusNote}
                        </span>
                        <button
                          type="button"
                          onClick={() => onRequestDemo(build.name)}
                          className="text-xs font-semibold text-[var(--accent)] hover:text-[var(--accent-hover)]"
                        >
                          Request walkthrough →
                        </button>
                      </div>
                    </div>
                  )}

                  <div className="mt-5 border-t border-[var(--border)] pt-4">
                    <button
                      type="button"
                      aria-expanded={isExpanded}
                      onClick={() =>
                        setExpandedNoteId(isExpanded ? null : build.id)
                      }
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--text-primary)] transition-colors hover:text-[var(--accent)]"
                    >
                      <span>{isExpanded ? 'Hide engineering brief' : 'Read engineering brief'}</span>
                      {isExpanded ? (
                        <ChevronUp className="h-4 w-4" aria-hidden="true" />
                      ) : (
                        <ChevronDown className="h-4 w-4" aria-hidden="true" />
                      )}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
