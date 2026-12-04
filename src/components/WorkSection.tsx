import { useRef, useState, type MouseEvent } from 'react';
import {
  ArrowUpRight,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  Github,
  LayoutGrid,
  List,
} from 'lucide-react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import {
  ADDITIONAL_BUILDS,
  FLAGSHIP_PROJECTS,
  type CaseStudyProject,
} from '../data/portfolioData';
import { filterProjects, type ProjectCategory } from '../utils/portfolioFilters';
import { useCursor } from './CursorContext';
import { MagneticButton } from './MagneticButton';
import { EASE_EXPO, ScrollReveal } from './ScrollReveal';

interface WorkSectionProps {
  onOpenCaseStudy: (slug: string) => void;
  onRequestDemo: (projectName: string) => void;
}

type WorkViewMode = 'showcase' | 'index';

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
  const prefersReduced = useReducedMotion();
  const { setCursor, resetCursor } = useCursor();
  const [imgFailed, setImgFailed] = useState(false);
  const frameRef = useRef<HTMLButtonElement>(null);

  const { scrollYProgress } = useScroll({
    target: frameRef,
    offset: ['start end', 'end start'],
  });

  // Subtle GPU-composited vertical parallax inside overflow-hidden frame
  const parallaxY = useTransform(scrollYProgress, [0, 1], [-12, 12]);

  if (!project.heroImage || imgFailed) {
    return (
      <button
        ref={frameRef}
        type="button"
        onClick={() => onOpenCaseStudy(project.slug)}
        onMouseEnter={() => setCursor('VIEW CASE STUDY', 'accent')}
        onMouseLeave={resetCursor}
        aria-label={`Open full case study for ${project.name}`}
        className="surface-dot-grid group flex aspect-[16/10] w-full flex-col justify-between rounded-2xl border border-[var(--border)] bg-[var(--bg-surface)] p-6 text-left transition-all duration-300 hover:border-[var(--border-strong)] hover:shadow-[var(--shadow-elevated)]"
      >
        <span className="font-mono text-xs text-[var(--accent)]">
          {project.index}. {project.year}
        </span>
        <div>
          <p className="font-display text-2xl font-medium text-[var(--text-primary)]">
            {project.name}
          </p>
          <p className="mt-2 font-mono text-xs text-[var(--text-secondary)]">
            {project.proofMetric}
          </p>
        </div>
      </button>
    );
  }

  return (
    <button
      ref={frameRef}
      type="button"
      onClick={() => onOpenCaseStudy(project.slug)}
      onMouseEnter={() => setCursor('VIEW CASE STUDY', 'accent')}
      onMouseLeave={resetCursor}
      aria-label={`Open full case study for ${project.name}`}
      className="surface-dot-grid group relative block w-full overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--bg-surface)] p-2.5 text-left shadow-[var(--shadow-card)] transition-all duration-300 hover:border-[var(--border-strong)] hover:shadow-[var(--shadow-elevated)]"
    >
      <div className="aspect-[16/10] overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--bg-surface-2)]">
        <motion.div
          style={prefersReduced ? undefined : { y: parallaxY }}
          className="h-full w-full will-change-transform"
        >
          <img
            src={project.heroImage}
            alt={project.heroAlt}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className={`h-full w-full object-cover transition-transform duration-500 ease-out ${
              project.cropDesktopChrome
                ? 'scale-[1.19] object-center group-hover:scale-[1.23]'
                : 'scale-[1.06] object-top group-hover:scale-[1.1]'
            }`}
          />
        </motion.div>
      </div>
      <div className="mt-2 flex items-center justify-between gap-4 px-2 py-1.5 text-xs text-[var(--text-secondary)]">
        <span className="truncate font-mono">{project.proofMetric}</span>
        <span className="inline-flex items-center gap-1 font-semibold text-[var(--accent)] whitespace-nowrap shrink-0">
          <span>Case study</span>
          <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </span>
      </div>
    </button>
  );
}

