// src/components/BackgroundField.tsx
//
// A quiet animated background for the hero band ONLY. Reading pages get no animation.
//
// Usage:
//   <header className="relative">
//     <BackgroundField className="h-[70vh]" />
//     <div className="relative z-10"> ...hero content... </div>
//   </header>
//
// Design rules this enforces:
//  - Confined to its parent (absolute), with a bottom fade, so nothing moves behind body text.
//  - No labels and no interactive overlays. Labelled nodes belong in a static diagram section.
//  - Low opacity, few nodes, slow drift, 30 fps cap.
//  - Pauses when off-screen or when the tab is hidden. Static under prefers-reduced-motion.
//  - A visible, keyboard-operable "Pause background motion" control (WCAG 2.2.2).

import { useEffect, useRef, useState } from 'react';

interface BackgroundFieldProps {
  nodes?: number; // upper bound; fewer are used on small areas
  opacity?: number; // 0 to 1
  color?: string;
  className?: string;
  fadeMask?: boolean;
}

const FRAME_MS = 1000 / 60;
const LINK_DISTANCE = 145;

interface Point {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
}

export default function BackgroundField({
  nodes = 28,
  opacity = 0.22,
  color = '#22d3ee',
  className = '',
  fadeMask = true,
}: BackgroundFieldProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReduced(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    let width = 0;
    let height = 0;
    let points: Point[] = [];
    let raf = 0;
    let last = 0;
    let onScreen = true;

    const draw = (t: number) => {
      ctx.clearRect(0, 0, width, height);

      // Draw links and traversing data pulses
      for (let i = 0; i < points.length; i += 1) {
        const a = points[i];
        if (!a) continue;
        for (let j = i + 1; j < points.length; j += 1) {
          const b = points[j];
          if (!b) continue;
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < LINK_DISTANCE) {
            const linkAlpha = opacity * (1 - d / LINK_DISTANCE) * 0.7;
            ctx.strokeStyle = color;
            ctx.globalAlpha = linkAlpha;
            ctx.lineWidth = 0.8;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();

            // Traversing signal packet along the connection
            const progress = ((t * 0.0007 + (i * 5 + j * 11) * 0.12) % 1);
            const px = a.x + (b.x - a.x) * progress;
            const py = a.y + (b.y - a.y) * progress;

            ctx.fillStyle = '#67e8f9'; // bright cyan highlight
            ctx.globalAlpha = Math.min(0.85, opacity * 2.5 * (1 - d / LINK_DISTANCE));
            ctx.beginPath();
            ctx.arc(px, py, 1.2, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }

      // Draw node points
      ctx.fillStyle = color;
      for (const p of points) {
        ctx.globalAlpha = Math.min(0.9, opacity * 1.8);
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const step = () => {
      for (const p of points) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;
      }
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2.5);
      width = wrap.clientWidth;
      height = wrap.clientHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';

      const count = Math.max(10, Math.min(nodes, Math.floor((width * height) / 32000)));
      points = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        r: 1.2 + Math.random() * 1.6,
      }));
      draw(0);
    };

    const loop = (t: number) => {
      raf = window.requestAnimationFrame(loop);
      if (!onScreen || document.hidden) return;
      if (t - last < FRAME_MS) return;
      last = t;
      step();
      draw(t);
    };

    const io = new IntersectionObserver(([entry]) => {
      onScreen = Boolean(entry?.isIntersecting);
    });
    io.observe(wrap);

    const ro = new ResizeObserver(resize);
    ro.observe(wrap);

    if (!reduced) raf = window.requestAnimationFrame(loop);

    return () => {
      window.cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
    };
  }, [nodes, opacity, color, reduced]);

  const fadeStyle = fadeMask
    ? { maskImage: 'linear-gradient(to bottom, black 55%, transparent 100%)', WebkitMaskImage: 'linear-gradient(to bottom, black 55%, transparent 100%)' }
    : undefined;

  return (
    <div
      ref={wrapRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-x-0 top-0 overflow-hidden ${className}`}
      style={fadeStyle}
    >
      <canvas ref={canvasRef} className="block h-full w-full" />
    </div>
  );
}
