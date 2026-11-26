import React, { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import { personalData } from '../data/personal';
import { PortraitStage } from '../components/showcase/PortraitStage';
import VectorWordmarkBezier from '../components/showcase/VectorWordmarkBezier';

export const HeroSection: React.FC = () => {
  const heroRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const portraitY = useTransform(scrollYProgress, [0, 1], [0, -28]);
  const portraitScale = useTransform(scrollYProgress, [0, 1], [1, 0.94]);
  const portraitOpacity = useTransform(scrollYProgress, [0, 0.8, 1], [1, 0.25, 0]);
  const horizonScale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);

  return (
    <section
      ref={heroRef}
      id="intro"
      className="relative z-10 min-h-[100svh] flex flex-col justify-between px-[6vw] pt-[84px] pb-6 md:pb-8 overflow-hidden"
    >
      <h1 className="sr-only">
        {personalData.name} — {personalData.role}
      </h1>

      {/* Restrained Architectural Horizon & Warm Light Composition */}
      <motion.div
        style={prefersReducedMotion ? undefined : { scale: horizonScale }}
        className="pointer-events-none absolute inset-0 overflow-hidden"
        aria-hidden="true"
      >
        <div
          className="absolute left-[42%] top-[46%] -translate-x-1/2 -translate-y-1/2 w-[min(92vw,960px)] h-[min(52vw,460px)] rounded-full opacity-75"
          style={{
            background:
              'radial-gradient(ellipse at 50% 56%, rgba(255, 75, 37, 0.22) 0%, rgba(123, 31, 15, 0.14) 38%, rgba(5, 5, 5, 0) 72%)',
            filter: 'blur(26px)',
          }}
        />

        <div
          className="absolute left-1/2 top-[53%] md:top-[52%] -translate-x-1/2 w-[160vw] max-w-[2000px] h-[160vw] max-h-[2000px] rounded-full"
          style={{
            background:
              'radial-gradient(circle at 50% 3%, rgba(255, 75, 37, 0.09) 0%, rgba(16, 13, 12, 0.88) 12%, rgba(5, 5, 5, 0) 34%)',
            boxShadow: 'inset 0 1px 0 rgba(255, 75, 37, 0.14)',
          }}
        />
      </motion.div>

      {/* Profile Silhouette Portrait & Signature */}
      <PortraitStage
        scrollY={portraitY}
        scrollScale={portraitScale}
        scrollOpacity={portraitOpacity}
      />

      {/* Top Structural Line */}
      <div className="relative z-10 w-full max-w-[1320px] mx-auto flex items-center justify-between pt-3 pb-4 border-t border-[#242321]/80">
        <span className="index-label text-[#96918a]">01 / 05 — Identity</span>
      </div>

      {/* OriginKit Vector Wordmark Bezier — DEEPAK anchored lower-left, clear of portrait */}
      <div className="relative z-[12] w-[calc(100%+8vw)] -mx-[4vw] mt-auto mb-1 sm:mb-2">
        <div className="origin-bottom scale-y-[1.18]">
          <VectorWordmarkBezier
            text="DEEPAK"
            align="left"
            font={{
              fontFamily: '"Syne", "Space Grotesk", sans-serif',
              fontWeight: 800,
              fontSize: 122,
              letterSpacing: '0.02em',
            }}
            background="transparent"
            textColor="#F4F0E9"
            shade="#5C281B"
            accent="rgba(255, 75, 37, 0.9)"
            reach={240}
            speed={50}
            damping={30}
            pen={{ labels: true, length: 72 }}
            style={{
              height: 'clamp(108px, 13vw, 175px)',
            }}
          />
        </div>
      </div>

      {/* Bottom Horizon Metadata */}
      <div className="relative z-10 w-full max-w-[1320px] mx-auto flex items-center justify-between pt-4 border-t border-[#242321]/80 text-xs text-[#96918a]">
        <a
          href="#about"
          className="inline-flex items-center gap-2 hover:text-[#f4f0e9] transition-colors"
        >
          <ArrowDown size={14} className="text-[#ff4b25]" />
          <span>Scroll to begin</span>
        </a>
      </div>
    </section>
  );
};