function EditorialIndexList({
  projects,
  onOpenCaseStudy,
}: {
  projects: readonly CaseStudyProject[];
  onOpenCaseStudy: (slug: string) => void;
}) {
  const prefersReduced = useReducedMotion();
  const { setCursor, resetCursor } = useCursor();
  const [hoveredSlug, setHoveredSlug] = useState<string | null>(null);

  const rawX = useMotionValue(-400);
  const rawY = useMotionValue(-400);
  const previewX = useSpring(rawX, { stiffness: 260, damping: 28, mass: 0.45 });
  const previewY = useSpring(rawY, { stiffness: 260, damping: 28, mass: 0.45 });

  const hoveredProject = projects.find((p) => p.slug === hoveredSlug) || null;

  const updatePreviewPosition = (clientX: number, clientY: number) => {
    if (prefersReduced) return;
    const clampedX = Math.min(clientX + 28, window.innerWidth - 352);
    const clampedY = Math.max(88, Math.min(clientY - 120, window.innerHeight - 280));
    rawX.set(clampedX);
    rawY.set(clampedY);
  };

  const handleContainerMove = (event: MouseEvent<HTMLDivElement>) => {
    updatePreviewPosition(event.clientX, event.clientY);
  };

  return (
    <div
      onMouseMove={handleContainerMove}
      onMouseLeave={() => {
        setHoveredSlug(null);
        resetCursor();
      }}
      className="relative mt-10 divide-y divide-[var(--border)] border-y border-[var(--border)]"
    >
      {projects.map((project) => {
        const isHovered = hoveredSlug === project.slug;
        const isDimmed = hoveredSlug !== null && !isHovered;
        return (
          <button
            key={project.slug}
            type="button"
            onClick={() => onOpenCaseStudy(project.slug)}
            onMouseEnter={(event) => {
              updatePreviewPosition(event.clientX, event.clientY);
              setHoveredSlug(project.slug);
              setCursor('OPEN MONOGRAPH', 'accent');
            }}
            onFocus={() => setHoveredSlug(project.slug)}
            onBlur={() => setHoveredSlug(null)}
            className={`group grid w-full grid-cols-1 items-baseline gap-3 py-7 text-left transition-all duration-300 md:grid-cols-12 md:items-center md:gap-6 ${
              isDimmed ? 'opacity-45' : 'opacity-100'
            }`}
          >
            <span className="font-mono text-xs text-[var(--accent)] md:col-span-1">
              {project.index}.
            </span>

            <div className="md:col-span-5">
              <h3 className="font-display text-2xl font-medium tracking-tight text-[var(--text-primary)] transition-transform duration-300 group-hover:translate-x-2 group-hover:text-[var(--accent)] sm:text-3xl">
                {project.name}
              </h3>
              <p className="mt-1 text-sm text-[var(--text-muted)]">
                {project.subtitle}
              </p>
            </div>

            <p className="font-mono text-xs text-[var(--text-secondary)] md:col-span-4">
              {project.stack.slice(0, 4).join(' · ')}
            </p>

            <div className="flex items-center justify-between gap-4 md:col-span-2 md:justify-end">
              <span className="font-mono text-xs text-[var(--text-muted)]">
                {project.year}
              </span>
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border)] text-[var(--text-secondary)] transition-all duration-300 group-hover:border-[var(--accent)] group-hover:bg-[var(--accent)] group-hover:text-[var(--accent-contrast)]">
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </div>
          </button>
        );
      })}

      {/* Spring-tracked floating preview card on desktop hover */}
      <AnimatePresence>
        {!prefersReduced && hoveredProject && (
          <motion.div
            key="index-floating-preview"
            aria-hidden="true"
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.92 }}
            transition={{ duration: 0.18, ease: EASE_EXPO }}
            style={{ x: previewX, y: previewY }}
            className="pointer-events-none fixed top-0 left-0 z-40 hidden w-[320px] overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-surface)]/95 p-2.5 shadow-[var(--shadow-elevated)] backdrop-blur-md lg:block"
          >
            <div className="aspect-[16/10] overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--bg-surface-2)]">
              {hoveredProject.heroImage ? (
                <img
                  src={hoveredProject.heroImage}
                  alt=""
                  referrerPolicy="no-referrer"
                  className={`h-full w-full object-cover ${
                    hoveredProject.cropDesktopChrome
                      ? 'scale-[1.16] object-center'
                      : 'object-top'
                  }`}
                />
              ) : (
                <div className="flex h-full w-full flex-col justify-between p-4">
                  <span className="font-mono text-[10px] tracking-wider text-[var(--accent)] uppercase">
                    Atomic Transaction Architecture
                  </span>
                  <p className="font-display text-lg text-[var(--text-primary)]">
                    {hoveredProject.name}
                  </p>
                  <p className="font-mono text-[11px] text-[var(--text-secondary)]">
                    {hoveredProject.proofMetric}
                  </p>
                </div>
              )}
            </div>
            <div className="mt-2 flex items-center justify-between gap-2 px-1">
              <span className="truncate font-mono text-[11px] text-[var(--text-secondary)]">
                {hoveredProject.proofMetric}
              </span>
              <span className="font-mono text-[10px] font-semibold text-[var(--accent)]">
                {hoveredProject.year}
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function WorkSection({ onOpenCaseStudy, onRequestDemo }: WorkSectionProps) {
  const prefersReduced = useReducedMotion();
  const { setCursor, resetCursor } = useCursor();
  const [activeFilter, setActiveFilter] = useState<ProjectCategory>('all');
  const [viewMode, setViewMode] = useState<WorkViewMode>('showcase');
  const [expandedNoteId, setExpandedNoteId] = useState<string | null>(null);

  const visibleProjects = filterProjects(FLAGSHIP_PROJECTS, activeFilter);

  return (
    <section id="work" className="border-b border-[var(--border)] py-20 sm:py-28">
      <div className="mx-auto max-w-[1200px] px-6">
        {/* Section header + discipline filters + Showcase/Index switcher */}
        <ScrollReveal>
          <div className="flex flex-col gap-6 border-b border-[var(--border)] pb-8 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="font-mono text-xs text-[var(--accent)]">
                01. Selected Engineering Work
              </p>
              <h2 className="font-display text-balance mt-3 text-3xl font-medium tracking-tight text-[var(--text-primary)] sm:text-4xl">
                Shipped systems, written as{' '}
                <span className="italic font-normal text-[var(--accent)]">honest</span>{' '}
                case studies.
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[var(--text-secondary)]">
                Every project leads with what was hard, the architecture decisions made under real constraints, and links you can verify directly.
              </p>
            </div>

            <div className="flex flex-col items-start gap-2.5 md:items-end">
              <div className="flex flex-wrap items-center gap-2">
                {/* Discipline Filter Tabs */}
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
                        className={`relative rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                          isActive
                            ? 'text-[var(--accent-contrast)]'
                            : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                        }`}
                      >
                        {isActive && (
                          <motion.span
                            layoutId="work-filter-pill"
                            transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                            className="absolute inset-0 rounded-md bg-[var(--accent)]"
                          />
                        )}
                        <span className="relative z-10">{option.label}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Showcase vs Editorial Index Switcher */}
                <div
                  role="group"
                  aria-label="Work presentation layout"
                  className="flex items-center gap-1 rounded-lg border border-[var(--border)] bg-[var(--bg-surface)] p-1"
                >
                  <button
                    type="button"
                    aria-pressed={viewMode === 'showcase'}
                    onClick={() => setViewMode('showcase')}
                    className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                      viewMode === 'showcase'
                        ? 'bg-[var(--bg-surface-2)] text-[var(--text-primary)]'
                        : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    <LayoutGrid className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Showcase</span>
                  </button>
                  <button
                    type="button"
                    aria-pressed={viewMode === 'index'}
                    onClick={() => setViewMode('index')}
                    className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                      viewMode === 'index'
                        ? 'bg-[var(--bg-surface-2)] text-[var(--text-primary)]'
                        : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    <List className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Index</span>
                  </button>
                </div>
              </div>

              <p className="font-mono text-xs text-[var(--text-muted)]" aria-live="polite">
                Showing {visibleProjects.length} of {FLAGSHIP_PROJECTS.length} flagship case studies
              </p>
            </div>
          </div>
        </ScrollReveal>

        {/* Flagship Case Studies: Showcase Mode vs Editorial Index Mode */}
        <AnimatePresence mode="wait">
          {viewMode === 'index' ? (
            <motion.div
              key="work-index-view"
              initial={prefersReduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReduced ? undefined : { opacity: 0, y: -8 }}
              transition={{ duration: 0.26, ease: EASE_EXPO }}
            >
              <EditorialIndexList
                projects={visibleProjects}
                onOpenCaseStudy={onOpenCaseStudy}
              />
            </motion.div>
          ) : (
            <motion.div
              key="work-showcase-view"
              initial={prefersReduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReduced ? undefined : { opacity: 0, y: -8 }}
              transition={{ duration: 0.26, ease: EASE_EXPO }}
              className="mt-12 space-y-20 sm:space-y-24"
            >
              {visibleProjects.map((project, idx) => {
                const reversed = idx % 2 === 1;
                return (
                  <motion.article
                    key={project.slug}
                    initial={prefersReduced ? false : { opacity: 0, y: 26 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.12 }}
                    transition={{ duration: 0.5, ease: EASE_EXPO }}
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

                      <h3 className="font-display mt-3 text-2xl font-medium tracking-tight text-[var(--text-primary)] sm:text-[1.95rem]">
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
                        <MagneticButton cursorLabel="READ MONOGRAPH" cursorVariant="accent">
                          <button
                            type="button"
                            onClick={() => onOpenCaseStudy(project.slug)}
                            className="inline-flex h-10 items-center gap-1.5 rounded-md bg-[var(--accent)] px-4 text-sm font-semibold text-[var(--accent-contrast)] whitespace-nowrap shrink-0 transition-colors hover:bg-[var(--accent-hover)]"
                          >
                            <span>Read case study</span>
                            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                          </button>
                        </MagneticButton>

                        {project.liveUrl ? (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onMouseEnter={() => setCursor('LIVE APP', 'default')}
                            onMouseLeave={resetCursor}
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
                          onMouseEnter={() => setCursor('GITHUB', 'default')}
                          onMouseLeave={resetCursor}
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
            </motion.div>
          )}
        </AnimatePresence>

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

                  <AnimatePresence initial={false}>
                    {isExpanded && (
                      <motion.div
                        key="note-body"
                        initial={prefersReduced ? false : { opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={prefersReduced ? undefined : { opacity: 0, height: 0 }}
                        transition={{ duration: 0.25, ease: EASE_EXPO }}
                        className="overflow-hidden"
                      >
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
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border)] pt-4">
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

                    {build.repoUrl && (
                      <a
                        href={build.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`View ${build.name} repository on GitHub`}
                        onMouseEnter={() => setCursor('GITHUB', 'default')}
                        onMouseLeave={resetCursor}
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--text-secondary)] whitespace-nowrap shrink-0 transition-colors hover:text-[var(--accent)]"
                      >
                        <Github className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>GitHub</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}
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
