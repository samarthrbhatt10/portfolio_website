import { useEffect, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'motion/react';
import { useCursor } from './CursorContext';

export function MagneticCursor() {
  const prefersReduced = useReducedMotion();
  const { label, variant } = useCursor();
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [pressed, setPressed] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const ringX = useSpring(mouseX, { stiffness: 320, damping: 28, mass: 0.4 });
  const ringY = useSpring(mouseY, { stiffness: 320, damping: 28, mass: 0.4 });

  useEffect(() => {
    if (prefersReduced || typeof window === 'undefined') {
      setEnabled(false);
      return;
    }

    const media = window.matchMedia('(pointer: fine)');
    const update = () => setEnabled(media.matches);
    update();
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, [prefersReduced]);

  useEffect(() => {
    if (!enabled) return;

    const handleMove = (event: PointerEvent) => {
      mouseX.set(event.clientX);
      mouseY.set(event.clientY);
      if (!visible) setVisible(true);
    };

    const handleLeave = () => setVisible(false);
    const handleEnter = () => setVisible(true);
    const handleDown = () => setPressed(true);
    const handleUp = () => setPressed(false);

    window.addEventListener('pointermove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);
    document.addEventListener('mouseenter', handleEnter);
    window.addEventListener('pointerdown', handleDown, { passive: true });
    window.addEventListener('pointerup', handleUp, { passive: true });

    return () => {
      window.removeEventListener('pointermove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
      document.removeEventListener('mouseenter', handleEnter);
      window.removeEventListener('pointerdown', handleDown);
      window.removeEventListener('pointerup', handleUp);
    };
  }, [enabled, mouseX, mouseY, visible]);

  if (!enabled || !visible) return null;

  const hasLabel = Boolean(label);

  return (
    <motion.div
      aria-hidden="true"
      className="no-print pointer-events-none fixed top-0 left-0 z-[70] hidden md:block"
      style={{
        x: ringX,
        y: ringY,
      }}
    >
      <motion.div
        animate={{
          scale: pressed ? 0.88 : 1,
          x: hasLabel ? 14 : -14,
          y: hasLabel ? 14 : -14,
        }}
        transition={{ type: 'spring', stiffness: 420, damping: 28 }}
        className="flex items-center justify-center"
      >
        <AnimatePresence mode="wait">
          {hasLabel ? (
            <motion.div
              key={label}
              initial={{ opacity: 0, scale: 0.82 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.85 }}
              transition={{ duration: 0.16 }}
              className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 font-mono text-[10px] font-semibold tracking-[0.08em] uppercase shadow-[var(--shadow-elevated)] backdrop-blur-md ${
                variant === 'accent'
                  ? 'bg-[var(--accent)] text-[var(--accent-contrast)]'
                  : 'border border-[var(--border-strong)] bg-[var(--bg-surface)]/95 text-[var(--text-primary)]'
              }`}
            >
              <span className="h-1.5 w-1.5 rounded-full bg-current" />
              <span className="whitespace-nowrap">{label}</span>
            </motion.div>
          ) : (
            <motion.div
              key="reticle"
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 0.85, scale: variant === 'ring' ? 1.35 : 1 }}
              exit={{ opacity: 0, scale: 0.6 }}
              transition={{ duration: 0.15 }}
              className="flex h-7 w-7 items-center justify-center rounded-full border border-[var(--accent)]/60 bg-[var(--accent)]/5"
            >
              <span className="h-1 w-1 rounded-full bg-[var(--accent)]" />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </motion.div>
  );
}
