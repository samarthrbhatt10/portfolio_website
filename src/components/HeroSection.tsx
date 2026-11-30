import { useState, type MouseEvent } from 'react';
import { ArrowDownRight, ArrowUpRight, FileText } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { FLAGSHIP_PROJECTS, PROFILE } from '../data/portfolioData';
import { ContourMotif, EASE_EXPO } from './ScrollReveal';

interface HeroSectionProps {
  onOpenCaseStudy: (slug: string) => void;
  onOpenResume: () => void;
  onJumpToSection: (sectionId: string) => void;
}

const SPOTLIGHT_PROJECTS = FLAGSHIP_PROJECTS.filter((p) => p.heroImage !== null);

const PROOF_ITEMS = [
  {
    value: '3 Live Apps',
    label: 'Deployed on Vercel with real Gemini & telemetry stacks',
  },
  {
    value: '4+ Hackathons',
    label: 'PromptWars Virtual, Gen AI Academy APAC, Kaggle & IIT-Gn',
  },
  {
    value: 'Google Cloud ADK',
    label: 'Verified Skill Badge, GEAR & n8n automation credentials',
  },
  {
    value: 'Dream Design',
    label: 'Founder of an independent branding & packaging studio',
  },
] as const;

const MARQUEE_PHRASES = [
  'Gemini 2.5 Function-Calling Agents',
  'Next.js 14 & React 19 Architecture',
  'Fruin LOS Crowd Modeling',
  'Atomic Firestore Transactions',
  'Supply Chain Risk Simulation',
  'Editorial Design Systems',
];

