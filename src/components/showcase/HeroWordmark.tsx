import React, { useCallback, useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

interface HeroWordmarkProps {
  text: string;
  className?: string;
  nowrap?: boolean;
}

/**
 * OriginKit Vector Wordmark inspired reveal adapted for wide editorial display typography.
 * Renders crisp selectable HTML characters with a staggered entrance, subtle #FF4B25
 * stroke/light accent, and restrained interactive vector reticle on hover.
 */
export const HeroWordmark: React.FC<HeroWordmarkProps> = ({
  text,
  className = '',
  nowrap = false,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [ready, setReady] = useState(false);

  const isHoveredRef = useRef(false);
  const pointerRef = useRef({ x: 0, y: 0 });
  const alphaRef = useRef(0);
  const rafRef = useRef<number | null>(null);

  const chars = Array.from(text);

  const drawOverlay = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const targetAlpha = isHoveredRef.current ? 1 : 0;
    alphaRef.current += (targetAlpha - alphaRef.current) * 0.12;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    if (alphaRef.current > 0.01) {
      const dpr = window.devicePixelRatio || 1;
      const cx = pointerRef.current.x * dpr;
      const cy = pointerRef.current.y * dpr;
      const alpha = alphaRef.current;
      const radius = 120 * dpr;
      const step = 14 * dpr;

      // Restrained halftone vector dots around pointer
      const sx = Math.max(0, Math.floor((cx - radius) / step) * step);
      const ex = Math.min(canvas.width, Math.ceil((cx + radius) / step) * step);
      const sy = Math.max(0, Math.floor((cy - radius) / step) * step);
      const ey = Math.min(canvas.height, Math.ceil((cy + radius) / step) * step);

      for (let x = sx; x <= ex; x += step) {
        for (let y = sy; y <= ey; y += step) {
          const dx = x - cx;
          const dy = y - cy;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < radius) {
            const intensity = Math.pow(1 - dist / radius, 1.5);
            ctx.beginPath();
            ctx.arc(x, y, Math.max(0.7 * dpr, 1.4 * dpr * intensity), 0, Math.PI * 2);
            ctx.fillStyle =
              dist < radius * 0.45
                ? `rgba(255, 75, 37, ${intensity * 0.55 * alpha})`
                : `rgba(244, 240, 233, ${intensity * 0.25 * alpha})`;
            ctx.fill();
          }
        }
      }

      // Precision reticle ring
      ctx.beginPath();
      ctx.arc(cx, cy, 4 * dpr, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(255, 75, 37, ${0.75 * alpha})`;
      ctx.lineWidth = 1.1 * dpr;
      ctx.stroke();

      rafRef.current = requestAnimationFrame(drawOverlay);
    } else {
      alphaRef.current = 0;
      rafRef.current = null;
    }
  }, []);

  const syncSize = useCallback(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;
    const dpr = window.devicePixelRatio || 1;
    const rect = container.getBoundingClientRect();
    canvas.width = Math.max(1, Math.round(rect.width * dpr));
    canvas.height = Math.max(1, Math.round(rect.height * dpr));
    canvas.style.width = `${rect.width}px`;
    canvas.style.height = `${rect.height}px`;
  }, []);

  useEffect(() => {
    syncSize();
    window.addEventListener('resize', syncSize);
    return () => {
      window.removeEventListener('resize', syncSize);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [syncSize]);

  const updatePointer = (e: React.PointerEvent) => {
    if (prefersReducedMotion || !ready || e.pointerType === 'touch') return;
    const container = containerRef.current;
    if (!container) return;
    const rect = container.getBoundingClientRect();
    pointerRef.current = { x: e.clientX - rect.left, y: e.clientY - rect.top };
    isHoveredRef.current = true;
    if (!rafRef.current) rafRef.current = requestAnimationFrame(drawOverlay);
  };

  const handleLeave = () => {
    isHoveredRef.current = false;
    if (!rafRef.current) rafRef.current = requestAnimationFrame(drawOverlay);
  };

  return (
    <div
      ref={containerRef}
      onPointerEnter={updatePointer}
      onPointerMove={updatePointer}
      onPointerLeave={handleLeave}
      className={`relative inline-block ${className}`}
    >
      <canvas
        ref={canvasRef}
        className="pointer-events-none absolute inset-0 z-20"
        aria-hidden="true"
      />

      <span
        className={`relative z-10 inline-flex items-baseline ${
          nowrap ? 'flex-nowrap whitespace-nowrap' : 'flex-wrap'
        }`}
      >
        {chars.map((char, idx) =>
          prefersReducedMotion ? (
            <span key={idx} className="inline-block text-[#f4f0e9]">
              {char === ' ' ? '\u00A0' : char}
            </span>
          ) : (
            <motion.span
              key={idx}
              initial={{ opacity: 0, y: 26, filter: 'blur(5px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{
                duration: 0.65,
                delay: 0.1 + idx * 0.04,
                ease: [0.22, 1, 0.36, 1],
              }}
              onAnimationComplete={() => {
                if (idx === chars.length - 1) setReady(true);
              }}
              className="inline-block text-[#f4f0e9] transition-colors duration-200 hover:text-[#ff4b25]"
            >
              {char === ' ' ? '\u00A0' : char}
            </motion.span>
          )
        )}
      </span>
    </div>
  );
};
