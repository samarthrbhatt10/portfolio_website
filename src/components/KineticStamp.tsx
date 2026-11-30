import { ArrowDownRight } from 'lucide-react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { useCursorHandlers } from './CursorContext';

interface KineticStampProps {
  onClick: () => void;
}

export function KineticStamp({ onClick }: KineticStampProps) {
  const prefersReduced = useReducedMotion();
  const { scrollY } = useScroll();
  const scrollRotate = useTransform(scrollY, [0, 1400], [0, 220]);
  const cursorHandlers = useCursorHandlers('START A CONVERSATION', 'accent');

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="Open for 2026 to 2027 engineering roles and studio collaborations — jump to contact"
      {...cursorHandlers}
      className="group relative inline-flex h-24 w-24 shrink-0 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)]/90 shadow-[var(--shadow-card)] backdrop-blur-md transition-colors hover:border-[var(--accent)]"
    >
      <motion.svg
        viewBox="0 0 120 120"
        aria-hidden="true"
        style={prefersReduced ? undefined : { rotate: scrollRotate }}
        className={`h-full w-full p-1 text-[var(--text-secondary)] transition-colors group-hover:text-[var(--accent)] ${
          prefersReduced ? '' : 'animate-spin-slow'
        }`}
      >
        <defs>
          <path
            id="samarth-kinetic-ring"
            d="M 60, 60 m -42, 0 a 42,42 0 1,1 84,0 a 42,42 0 1,1 -84,0"
          />
        </defs>
        <text
          fill="currentColor"
          fontSize="8.6"
          fontWeight="600"
          letterSpacing="2.35"
          className="font-mono uppercase"
        >
          <textPath href="#samarth-kinetic-ring" startOffset="0%">
            OPEN 2026–27 · AI &amp; FULL-STACK ·
          </textPath>
        </text>
      </motion.svg>

      <span className="absolute flex h-9 w-9 items-center justify-center rounded-full bg-[var(--accent)] text-[var(--accent-contrast)] transition-transform duration-300 group-hover:scale-110">
        <ArrowDownRight className="h-4 w-4 transition-transform duration-300 group-hover:rotate-[-45deg]" />
      </span>
    </button>
  );
}
