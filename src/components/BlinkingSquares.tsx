import React, { useEffect, useRef } from 'react';

export interface BlinkingSquaresProps {
  squareSize?: number;
  gap?: number;
  color?: string;
  maxOpacity?: number;
  minOpacity?: number;
  twinkleProbability?: number;
  twinkleSpeed?: number;
  fadeMask?: boolean;
  className?: string;
}

interface SquareState {
  currentOpacity: number;
  targetOpacity: number;
  speed: number;
}

export const BlinkingSquares: React.FC<BlinkingSquaresProps> = ({
  squareSize = 14,
  gap = 4,
  color = '#38bdf8',
  maxOpacity = 0.35,
  minOpacity = 0.03,
  twinkleProbability = 0.015,
  twinkleSpeed = 0.02,
  fadeMask = true,
  className = '',
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let cols = 0;
    let rows = 0;
    let squares: SquareState[][] = [];

    const initGrid = (width: number, height: number) => {
      const step = squareSize + gap;
      cols = Math.ceil(width / step);
      rows = Math.ceil(height / step);

      squares = Array.from({ length: cols }, () =>
        Array.from({ length: rows }, () => {
          const initialOpacity = minOpacity + Math.random() * (maxOpacity - minOpacity);
          return {
            currentOpacity: initialOpacity,
            targetOpacity: initialOpacity,
            speed: twinkleSpeed * (0.6 + Math.random() * 0.8),
          };
        })
      );
    };

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = parent.clientWidth;
      const height = parent.clientHeight;

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      ctx.scale(dpr, dpr);
      initGrid(width, height);
    };

    resize();
    const resizeObserver = new ResizeObserver(resize);
    if (canvas.parentElement) {
      resizeObserver.observe(canvas.parentElement);
    }

    const render = () => {
      if (!ctx || !canvas) return;

      const parent = canvas.parentElement;
      const width = parent ? parent.clientWidth : canvas.width;
      const height = parent ? parent.clientHeight : canvas.height;

      ctx.clearRect(0, 0, width, height);

      const step = squareSize + gap;

      for (let c = 0; c < cols; c++) {
        for (let r = 0; r < rows; r++) {
          const sq = squares[c]?.[r];
          if (!sq) continue;

          // Occasionally pick new target opacity
          if (Math.random() < twinkleProbability) {
            sq.targetOpacity = minOpacity + Math.random() * (maxOpacity - minOpacity);
          }

          // Smooth lerp to target
          const diff = sq.targetOpacity - sq.currentOpacity;
          if (Math.abs(diff) > 0.001) {
            sq.currentOpacity += diff * sq.speed;
          } else {
            sq.currentOpacity = sq.targetOpacity;
          }

          const x = c * step;
          const y = r * step;

          // Calculate fade mask factor if enabled (fades out towards edges)
          let alphaFactor = 1;
          if (fadeMask) {
            const centerX = width / 2;
            const centerY = height / 2;
            const dist = Math.hypot(x - centerX, y - centerY);
            const maxDist = Math.hypot(centerX, centerY);
            alphaFactor = Math.max(0, 1 - Math.pow(dist / maxDist, 1.2));
          }

          const finalAlpha = Math.max(0, Math.min(1, sq.currentOpacity * alphaFactor));

          if (finalAlpha > 0.005) {
            ctx.fillStyle = color;
            ctx.globalAlpha = finalAlpha;
            ctx.fillRect(x, y, squareSize, squareSize);
          }
        }
      }

      ctx.globalAlpha = 1;
      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      resizeObserver.disconnect();
    };
  }, [squareSize, gap, color, maxOpacity, minOpacity, twinkleProbability, twinkleSpeed, fadeMask]);

  return (
    <div className={`relative w-full h-full overflow-hidden ${className}`}>
      <canvas ref={canvasRef} className="block w-full h-full pointer-events-none" />
    </div>
  );
};

export default BlinkingSquares;
