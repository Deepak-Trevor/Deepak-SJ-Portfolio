import React, { useRef, useEffect, useState, useCallback } from 'react';
import { motion } from 'framer-motion';

interface HandlePoint {
  x: number;
  y: number;
  targetX: number;
  targetY: number;
}

export const VectorWordmark: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const [isInteractiveReady, setIsInteractiveReady] = useState(false);

  // Mouse state refs (avoids React re-renders on mousemove)
  const isHoveredRef = useRef(false);
  const mousePosRef = useRef({ x: 0, y: 0 });
  const alphaRef = useRef(0);
  const rafIdRef = useRef<number | null>(null);

  // 3 Side Handles: Left (H1), Right (H2), Bottom (H3)
  const handlesRef = useRef<{
    h1: HandlePoint;
    h2: HandlePoint;
    h3: HandlePoint;
  }>({
    h1: { x: 0, y: 0, targetX: 0, targetY: 0 },
    h2: { x: 0, y: 0, targetX: 0, targetY: 0 },
    h3: { x: 0, y: 0, targetX: 0, targetY: 0 },
  });

  // Name letters for staggered reveal: DEEPAK S J
  const letters = ['D', 'E', 'E', 'P', 'A', 'K', '\u00A0', 'S', '\u00A0', 'J'];

  // Animation render loop
  const updateAndDraw = useCallback(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const targetAlpha = isHoveredRef.current ? 1 : 0;
    alphaRef.current += (targetAlpha - alphaRef.current) * 0.12;

    const width = canvas.width;
    const height = canvas.height;
    ctx.clearRect(0, 0, width, height);

    if (alphaRef.current > 0.005) {
      const dpr = window.devicePixelRatio || 1;
      const cx = mousePosRef.current.x * dpr;
      const cy = mousePosRef.current.y * dpr;
      const alpha = alphaRef.current;

      // Update handle targets relative to container and cursor
      const handles = handlesRef.current;
      const padX = 36 * dpr;
      const padY = 24 * dpr;

      // H1 (Left handle): tracks cursor Y with slight vertical offset
      handles.h1.targetX = padX;
      handles.h1.targetY = Math.max(padY, Math.min(height - padY, cy - 25 * dpr));

      // H2 (Right handle): tracks cursor Y smoothly
      handles.h2.targetX = width - padX;
      handles.h2.targetY = Math.max(padY, Math.min(height - padY, cy + 15 * dpr));

      // H3 (Bottom handle): tracks cursor X
      handles.h3.targetX = Math.max(padX, Math.min(width - padX, cx));
      handles.h3.targetY = height - padY;

      // Spring damping interpolation
      const spring = 0.14;
      handles.h1.x += (handles.h1.targetX - handles.h1.x) * spring;
      handles.h1.y += (handles.h1.targetY - handles.h1.y) * spring;

      handles.h2.x += (handles.h2.targetX - handles.h2.x) * spring;
      handles.h2.y += (handles.h2.targetY - handles.h2.y) * spring;

      handles.h3.x += (handles.h3.targetX - handles.h3.x) * spring;
      handles.h3.y += (handles.h3.targetY - handles.h3.y) * spring;

      // 1. Draw Dotted Vector Halftone Reveal around cursor
      const revealRadius = 160 * dpr;
      const gridSize = 14 * dpr;

      ctx.save();
      const startX = Math.max(padX, Math.floor((cx - revealRadius) / gridSize) * gridSize);
      const endX = Math.min(width - padX, Math.ceil((cx + revealRadius) / gridSize) * gridSize);
      const startY = Math.max(padY, Math.floor((cy - revealRadius) / gridSize) * gridSize);
      const endY = Math.min(height - padY, Math.ceil((cy + revealRadius) / gridSize) * gridSize);

      for (let x = startX; x <= endX; x += gridSize) {
        for (let y = startY; y <= endY; y += gridSize) {
          const dx = x - cx;
          const dy = y - cy;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < revealRadius) {
            const intensity = Math.pow(1 - dist / revealRadius, 1.4);
            const dotSize = Math.max(0.7 * dpr, 1.6 * dpr * intensity);

            ctx.beginPath();
            ctx.arc(x, y, dotSize, 0, Math.PI * 2);
            // Gradient hue: fiery orange near center, soft off-white toward edge
            if (dist < revealRadius * 0.45) {
              ctx.fillStyle = `rgba(255, 75, 37, ${intensity * 0.9 * alpha})`;
            } else {
              ctx.fillStyle = `rgba(244, 240, 233, ${intensity * 0.4 * alpha})`;
            }
            ctx.fill();
          }
        }
      }
      ctx.restore();

      // 2. Draw Subtle Dotted Connector Lines from Cursor to 3 Handles
      ctx.save();
      ctx.setLineDash([3 * dpr, 4 * dpr]);
      ctx.lineWidth = 1 * dpr;

      // Line to H1
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(handles.h1.x, handles.h1.y);
      ctx.strokeStyle = `rgba(255, 75, 37, ${0.4 * alpha})`;
      ctx.stroke();

      // Line to H2
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(handles.h2.x, handles.h2.y);
      ctx.strokeStyle = `rgba(255, 75, 37, ${0.4 * alpha})`;
      ctx.stroke();

      // Line to H3
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(handles.h3.x, handles.h3.y);
      ctx.strokeStyle = `rgba(244, 240, 233, ${0.25 * alpha})`;
      ctx.stroke();
      ctx.restore();

      // 3. Draw Precision Vector Cursor Reticle
      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, 3.5 * dpr, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(255, 75, 37, ${0.85 * alpha})`;
      ctx.lineWidth = 1.2 * dpr;
      ctx.stroke();

      // Small crosshair ticks
      const tick = 4 * dpr;
      ctx.strokeStyle = `rgba(244, 240, 233, ${0.5 * alpha})`;
      ctx.beginPath();
      ctx.moveTo(cx - tick - 2 * dpr, cy);
      ctx.lineTo(cx - 2 * dpr, cy);
      ctx.moveTo(cx + 2 * dpr, cy);
      ctx.lineTo(cx + tick + 2 * dpr, cy);
      ctx.moveTo(cx, cy - tick - 2 * dpr);
      ctx.lineTo(cx, cy - 2 * dpr);
      ctx.moveTo(cx, cy + 2 * dpr);
      ctx.lineTo(cx, cy + tick + 2 * dpr);
      ctx.stroke();
      ctx.restore();

      // 4. Draw the Three Side Handles (Precision vector control boxes)
      const drawHandle = (hx: number, hy: number, label: string) => {
        const size = 7 * dpr;
        ctx.save();
        // Handle Box
        ctx.fillStyle = '#050505';
        ctx.strokeStyle = `rgba(255, 75, 37, ${0.9 * alpha})`;
        ctx.lineWidth = 1.2 * dpr;
        ctx.beginPath();
        ctx.rect(hx - size / 2, hy - size / 2, size, size);
        ctx.fill();
        ctx.stroke();

        // Center Pip
        ctx.fillStyle = `rgba(244, 240, 233, ${0.9 * alpha})`;
        ctx.fillRect(hx - 1 * dpr, hy - 1 * dpr, 2 * dpr, 2 * dpr);

        // Technical Monospaced Label
        ctx.font = `${7.5 * dpr}px "DM Mono", monospace`;
        ctx.fillStyle = `rgba(150, 145, 138, ${0.65 * alpha})`;
        ctx.fillText(label, hx + size + 3 * dpr, hy + 2.5 * dpr);
        ctx.restore();
      };

      drawHandle(handles.h1.x, handles.h1.y, 'VEC.01');
      drawHandle(handles.h2.x, handles.h2.y, 'VEC.02');
      drawHandle(handles.h3.x, handles.h3.y, 'VEC.03');

      // Continue animation loop
      rafIdRef.current = requestAnimationFrame(updateAndDraw);
    } else {
      alphaRef.current = 0;
      rafIdRef.current = null;
    }
  }, []);

  // Resize canvas according to container
  const resizeCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const dpr = window.devicePixelRatio || 1;
    const rect = container.getBoundingClientRect();
    const pad = 48; // Padding for handles on all sides

    const w = Math.round(rect.width + pad * 2);
    const h = Math.round(rect.height + pad * 2);

    canvas.width = w * dpr;
    canvas.height = h * dpr;
    canvas.style.width = `${w}px`;
    canvas.style.height = `${h}px`;
    canvas.style.left = `-${pad}px`;
    canvas.style.top = `-${pad}px`;

    // Initialize handles on resize
    const handles = handlesRef.current;
    handles.h1.x = 20 * dpr;
    handles.h1.y = (h / 2) * dpr;
    handles.h2.x = (w - 20) * dpr;
    handles.h2.y = (h / 2) * dpr;
    handles.h3.x = (w / 2) * dpr;
    handles.h3.y = (h - 20) * dpr;
  }, []);

  useEffect(() => {
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    return () => {
      window.removeEventListener('resize', resizeCanvas);
      if (rafIdRef.current) cancelAnimationFrame(rafIdRef.current);
    };
  }, [resizeCanvas]);

  const handlePointerEnter = (e: React.PointerEvent) => {
    if (!isInteractiveReady) return;
    const container = containerRef.current;
    if (!container) return;

    const rect = container.getBoundingClientRect();
    const pad = 48;
    mousePosRef.current = {
      x: e.clientX - rect.left + pad,
      y: e.clientY - rect.top + pad,
    };
    isHoveredRef.current = true;

    if (!rafIdRef.current) {
      rafIdRef.current = requestAnimationFrame(updateAndDraw);
    }
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isInteractiveReady) return;
    const container = containerRef.current;
    if (!container) return;

    const rect = container.getBoundingClientRect();
    const pad = 48;
    mousePosRef.current = {
      x: e.clientX - rect.left + pad,
      y: e.clientY - rect.top + pad,
    };

    if (!rafIdRef.current) {
      rafIdRef.current = requestAnimationFrame(updateAndDraw);
    }
  };

  const handlePointerLeave = () => {
    isHoveredRef.current = false;
    if (!rafIdRef.current) {
      rafIdRef.current = requestAnimationFrame(updateAndDraw);
    }
  };

  return (
    <div
      ref={containerRef}
      onPointerEnter={handlePointerEnter}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative inline-block cursor-default select-none"
      role="banner"
      aria-label="Deepak S J"
    >
      {/* Interactive Vector Canvas Layer (revealed only during cursor interaction) */}
      <canvas
        ref={canvasRef}
        className="absolute pointer-events-none z-20"
        aria-hidden="true"
      />

      {/* Primary Wordmark Typography */}
      <h1 className="relative z-10 m-0 text-[clamp(48px,9.5vw,140px)] font-bold tracking-[-0.045em] leading-[0.88] text-[#f4f0e9] font-sans flex flex-wrap justify-center items-center">
        {letters.map((char, index) => (
          <motion.span
            key={index}
            initial={{ opacity: 0, y: 35, filter: 'blur(6px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{
              duration: 0.7,
              delay: 0.15 + index * 0.045,
              ease: [0.22, 1, 0.36, 1],
            }}
            onAnimationComplete={() => {
              if (index === letters.length - 1) {
                setIsInteractiveReady(true);
              }
            }}
            className="inline-block transition-colors duration-200"
          >
            {char}
          </motion.span>
        ))}
      </h1>
    </div>
  );
};

