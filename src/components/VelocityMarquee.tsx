import { useRef } from 'react';
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from 'motion/react';
import { computeVelocityFactor } from '../utils/motionMath';

interface VelocityMarqueeProps {
  phrases: readonly string[];
}

export function VelocityMarquee({ phrases }: VelocityMarqueeProps) {
  const prefersReduced = useReducedMotion();
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 45,
    stiffness: 320,
  });

  const pausedRef = useRef(false);

  // Wrap smoothly across [-50%, 0%) since track duplicates items 2x
  const x = useTransform(baseX, (val) => {
    const wrapped = (((val % 50) + 50) % 50) - 50;
    return `${wrapped}%`;
  });

  useAnimationFrame((_, delta) => {
    if (prefersReduced || pausedRef.current) return;
    const clampedDelta = Math.min(delta, 50);
    const vel = smoothVelocity.get();
    const factor = computeVelocityFactor(vel, 1, 4.2);
    // Base drift ~2.1% of track width per second
    const moveBy = -factor * 2.1 * (clampedDelta / 1000);
    baseX.set(baseX.get() + moveBy);
  });

  if (prefersReduced) {
    return (
      <div
        aria-hidden="true"
        className="overflow-hidden border-t border-[var(--border)] bg-[var(--bg-surface)]/70 py-3.5"
      >
        <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-center gap-x-6 gap-y-2 px-6 text-xs font-medium tracking-wide text-[var(--text-muted)]">
          {phrases.map((phrase, index) => (
            <span key={phrase} className="flex items-center gap-6 whitespace-nowrap">
              <span>{phrase}</span>
              {index < phrases.length - 1 && (
                <span className="text-[var(--accent)]">/</span>
              )}
            </span>
          ))}
        </div>
      </div>
    );
  }

  const repeated = [...phrases, ...phrases];

  return (
    <div
      aria-hidden="true"
      onMouseEnter={() => {
        pausedRef.current = true;
      }}
      onMouseLeave={() => {
        pausedRef.current = false;
      }}
      className="overflow-hidden border-t border-[var(--border)] bg-[var(--bg-surface)]/70 py-3.5 select-none"
    >
      <motion.div
        style={{ x }}
        className="flex w-max items-center gap-10 will-change-transform"
      >
        {repeated.map((phrase, index) => (
          <span
            key={`${phrase}-${index}`}
            className="flex items-center gap-10 whitespace-nowrap font-mono text-xs tracking-wide text-[var(--text-muted)]"
          >
            <span className="transition-colors hover:text-[var(--text-primary)]">
              {phrase}
            </span>
            <span className="text-[var(--accent)]">✦</span>
          </span>
        ))}
      </motion.div>
    </div>
  );
}
