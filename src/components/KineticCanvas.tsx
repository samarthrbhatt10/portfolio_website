import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'motion/react';

interface KineticCanvasProps {
  theme: 'dark' | 'light';
}

interface FloatingNode {
  baseX: number;
  baseY: number;
  radius: number;
  speed: number;
  phase: number;
  warm: boolean;
}

const NODES: FloatingNode[] = [
  { baseX: 0.14, baseY: 0.24, radius: 110, speed: 0.42, phase: 0.2, warm: false },
  { baseX: 0.42, baseY: 0.72, radius: 140, speed: 0.31, phase: 1.7, warm: false },
  { baseX: 0.68, baseY: 0.22, radius: 130, speed: 0.38, phase: 3.1, warm: true },
  { baseX: 0.86, baseY: 0.62, radius: 155, speed: 0.28, phase: 4.5, warm: false },
  { baseX: 0.28, baseY: 0.48, radius: 95, speed: 0.5, phase: 2.4, warm: true },
];

export function KineticCanvas({ theme }: KineticCanvasProps) {
  const prefersReduced = useReducedMotion();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pointerRef = useRef({ x: 0.64, y: 0.35, targetX: 0.64, targetY: 0.35, active: false });
  const visibleRef = useRef(true);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const palette =
      theme === 'dark'
        ? {
            accentRgb: '44, 181, 160',
            warmRgb: '217, 160, 91',
            gridRgb: '148, 163, 184',
            ribbonAlpha: 0.24,
            orbAlpha: 0.11,
            gridAlpha: 0.065,
          }
        : {
            accentRgb: '13, 122, 107',
            warmRgb: '154, 99, 30',
            gridRgb: '15, 23, 26',
            ribbonAlpha: 0.18,
            orbAlpha: 0.085,
            gridAlpha: 0.055,
          };

    let width = 0;
    let height = 0;
    let dpr = 1;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      width = parent.clientWidth;
      height = parent.clientHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const drawFrame = (timeSec: number) => {
      if (width <= 0 || height <= 0) return;
      ctx.clearRect(0, 0, width, height);

      const ptr = pointerRef.current;
      ptr.x += (ptr.targetX - ptr.x) * 0.075;
      ptr.y += (ptr.targetY - ptr.y) * 0.075;

      const px = ptr.x * width;
      const py = ptr.y * height;

      // 1. Subtle architectural dot-grid field with proximity illumination (Dribbble 27507022 inspired)
      const spacing = 44;
      const cols = Math.ceil(width / spacing);
      const rows = Math.ceil(height / spacing);

      for (let r = 1; r < rows; r++) {
        for (let c = 1; c < cols; c++) {
          const gx = c * spacing;
          const gy = r * spacing;
          const dx = gx - px;
          const dy = gy - py;
          const dist = Math.hypot(dx, dy);
          const near = Math.max(0, 1 - dist / 240);

          if (near > 0.04) {
            ctx.fillStyle = `rgba(${palette.accentRgb}, ${(palette.gridAlpha + near * 0.34).toFixed(3)})`;
            ctx.beginPath();
            ctx.arc(gx, gy, 1.1 + near * 1.4, 0, Math.PI * 2);
            ctx.fill();
          } else {
            ctx.fillStyle = `rgba(${palette.gridRgb}, ${palette.gridAlpha})`;
            ctx.fillRect(gx - 0.75, gy - 0.75, 1.5, 1.5);
          }
        }
      }

      // 2. Soft luminous drifting spatial orbs (Sharlee atmospheric depth)
      for (const node of NODES) {
        const nx =
          node.baseX * width +
          Math.cos(timeSec * node.speed + node.phase) * 26 +
          (ptr.x - 0.5) * (node.warm ? -28 : 34);
        const ny =
          node.baseY * height +
          Math.sin(timeSec * node.speed * 0.9 + node.phase) * 20 +
          (ptr.y - 0.5) * (node.warm ? 24 : -22);

        const grad = ctx.createRadialGradient(nx, ny, 0, nx, ny, node.radius);
        const rgb = node.warm ? palette.warmRgb : palette.accentRgb;
        grad.addColorStop(0, `rgba(${rgb}, ${palette.orbAlpha})`);
        grad.addColorStop(1, `rgba(${rgb}, 0)`);
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(nx, ny, node.radius, 0, Math.PI * 2);
        ctx.fill();
      }

      // 3. Three fluid pointer-bending harmonic contour ribbons
      const ribbonCount = 3;
      for (let i = 0; i < ribbonCount; i++) {
        const yBase = height * (0.34 + i * 0.21);
        const amp = 24 + i * 9;
        const freq = 0.0038 + i * 0.0011;
        const speed = 0.55 + i * 0.18;
        const isWarm = i === 2;
        const rgb = isWarm ? palette.warmRgb : palette.accentRgb;

        ctx.beginPath();
        const step = 18;
        for (let x = 0; x <= width + step; x += step) {
          const wave =
            Math.sin(x * freq + timeSec * speed + i * 1.3) * amp +
            Math.cos(x * freq * 0.55 - timeSec * speed * 0.7) * (amp * 0.45);

          // Pointer magnetic bend near ribbon
          const distToPointer = Math.hypot(x - px, yBase + wave - py);
          const influence = Math.max(0, 1 - distToPointer / 260);
          const bend = influence * influence * ((py - (yBase + wave)) * 0.34);

          const y = yBase + wave + bend;
          if (x === 0) {
            ctx.moveTo(x, y);
          } else {
            ctx.lineTo(x, y);
          }
        }

        ctx.strokeStyle = `rgba(${rgb}, ${(palette.ribbonAlpha - i * 0.045).toFixed(3)})`;
        ctx.lineWidth = i === 0 ? 1.4 : 1.05;
        ctx.stroke();
      }

      // 4. Precision orbital reticle ring subtly tracking pointer
      if (ptr.active) {
        ctx.beginPath();
        ctx.arc(px, py, 34 + Math.sin(timeSec * 2.2) * 3, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(${palette.accentRgb}, ${theme === 'dark' ? '0.14' : '0.12'})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      }
    };

    if (prefersReduced) {
      drawFrame(1.2);
      const onResize = () => {
        resize();
        drawFrame(1.2);
      };
      window.addEventListener('resize', onResize);
      return () => window.removeEventListener('resize', onResize);
    }

    const parent = canvas.parentElement;
    const handlePointerMove = (event: PointerEvent) => {
      if (!parent) return;
      const rect = parent.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      pointerRef.current.targetX = Math.min(Math.max((event.clientX - rect.left) / rect.width, 0), 1);
      pointerRef.current.targetY = Math.min(Math.max((event.clientY - rect.top) / rect.height, 0), 1);
      pointerRef.current.active = true;
    };

    const handlePointerLeave = () => {
      pointerRef.current.active = false;
    };

    parent?.addEventListener('pointermove', handlePointerMove, { passive: true });
    parent?.addEventListener('pointerleave', handlePointerLeave);

    const observer = new IntersectionObserver(
      (entries) => {
        visibleRef.current = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.02 },
    );
    observer.observe(canvas);

    let rafId = 0;
    const startMs = performance.now();

    const loop = (now: number) => {
      if (visibleRef.current && !document.hidden) {
        drawFrame((now - startMs) / 1000);
      }
      rafId = requestAnimationFrame(loop);
    };

    rafId = requestAnimationFrame(loop);
    window.addEventListener('resize', resize);

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener('resize', resize);
      parent?.removeEventListener('pointermove', handlePointerMove);
      parent?.removeEventListener('pointerleave', handlePointerLeave);
    };
  }, [theme, prefersReduced]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