export function HeroSection({
  onOpenCaseStudy,
  onOpenResume,
  onJumpToSection,
}: HeroSectionProps) {
  const prefersReduced = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [cursorGlow, setCursorGlow] = useState({ x: 68, y: 32 });

  const activeSpotlight = SPOTLIGHT_PROJECTS[activeIndex] || SPOTLIGHT_PROJECTS[0];

  const handleMouseMove = (event: MouseEvent<HTMLElement>) => {
    if (prefersReduced) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;
    setCursorGlow({ x, y });
  };

  return (
    <section
      id="top"
      onMouseMove={handleMouseMove}
      className="relative overflow-hidden border-b border-[var(--border)]"
    >
      {/* Subtle cursor-aware radial glow restricted strictly to hero */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          background: `radial-gradient(640px circle at ${cursorGlow.x}% ${cursorGlow.y}%, var(--hero-glow), transparent 68%)`,
        }}
      />

      {/* Signature architectural contour motif */}
      <ContourMotif className="pointer-events-none absolute right-0 bottom-16 h-64 w-full text-[var(--accent)] opacity-70 lg:w-3/4" />

      <div className="relative mx-auto max-w-[1200px] px-6 pt-14 pb-16 sm:pt-20 sm:pb-20 lg:pt-24">
        {/* 2-Column Editorial Split with balanced height */}
        <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left column: Typographic hierarchy */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: EASE_EXPO }}
            className="flex flex-col justify-between lg:col-span-7"
          >
            <div>
              <p className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-sm font-medium text-[var(--text-secondary)]">
                <span>{PROFILE.roleTitle}</span>
                <span aria-hidden="true" className="text-[var(--text-muted)]">
                  ·
                </span>
                <span className="whitespace-nowrap">{PROFILE.location}</span>
              </p>

              <h1 className="font-display text-balance mt-5 text-[clamp(2.35rem,4.5vw,3.85rem)] font-medium leading-[1.08] tracking-tight text-[var(--text-primary)]">
                {PROFILE.heroHeadline}
              </h1>

              <p className="mt-6 max-w-[60ch] text-base leading-[1.7] text-[var(--text-secondary)] sm:text-[1.0625rem]">
                {PROFILE.heroSubline}
              </p>

              <p className="mt-4 max-w-[60ch] text-sm leading-[1.65] text-[var(--text-muted)]">
                {PROFILE.heroProof}
              </p>
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onJumpToSection('work')}
                className="inline-flex h-11 items-center gap-2 rounded-md bg-[var(--accent)] px-5 text-sm font-semibold text-[var(--accent-contrast)] whitespace-nowrap shrink-0 transition-colors hover:bg-[var(--accent-hover)]"
              >
                <span>View selected work</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex h-11 items-center gap-2 rounded-md border border-[var(--border-strong)] bg-[var(--bg-surface)] px-5 text-sm font-medium text-[var(--text-primary)] whitespace-nowrap shrink-0 transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                <FileText className="h-4 w-4" aria-hidden="true" />
                <span>Resume</span>
              </button>

              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  onJumpToSection('contact');
                }}
                className="inline-flex h-11 items-center px-3 text-sm font-medium text-[var(--text-secondary)] whitespace-nowrap shrink-0 underline decoration-[var(--border-strong)] underline-offset-4 transition-colors hover:text-[var(--text-primary)] hover:decoration-[var(--accent)]"
              >
                Get in touch
              </a>
            </div>
          </motion.div>

          {/* Right column: Single restrained Luminous Glass spotlight card */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08, ease: EASE_EXPO }}
            className="flex lg:col-span-5"
          >
            <div className="motif-glass flex w-full flex-col justify-between rounded-[20px] p-5 shadow-[var(--shadow-card)]">
              {/* Interactive spotlight switcher */}
              <div className="flex items-center justify-between gap-3">
                <span className="font-mono text-xs text-[var(--text-muted)]">
                  Shipped Spotlight
                </span>
                <div
                  role="tablist"
                  aria-label="Featured deployed builds"
                  className="flex items-center gap-1 rounded-md border border-[var(--border)] bg-[var(--bg-base)]/80 p-1"
                >
                  {SPOTLIGHT_PROJECTS.map((project, idx) => {
                    const isSelected = idx === activeIndex;
                    return (
                      <button
                        key={project.slug}
                        role="tab"
                        type="button"
                        aria-selected={isSelected}
                        onClick={() => setActiveIndex(idx)}
                        className={`rounded px-2.5 py-1 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                          isSelected
                            ? 'bg-[var(--accent)] text-[var(--accent-contrast)]'
                            : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                        }`}
                      >
                        {project.index}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Screenshot viewport */}
              <div className="mt-4 aspect-[16/10] overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--bg-surface)]">
                {activeSpotlight.heroImage && (
                  <img
                    src={activeSpotlight.heroImage}
                    alt={activeSpotlight.heroAlt}
                    referrerPolicy="no-referrer"
                    className={`h-full w-full object-cover transition-transform duration-300 ${
                      activeSpotlight.cropDesktopChrome
                        ? 'scale-[1.15] object-center hover:scale-[1.18]'
                        : 'object-top hover:scale-[1.02]'
                    }`}
                  />
                )}
              </div>

              {/* Spotlight meta + quick actions */}
              <div className="mt-4">
                <div className="flex items-baseline justify-between gap-2">
                  <h2 className="font-display text-xl font-medium text-[var(--text-primary)]">
                    {activeSpotlight.name}
                  </h2>
                  <span className="font-mono text-xs text-[var(--text-muted)]">
                    {activeSpotlight.year}
                  </span>
                </div>
                <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {activeSpotlight.outcomeHeadline}
                </p>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border)] pt-3.5">
                  <button
                    type="button"
                    onClick={() => onOpenCaseStudy(activeSpotlight.slug)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--accent)] whitespace-nowrap shrink-0 transition-colors hover:text-[var(--accent-hover)]"
                  >
                    <span>Read case study</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </button>

                  {activeSpotlight.liveUrl && (
                    <a
                      href={activeSpotlight.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-medium text-[var(--text-secondary)] whitespace-nowrap shrink-0 transition-colors hover:text-[var(--text-primary)]"
                    >
                      <span>Live app</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Full-width Proof Strip below the Hero split */}
        <div className="mt-14 grid grid-cols-1 gap-6 border-t border-[var(--border)] pt-8 sm:grid-cols-2 lg:grid-cols-4">
          {PROOF_ITEMS.map((item) => (
            <div key={item.value}>
              <p className="font-mono text-sm font-medium text-[var(--text-primary)]">
                {item.value}
              </p>
              <p className="mt-1 text-sm leading-relaxed text-[var(--text-secondary)]">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Subtle editorial marquee divider strip */}
      <div
        aria-hidden="true"
        className="overflow-hidden border-t border-[var(--border)] bg-[var(--bg-surface)]/60 py-3"
      >
        <div className="animate-marquee flex items-center gap-8 text-xs font-medium tracking-wide text-[var(--text-muted)]">
          {[...MARQUEE_PHRASES, ...MARQUEE_PHRASES].map((phrase, index) => (
            <span key={`${phrase}-${index}`} className="flex items-center gap-8 whitespace-nowrap">
              <span>{phrase}</span>
              <span className="text-[var(--accent)]">/</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
