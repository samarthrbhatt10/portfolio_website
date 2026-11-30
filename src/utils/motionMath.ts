export interface RectLike {
  left: number;
  top: number;
  width: number;
  height: number;
}

export interface Offset2D {
  x: number;
  y: number;
}

export interface CardTiltResult {
  rotateX: number;
  rotateY: number;
  glareX: number;
  glareY: number;
}

export interface IntroCurtainCheckInput {
  pathname: string;
  search: string;
  reducedMotion: boolean;
  sessionSeen: boolean;
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

/**
 * Computes damped magnetic pull offset relative to an element's center.
 * Safe for zero-size rects and strictly clamped to [-maxOffset, maxOffset].
 */
export function computeMagneticOffset(
  cursorX: number,
  cursorY: number,
  rect: RectLike,
  strength = 0.28,
  maxOffset = 10,
): Offset2D {
  if (rect.width <= 0 || rect.height <= 0 || maxOffset <= 0) {
    return { x: 0, y: 0 };
  }

  const centerX = rect.left + rect.width / 2;
  const centerY = rect.top + rect.height / 2;
  const rawX = (cursorX - centerX) * strength;
  const rawY = (cursorY - centerY) * strength;

  return {
    x: Number(clamp(rawX, -maxOffset, maxOffset).toFixed(2)),
    y: Number(clamp(rawY, -maxOffset, maxOffset).toFixed(2)),
  };
}

/**
 * Maps pointer position over a showcase card into bounded 3D perspective tilt angles
 * and glare spotlight percentages (0..100).
 */
export function computeCardTilt(
  cursorX: number,
  cursorY: number,
  rect: RectLike,
  maxDeg = 7,
): CardTiltResult {
  if (rect.width <= 0 || rect.height <= 0 || maxDeg <= 0) {
    return { rotateX: 0, rotateY: 0, glareX: 50, glareY: 50 };
  }

  const normX = clamp((cursorX - rect.left) / rect.width, 0, 1);
  const normY = clamp((cursorY - rect.top) / rect.height, 0, 1);

  // Moving pointer right tilts right edge subtly back (positive rotateY);
  // moving pointer up tilts top edge back (positive rotateX).
  const rotateY = Number(((normX - 0.5) * 2 * maxDeg).toFixed(2));
  const rotateX = Number(((0.5 - normY) * 2 * maxDeg).toFixed(2));

  return {
    rotateX,
    rotateY,
    glareX: Number((normX * 100).toFixed(1)),
    glareY: Number((normY * 100).toFixed(1)),
  };
}

/**
 * Translates instantaneous scroll velocity (px/sec) into a bounded marquee speed multiplier.
 * Keeps motion alive at `baseSpeed` when idle and scales smoothly with scroll momentum.
 */
export function computeVelocityFactor(
  scrollVelocity: number,
  baseSpeed = 1,
  maxMultiplier = 4.2,
): number {
  if (!Number.isFinite(scrollVelocity)) return baseSpeed;
  const normalizedBoost = Math.abs(scrollVelocity) / 900;
  const magnitude = clamp(baseSpeed + normalizedBoost, baseSpeed, maxMultiplier);
  const direction = scrollVelocity < -40 ? -1 : 1;
  return Number((magnitude * direction).toFixed(3));
}

/**
 * Determines whether the once-per-session editorial intro curtain should play.
 * Automatically bypassed for reduced motion, deep-linked case studies, repeat visits, or `?autostart=1`.
 */
export function shouldShowIntroCurtain(input: IntroCurtainCheckInput): boolean {
  if (input.reducedMotion || input.sessionSeen) {
    return false;
  }

  const normalizedPath = input.pathname.trim();
  if (normalizedPath.startsWith('/work/')) {
    return false;
  }

  if (input.search) {
    const params = new URLSearchParams(
      input.search.startsWith('?') ? input.search : `?${input.search}`,
    );
    if (params.get('autostart') === '1' || params.get('skipIntro') === '1') {
      return false;
    }
  }

  return true;
}
