import type { ReactNode } from 'react';
import { motion, useReducedMotion, useScroll, useSpring } from 'motion/react';

export const EASE_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

interface ScrollRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}

export function ScrollReveal({
  children,
  className = '',
  delay = 0,
  y = 20,
}: ScrollRevealProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.45, delay, ease: EASE_EXPO }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function ScrollProgressLine() {
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  if (prefersReduced) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX, transformOrigin: '0% 50%' }}
      className="pointer-events-none absolute right-0 bottom-0 left-0 h-[2px] bg-[var(--accent)]"
    />
  );
}

export function ContourMotif({ className = '' }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 640 240"
      fill="none"
      className={className}
      preserveAspectRatio="none"
    >
      <path
        d="M0 190 C 130 140, 210 220, 340 155 C 455 95, 535 160, 640 85"
        stroke="currentColor"
        strokeWidth="1"
        strokeOpacity="0.22"
      />
      <path
        d="M0 150 C 145 95, 235 178, 365 110 C 480 50, 560 112, 640 42"
        stroke="currentColor"
        strokeWidth="1"
        strokeOpacity="0.14"
      />
      <path
        d="M0 225 C 160 185, 260 232, 395 182 C 510 138, 575 188, 640 132"
        stroke="currentColor"
        strokeWidth="1"
        strokeOpacity="0.09"
      />
    </svg>
  );
}
