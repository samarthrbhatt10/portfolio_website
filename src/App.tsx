import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { CapabilitiesAndTimeline } from './components/CapabilitiesAndTimeline';
import { CaseStudyView } from './components/CaseStudyView';
import { ContactSection } from './components/ContactSection';
import { CursorProvider } from './components/CursorContext';
import { HeroSection } from './components/HeroSection';
import { IntroCurtain } from './components/IntroCurtain';
import { MagneticCursor } from './components/MagneticCursor';
import { ResumeModal } from './components/ResumeModal';
import { EASE_EXPO } from './components/ScrollReveal';
import { TopNav } from './components/TopNav';
import { WorkSection } from './components/WorkSection';
import { FLAGSHIP_PROJECTS } from './data/portfolioData';
import type { InquiryType } from './utils/contactValidation';
import { parseCaseStudySlugFromPath } from './utils/portfolioFilters';

const THEME_STORAGE_KEY = 'samarth-portfolio-theme';

function getInitialTheme(): 'dark' | 'light' {
  if (typeof window === 'undefined') return 'dark';
  try {
    const saved = localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === 'light' || saved === 'dark') return saved;
  } catch {
    // Ignore storage access errors
  }
  return document.documentElement.classList.contains('dark') ? 'dark' : 'light';
}

function getInitialSlug(): string | null {
  if (typeof window === 'undefined') return null;
  const slug = parseCaseStudySlugFromPath(window.location.pathname);
  if (slug && FLAGSHIP_PROJECTS.some((p) => p.slug === slug)) {
    return slug;
  }
  return null;
}

export default function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>(getInitialTheme);
  const [activeSlug, setActiveSlug] = useState<string | null>(getInitialSlug);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [wipeNonce, setWipeNonce] = useState(0);
  const [presetInquiry, setPresetInquiry] = useState<{
    type: InquiryType;
    prefillMessage?: string;
    nonce: number;
  } | null>(null);

  // Keep <html class="dark"> and localStorage strictly synchronized
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage access errors
    }
  }, [theme]);

  // Support browser back/forward navigation for deep-linked /work/:slug routes
  useEffect(() => {
    const handlePopState = () => {
      const slug = parseCaseStudySlugFromPath(window.location.pathname);
      if (slug && FLAGSHIP_PROJECTS.some((p) => p.slug === slug)) {
        setActiveSlug(slug);
      } else {
        setActiveSlug(null);
      }
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  const openCaseStudy = useCallback((slug: string) => {
    setWipeNonce((n) => n + 1);
    setActiveSlug(slug);
    if (window.location.pathname !== `/work/${slug}`) {
      window.history.pushState({ slug }, '', `/work/${slug}`);
    }
  }, []);

  const scrollToSection = useCallback((sectionId?: string) => {
    if (!sectionId) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    requestAnimationFrame(() => {
      const target = document.getElementById(sectionId);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  }, []);

  const navigateHome = useCallback(
    (sectionId?: string) => {
      if (activeSlug !== null) {
        setWipeNonce((n) => n + 1);
        setActiveSlug(null);
        if (window.location.pathname !== '/') {
          window.history.pushState({}, '', '/');
        }
        setTimeout(() => scrollToSection(sectionId), 260);
      } else {
        scrollToSection(sectionId);
      }
    },
    [activeSlug, scrollToSection],
  );

  const jumpToContactWithPreset = useCallback(
    (type: InquiryType, prefillMessage?: string) => {
      setPresetInquiry({ type, prefillMessage, nonce: Date.now() });
      navigateHome('contact');
    },
    [navigateHome],
  );

  const activeProject = activeSlug
    ? FLAGSHIP_PROJECTS.find((p) => p.slug === activeSlug) || null
    : null;

  return (
    <MotionConfig reducedMotion="user">
      <CursorProvider>
        <div className="min-h-screen bg-[var(--bg-base)] text-[var(--text-primary)] print:min-h-0 print:bg-white">
          {/* Once-per-session editorial intro curtain */}
          <IntroCurtain />

          {/* Desktop-only spring reticle cursor with contextual labels */}
          <MagneticCursor />

          {/* Sleek editorial transition curtain wipe on Home <-> Case Study navigation */}
          <AnimatePresence>
            {wipeNonce > 0 && (
              <motion.div
                key={`wipe-${wipeNonce}`}
                aria-hidden="true"
                initial={{ scaleY: 0, transformOrigin: 'bottom' }}
                animate={{
                  scaleY: [0, 1, 0],
                  transformOrigin: ['bottom', 'bottom', 'top'],
                }}
                transition={{
                  duration: 0.52,
                  times: [0, 0.45, 1],
                  ease: EASE_EXPO,
                }}
                className="no-print pointer-events-none fixed inset-0 z-[65] bg-[var(--accent)]/14 backdrop-blur-[2px]"
              />
            )}
          </AnimatePresence>

          <a
            href="#main-content"
            className="no-print sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-[var(--accent)] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[var(--accent-contrast)]"
          >
            Skip to main content
          </a>

          <TopNav
            theme={theme}
            onToggleTheme={toggleTheme}
            onNavigateHome={navigateHome}
            isCaseStudyOpen={Boolean(activeProject)}
          />

          <main id="main-content" className={resumeOpen ? 'no-print' : undefined}>
            <AnimatePresence mode="wait">
              {activeProject ? (
                <CaseStudyView
                  key={`cs-${activeProject.slug}`}
                  project={activeProject}
                  onClose={() => navigateHome('work')}
                  onSelectProject={openCaseStudy}
                  onDiscussProject={(projectName) =>
                    jumpToContactWithPreset(
                      'hiring',
                      `Hi Samarth — I just read the ${projectName} case study and would like to discuss the architecture.`,
                    )
                  }
                />
              ) : (
                <motion.div
                  key="home-view"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.24, ease: EASE_EXPO }}
                >
                  <HeroSection
                    theme={theme}
                    onOpenCaseStudy={openCaseStudy}
                    onOpenResume={() => setResumeOpen(true)}
                    onJumpToSection={scrollToSection}
                  />

                  <WorkSection
                    onOpenCaseStudy={openCaseStudy}
                    onRequestDemo={(projectName) =>
                      jumpToContactWithPreset(
                        'hiring',
                        `Hi Samarth — I would love a quick walkthrough or live demo of ${projectName}.`,
                      )
                    }
                  />

                  <CapabilitiesAndTimeline
                    onStartDesignInquiry={() =>
                      jumpToContactWithPreset(
                        'design',
                        'Hi Samarth — reaching out regarding a branding or packaging project for Dream Design.',
                      )
                    }
                  />

                  <ContactSection
                    presetInquiry={presetInquiry}
                    onOpenResume={() => setResumeOpen(true)}
                  />
                </motion.div>
              )}
            </AnimatePresence>
          </main>

          <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
        </div>
      </CursorProvider>
    </MotionConfig>
  );
}
