import React, { useRef, useState } from 'react';
import { motion, MotionValue, useReducedMotion, useTransform } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { Project } from '../../types';

interface CrystallineProjectNodeProps {
  project: Project;
  scrollProgress: MotionValue<number>;
  onSelect: (project: Project, triggerEl: HTMLButtonElement | null) => void;
}

/**
 * Interactive crystalline project artifact inspired by spatial scroll storytelling.
 * Built with layered faceted SVG planes, obsidian/warm-white/orange refraction,
 * scroll-linked emergence, pointer parallax, and full keyboard/touch accessibility.
 * Uses zero extra WebGL contexts so it works even when WebGL is unavailable.
 */
export const CrystallineProjectNode: React.FC<CrystallineProjectNodeProps> = ({
  project,
  scrollProgress,
  onSelect,
}) => {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  // Reversible scroll-linked emergence
  const y = useTransform(scrollProgress, [0, 0.35, 0.7, 1], [60, 0, 0, -40]);
  const scale = useTransform(scrollProgress, [0, 0.3, 0.75, 1], [0.88, 1, 1, 0.93]);
  const rotateZ = useTransform(scrollProgress, [0, 0.5, 1], [-4, 0, 3]);
  const opacity = useTransform(scrollProgress, [0, 0.2, 0.82, 1], [0.2, 1, 1, 0.3]);

  const handlePointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (prefersReducedMotion || e.pointerType === 'touch') return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: nx * 12, y: -ny * 10 });
  };

  const handlePointerLeave = () => {
    setIsHovered(false);
    setTilt({ x: 0, y: 0 });
  };

  return (
    <motion.div
      style={
        prefersReducedMotion
          ? undefined
          : {
              y,
              scale,
              rotateZ,
              opacity,
            }
      }
      className="relative flex items-center justify-center py-6 md:py-10 [perspective:1200px] will-change-transform"
    >
      <button
        ref={buttonRef}
        type="button"
        onClick={() => onSelect(project, buttonRef.current)}
        onPointerEnter={() => setIsHovered(true)}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        aria-label={`Inspect ${project.title} project details`}
        className="group relative w-full max-w-[460px] aspect-[4/4.3] flex flex-col items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff4b25] focus-visible:ring-offset-4 focus-visible:ring-offset-[#050505] cursor-pointer select-none"
      >
        {/* Subtle atmospheric core glow behind crystal */}
        <div
          className="pointer-events-none absolute inset-[12%] rounded-full transition-opacity duration-500"
          style={{
            opacity: isHovered ? 0.9 : 0.55,
            background:
              'radial-gradient(circle at 50% 48%, rgba(255, 75, 37, 0.22) 0%, rgba(123, 31, 15, 0.12) 45%, rgba(5, 5, 5, 0) 74%)',
            filter: 'blur(28px)',
          }}
          aria-hidden="true"
        />

        {/* Faceted Crystalline Polyhedron (SVG) with subtle 3D pointer tilt */}
        <div
          className="relative w-[78%] h-[78%] transition-transform duration-300 ease-out"
          style={{
            transform: prefersReducedMotion
              ? undefined
              : `rotateX(${tilt.y}deg) rotateY(${tilt.x}deg) scale(${isHovered ? 1.03 : 1})`,
          }}
        >
          <svg
            viewBox="0 0 320 340"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-full drop-shadow-[0_24px_48px_rgba(0,0,0,0.85)]"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id={`facet-top-${project.id}`} x1="60" y1="18" x2="220" y2="170" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#f4f0e9" stopOpacity="0.16" />
                <stop offset="55%" stopColor="#1b1816" stopOpacity="0.88" />
                <stop offset="100%" stopColor="#090909" stopOpacity="0.95" />
              </linearGradient>
              <linearGradient id={`facet-right-${project.id}`} x1="160" y1="20" x2="290" y2="230" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#ff4b25" stopOpacity="0.22" />
                <stop offset="50%" stopColor="#171311" stopOpacity="0.92" />
                <stop offset="100%" stopColor="#070707" stopOpacity="0.96" />
              </linearGradient>
              <linearGradient id={`facet-core-${project.id}`} x1="110" y1="90" x2="215" y2="250" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#ff4b25" stopOpacity="0.32" />
                <stop offset="55%" stopColor="#f4f0e9" stopOpacity="0.08" />
                <stop offset="100%" stopColor="#050505" stopOpacity="0.85" />
              </linearGradient>
            </defs>

            {/* Outer crystalline silhouette */}
            <polygon
              points="160,18 268,94 246,246 160,322 74,246 52,94"
              fill="#0a0909"
              fillOpacity="0.86"
              stroke="rgba(244, 240, 233, 0.22)"
              strokeWidth="1.2"
            />

            {/* Upper-left specular facet */}
            <polygon
              points="160,18 52,94 128,150 160,96"
              fill={`url(#facet-top-${project.id})`}
              stroke="rgba(244, 240, 233, 0.28)"
              strokeWidth="0.9"
            />

            {/* Upper-right warm refracting facet */}
            <polygon
              points="160,18 268,94 196,150 160,96"
              fill={`url(#facet-right-${project.id})`}
              stroke="rgba(255, 75, 37, 0.42)"
              strokeWidth="0.9"
            />

            {/* Central refractive prism */}
            <polygon
              points="160,96 196,150 160,242 128,150"
              fill={`url(#facet-core-${project.id})`}
              stroke="rgba(244, 240, 233, 0.34)"
              strokeWidth="1"
            />

            {/* Lower-left obsidian facet */}
            <polygon
              points="52,94 128,150 160,242 74,246"
              fill="#0d0c0b"
              fillOpacity="0.9"
              stroke="rgba(244, 240, 233, 0.14)"
              strokeWidth="0.8"
            />

            {/* Lower-right obsidian facet */}
            <polygon
              points="268,94 246,246 160,242 196,150"
              fill="#110e0d"
              fillOpacity="0.9"
              stroke="rgba(255, 75, 37, 0.25)"
              strokeWidth="0.8"
            />

            {/* Base keel */}
            <polygon
              points="74,246 160,242 246,246 160,322"
              fill="#070707"
              fillOpacity="0.94"
              stroke="rgba(244, 240, 233, 0.16)"
              strokeWidth="0.9"
            />

            {/* Inner orange refraction line */}
            <line
              x1="160"
              y1="18"
              x2="160"
              y2="322"
              stroke="rgba(255, 75, 37, 0.35)"
              strokeWidth="0.8"
              strokeDasharray="3 4"
            />
          </svg>

          {/* Centered Crystal Index & Prompt */}
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
            <span className="index-label text-[#ff4b25] mb-1.5">{project.number}</span>
            <span className="font-display font-semibold text-base sm:text-lg text-[#f4f0e9] tracking-[-0.01em] max-w-[180px] leading-snug">
              {(project.mockScreen?.brand ?? project.title).replace('.', '')}
            </span>
            <span className="mt-3 inline-flex items-center gap-1.5 text-[11px] font-medium text-[#c8c2b8] px-3 py-1 rounded-full border border-[#f4f0e9]/15 bg-[#050505]/75 group-hover:border-[#ff4b25]/60 group-hover:text-[#f4f0e9] transition-colors">
              <span>Inspect</span>
              <ArrowUpRight size={12} className="text-[#ff4b25]" />
            </span>
          </div>
        </div>
      </button>
    </motion.div>
  );
};
