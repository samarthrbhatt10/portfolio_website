import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { PROFILE } from '../data/portfolioData';
import { shouldShowIntroCurtain } from '../utils/motionMath';
import { EASE_EXPO } from './ScrollReveal';

const INTRO_SESSION_KEY = 'samarth-portfolio-intro-seen';

function getInitialVisibility(): boolean {
  if (typeof window === 'undefined') return false;
  let sessionSeen = false;
  try {
    sessionSeen = sessionStorage.getItem(INTRO_SESSION_KEY) === '1';
  } catch {
    sessionSeen = false;
  }

  const reducedMotion =
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  return shouldShowIntroCurtain({
    pathname: window.location.pathname,
    search: window.location.search,
    reducedMotion,
    sessionSeen,
  });
}

export function IntroCurtain() {
  const prefersReduced = useReducedMotion();
  const [visible, setVisible] = useState<boolean>(getInitialVisibility);
  const [progress, setProgress] = useState(0);

  const dismiss = () => {
    setVisible(false);
    try {
      sessionStorage.setItem(INTRO_SESSION_KEY, '1');
    } catch {
      // Ignore storage access restrictions
    }
  };

  useEffect(() => {
    if (!visible) return;
    if (prefersReduced) {
      dismiss();
      return;
    }

    const totalMs = 950;
    const start = performance.now();
    let rafId = 0;
    let closeTimer: number | undefined;

    const tick = (now: number) => {
      const elapsed = now - start;
      const t = Math.min(elapsed / totalMs, 1);
      // Smooth easeOutExpo progression so counter accelerates then lands crisply on 100
      const eased = t === 1 ? 1 : 1 - Math.pow(2, -9 * t);
      setProgress(Math.round(eased * 100));

      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        closeTimer = window.setTimeout(dismiss, 180);
      }
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      if (closeTimer !== undefined) {
        window.clearTimeout(closeTimer);
      }
    };
  }, [visible, prefersReduced]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="presentation"
          initial={{ y: 0 }}
          exit={{
            y: '-100%',
            transition: { duration: 0.62, ease: EASE_EXPO },
          }}
          className="no-print fixed inset-0 z-[80] flex flex-col justify-between bg-[var(--bg-base)] px-6 py-8 sm:px-10 sm:py-10"
        >
          {/* Top hairline bar with immediate skip affordance */}
          <div className="mx-auto flex w-full max-w-[1200px] items-center justify-between border-b border-[var(--border)] pb-4">
            <span className="font-mono text-xs tracking-wider text-[var(--text-muted)] uppercase">
              Portfolio · 2026
            </span>
            <button
              type="button"
              onClick={dismiss}
              aria-label="Skip intro animation"
              className="font-mono text-xs font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--accent)]"
            >
              Skip →
            </button>
          </div>

          {/* Center monumental typographic lockup */}
          <div className="mx-auto flex w-full max-w-[1200px] flex-col gap-3">
            <div className="overflow-hidden">
              <motion.p
                initial={{ y: '100%' }}
                animate={{ y: 0 }}
                transition={{ duration: 0.45, ease: EASE_EXPO }}
                className="font-mono text-xs text-[var(--accent)]"
              >
                {PROFILE.roleTitle} · {PROFILE.location}
              </motion.p>
            </div>
            <div className="overflow-hidden">
              <motion.h2
                initial={{ y: '100%' }}
                animate={{ y: 0 }}
                transition={{ duration: 0.55, delay: 0.06, ease: EASE_EXPO }}
                className="font-display text-[clamp(2.5rem,7vw,5.75rem)] font-medium leading-[0.98] tracking-tight text-[var(--text-primary)]"
              >
                {PROFILE.name.split(' ')[0]}{' '}
                <span className="italic font-normal text-[var(--accent)]">
                  {PROFILE.name.split(' ')[1]}
                </span>
              </motion.h2>
            </div>
          </div>

          {/* Bottom tabular progress sweep */}
          <div className="mx-auto w-full max-w-[1200px]">
            <div className="flex items-end justify-between pb-3">
              <span className="text-xs text-[var(--text-muted)]">
                AI Systems · Full-Stack Engineering · Dream Design
              </span>
              <span className="font-mono text-3xl font-medium tracking-tight text-[var(--text-primary)] sm:text-4xl">
                {String(progress).padStart(2, '0')}
                <span className="text-sm text-[var(--accent)]">%</span>
              </span>
            </div>
            <div className="h-[2px] w-full overflow-hidden bg-[var(--border)]">
              <div
                className="h-full bg-[var(--accent)] transition-[width] duration-75 ease-out"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
