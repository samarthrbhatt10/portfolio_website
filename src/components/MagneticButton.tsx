import { useRef, type MouseEvent, type ReactNode } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react';
import { computeMagneticOffset } from '../utils/motionMath';
import { useCursor, type CursorVariant } from './CursorContext';

interface MagneticButtonProps {
  children: ReactNode;
  className?: string;
  strength?: number;
  maxOffset?: number;
  cursorLabel?: string;
  cursorVariant?: CursorVariant;
}

export function MagneticButton({
  children,
  className = '',
  strength = 0.26,
  maxOffset = 8,
  cursorLabel,
  cursorVariant = 'ring',
}: MagneticButtonProps) {
  const prefersReduced = useReducedMotion();
  const wrapperRef = useRef<HTMLDivElement>(null);
  const { setCursor, resetCursor } = useCursor();

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 360, damping: 24, mass: 0.35 });
  const y = useSpring(rawY, { stiffness: 360, damping: 24, mass: 0.35 });

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    if (prefersReduced || !wrapperRef.current) return;
    const rect = wrapperRef.current.getBoundingClientRect();
    const offset = computeMagneticOffset(
      event.clientX,
      event.clientY,
      rect,
      strength,
      maxOffset,
    );
    rawX.set(offset.x);
    rawY.set(offset.y);
  };

  const handleMouseEnter = () => {
    if (cursorLabel) {
      setCursor(cursorLabel, cursorVariant);
    } else {
      setCursor(null, 'ring');
    }
  };

  const handleMouseLeave = () => {
    rawX.set(0);
    rawY.set(0);
    resetCursor();
  };

  if (prefersReduced) {
    return <div className={`inline-flex ${className}`}>{children}</div>;
  }

  return (
    <motion.div
      ref={wrapperRef}
      style={{ x, y }}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={`inline-flex ${className}`}
    >
      {children}
    </motion.div>
  );
}
