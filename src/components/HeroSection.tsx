import { useRef, useState, type MouseEvent } from 'react';
import { ArrowDownRight, ArrowUpRight, FileText } from 'lucide-react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'motion/react';
import { FLAGSHIP_PROJECTS, PROFILE } from '../data/portfolioData';
import { computeCardTilt } from '../utils/motionMath';
import { useCursor } from './CursorContext';
import { KineticCanvas } from './KineticCanvas';
import { KineticStamp } from './KineticStamp';
import { MagneticButton } from './MagneticButton';
import { EASE_EXPO } from './ScrollReveal';
import { VelocityMarquee } from './VelocityMarquee';

interface HeroSectionProps {
  theme: 'dark' | 'light';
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
  theme,
  onOpenCaseStudy,
  onOpenResume,
  onJumpToSection,
}: HeroSectionProps) {
  const prefersReduced = useReducedMotion();
  const { setCursor, resetCursor } = useCursor();
  const [activeIndex, setActiveIndex] = useState(0);
  const [glare, setGlare] = useState({ x: 50, y: 50, active: false });

  const cardRef = useRef<HTMLDivElement>(null);
  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const rotateX = useSpring(rawRotateX, { stiffness: 240, damping: 24 });
  const rotateY = useSpring(rawRotateY, { stiffness: 240, damping: 24 });

  const activeSpotlight = SPOTLIGHT_PROJECTS[activeIndex] || SPOTLIGHT_PROJECTS[0];

  const handleCardMove = (event: MouseEvent<HTMLDivElement>) => {
    if (prefersReduced || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const tilt = computeCardTilt(event.clientX, event.clientY, rect, 6.5);
    rawRotateX.set(tilt.rotateX);
    rawRotateY.set(tilt.rotateY);
    setGlare({ x: tilt.glareX, y: tilt.glareY, active: true });
  };

  const handleCardLeave = () => {
    rawRotateX.set(0);
    rawRotateY.set(0);
    setGlare((prev) => ({ ...prev, active: false }));
    resetCursor();
  };

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-[var(--border)]"
    >
      {/* Interactive 2D Kinetic Canvas adapting live to Dark & Light themes */}
      <KineticCanvas theme={theme} />

      {/* Subtle top-left editorial readability wash so headline contrast stays razor-sharp */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(900px circle at 22% 35%, var(--bg-base), transparent 72%)',
          opacity: 0.72,
        }}
      />

      <div className="relative mx-auto max-w-[1200px] px-6 pt-14 pb-16 sm:pt-20 sm:pb-20 lg:pt-24">
        {/* 2-Column Editorial Split */}
        <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left column: Monumental Masked Display Typography */}
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <motion.p
                initial={prefersReduced ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: EASE_EXPO }}
                className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-sm font-medium text-[var(--text-secondary)]"
              >
                <span>{PROFILE.roleTitle}</span>
                <span aria-hidden="true" className="hidden text-[var(--text-muted)] sm:inline">
                  ·
                </span>
                <span className="whitespace-nowrap text-[var(--text-muted)] sm:text-[var(--text-secondary)]">
                  {PROFILE.location}
                </span>
              </motion.p>

              {/* Monumental Patrick Tischendorf–inspired masked line reveal */}
              <h1 className="font-display mt-5 text-[clamp(2.45rem,4.9vw,4.25rem)] font-medium leading-[1.04] tracking-tight text-[var(--text-primary)]">
                <span className="block overflow-hidden pb-1">
                  <motion.span
                    className="block"
                    initial={prefersReduced ? false : { y: '108%' }}
                    animate={{ y: 0 }}
                    transition={{ duration: 0.65, delay: 0.04, ease: EASE_EXPO }}
                  >
                    I engineer AI systems
                  </motion.span>
                </span>
                <span className="block overflow-hidden pb-1">
                  <motion.span
                    className="block"
                    initial={prefersReduced ? false : { y: '108%' }}
                    animate={{ y: 0 }}
                    transition={{ duration: 0.65, delay: 0.12, ease: EASE_EXPO }}
                  >
                    <span className="italic font-normal text-[var(--accent)]">&amp;</span>{' '}
                    full-stack software
                  </motion.span>
                </span>
                <span className="block overflow-hidden pb-1">
                  <motion.span
                    className="block"
                    initial={prefersReduced ? false : { y: '108%' }}
                    animate={{ y: 0 }}
                    transition={{ duration: 0.65, delay: 0.2, ease: EASE_EXPO }}
                  >
                    for real-world complexity.
                  </motion.span>
                </span>
              </h1>

              <motion.p
                initial={prefersReduced ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.28, ease: EASE_EXPO }}
                className="mt-6 max-w-[58ch] text-base leading-[1.7] text-[var(--text-secondary)] sm:text-[1.0625rem]"
              >
                {PROFILE.heroSubline}
              </motion.p>

              <motion.p
                initial={prefersReduced ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.34, ease: EASE_EXPO }}
                className="mt-4 max-w-[58ch] text-sm leading-[1.65] text-[var(--text-muted)]"
              >
                {PROFILE.heroProof}
              </motion.p>
            </div>

            {/* Action bar + Montgomery-inspired kinetic stamp */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4, ease: EASE_EXPO }}
              className="mt-9 flex flex-wrap items-center justify-between gap-6"
            >
              <div className="flex flex-wrap items-center gap-3">
                <MagneticButton cursorLabel="EXPLORE WORK" cursorVariant="accent">
                  <button
                    type="button"
                    onClick={() => onJumpToSection('work')}
                    className="inline-flex h-11 items-center gap-2 rounded-md bg-[var(--accent)] px-5 text-sm font-semibold text-[var(--accent-contrast)] whitespace-nowrap shrink-0 transition-colors hover:bg-[var(--accent-hover)]"
                  >
                    <span>View selected work</span>
                    <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </MagneticButton>

                <MagneticButton cursorLabel="1-PAGE CV" cursorVariant="default">
                  <button
                    type="button"
                    onClick={onOpenResume}
                    className="inline-flex h-11 items-center gap-2 rounded-md border border-[var(--border-strong)] bg-[var(--bg-surface)] px-5 text-sm font-medium text-[var(--text-primary)] whitespace-nowrap shrink-0 transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                  >
                    <FileText className="h-4 w-4" aria-hidden="true" />
                    <span>Resume</span>
                  </button>
                </MagneticButton>

                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    onJumpToSection('contact');
                  }}
                  onMouseEnter={() => setCursor('SAY HELLO', 'default')}
                  onMouseLeave={resetCursor}
                  className="inline-flex h-11 items-center px-3 text-sm font-medium text-[var(--text-secondary)] whitespace-nowrap shrink-0 underline decoration-[var(--border-strong)] underline-offset-4 transition-colors hover:text-[var(--text-primary)] hover:decoration-[var(--accent)]"
                >
                  Get in touch
                </a>
              </div>

              <div className="hidden sm:block">
                <KineticStamp onClick={() => onJumpToSection('contact')} />
              </div>
            </motion.div>
          </div>

          {/* Right column: Interactive 3D Perspective Tilt Spotlight Stage */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.16, ease: EASE_EXPO }}
            style={{ perspective: 1100 }}
            className="flex lg:col-span-5"
          >
            <motion.div
              ref={cardRef}
              onMouseMove={handleCardMove}
              onMouseLeave={handleCardLeave}
              style={
                prefersReduced
                  ? undefined
                  : {
                      rotateX,
                      rotateY,
                      transformStyle: 'preserve-3d',
                    }
              }
              className="motif-glass relative flex w-full flex-col justify-between overflow-hidden rounded-[22px] p-5 shadow-[var(--shadow-elevated)]"
            >
              {/* Soft cursor-tracked specular sheen inside glass card */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 transition-opacity duration-300"
                style={{
                  opacity: glare.active && !prefersReduced ? 1 : 0,
                  background: `radial-gradient(340px circle at ${glare.x}% ${glare.y}%, var(--hero-glow), transparent 68%)`,
                }}
              />

              {/* Interactive spotlight switcher */}
              <div className="relative z-10 flex items-center justify-between gap-3">
                <span className="font-mono text-xs text-[var(--text-muted)]">
                  Shipped Spotlight
                </span>
                <div
                  role="tablist"
                  aria-label="Featured deployed builds"
                  className="flex items-center gap-1 rounded-md border border-[var(--border)] bg-[var(--bg-base)]/85 p-1"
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
                        className={`relative rounded px-2.5 py-1 font-mono text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                          isSelected
                            ? 'text-[var(--accent-contrast)]'
                            : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                        }`}
                      >
                        {isSelected && (
                          <motion.span
                            layoutId="spotlight-active-pill"
                            transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                            className="absolute inset-0 rounded bg-[var(--accent)]"
                          />
                        )}
                        <span className="relative z-10">{project.index}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Crossfading screenshot viewport */}
              <button
                type="button"
                onClick={() => onOpenCaseStudy(activeSpotlight.slug)}
                onMouseEnter={() => setCursor('VIEW CASE STUDY', 'accent')}
                onMouseLeave={resetCursor}
                aria-label={`Open full case study for ${activeSpotlight.name}`}
                className="group relative z-10 mt-4 block aspect-[16/10] w-full overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--bg-surface)] text-left"
              >
                <AnimatePresence mode="wait">
                  {activeSpotlight.heroImage && (
                    <motion.img
                      key={activeSpotlight.slug}
                      src={activeSpotlight.heroImage}
                      alt={activeSpotlight.heroAlt}
                      referrerPolicy="no-referrer"
                      initial={prefersReduced ? false : { opacity: 0, scale: 1.04 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={prefersReduced ? undefined : { opacity: 0, scale: 0.98 }}
                      transition={{ duration: 0.28, ease: EASE_EXPO }}
                      className={`h-full w-full object-cover transition-transform duration-500 ${
                        activeSpotlight.cropDesktopChrome
                          ? 'scale-[1.15] object-center group-hover:scale-[1.19]'
                          : 'object-top group-hover:scale-[1.03]'
                      }`}
                    />
                  )}
                </AnimatePresence>
              </button>

              {/* Crossfading spotlight metadata + quick actions */}
              <div className="relative z-10 mt-4">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeSpotlight.slug}
                    initial={prefersReduced ? false : { opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReduced ? undefined : { opacity: 0, y: -6 }}
                    transition={{ duration: 0.22, ease: EASE_EXPO }}
                  >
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
                  </motion.div>
                </AnimatePresence>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border)] pt-3.5">
                  <button
                    type="button"
                    onClick={() => onOpenCaseStudy(activeSpotlight.slug)}
                    onMouseEnter={() => setCursor('READ STORY', 'accent')}
                    onMouseLeave={resetCursor}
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
                      onMouseEnter={() => setCursor('LIVE APP', 'default')}
                      onMouseLeave={resetCursor}
                      className="inline-flex items-center gap-1 text-xs font-medium text-[var(--text-secondary)] whitespace-nowrap shrink-0 transition-colors hover:text-[var(--text-primary)]"
                    >
                      <span>Live app</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Full-width Proof Strip below the Hero split */}
        <div className="mt-14 grid grid-cols-1 gap-6 border-t border-[var(--border)] pt-8 sm:grid-cols-2 lg:grid-cols-4">
          {PROOF_ITEMS.map((item, idx) => (
            <motion.div
              key={item.value}
              initial={prefersReduced ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.28 + idx * 0.06, ease: EASE_EXPO }}
            >
              <p className="font-mono text-sm font-medium text-[var(--text-primary)]">
                {item.value}
              </p>
              <p className="mt-1 text-sm leading-relaxed text-[var(--text-secondary)]">
                {item.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Scroll-Velocity Kinetic Marquee */}
      <VelocityMarquee phrases={MARQUEE_PHRASES} />
    </section>
  );
}
