import React, { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import { personalData } from '../data/personal';
import { PortraitStage } from '../components/showcase/PortraitStage';
import VectorWordmarkBezier from '../components/showcase/VectorWordmarkBezier';

/**
 * Opening Hero -> 3D Signature Crossing -> AI Universe (#intro):
 *  - 0.00 -> 0.14: Brief grounded opening Hero stability
 *  - 0.14 -> 0.34: Hero recedes smoothly as 3D Signature Portal emerges ahead
 *  - 0.34 -> 1.00: Camera crosses through the 3D signature and enters AI Universe
 */
export const HeroSection: React.FC = () => {
  const heroRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end end'],
  });

  // Brief opening pause (0.00 -> 0.14), then smooth exit (0.14 -> 0.34)
  const heroLayerOpacity = useTransform(scrollYProgress, [0, 0.14, 0.33], [1, 1, 0]);
  const portraitY = useTransform(scrollYProgress, [0, 0.14, 0.34], [0, 0, -36]);
  const portraitScale = useTransform(scrollYProgress, [0, 0.14, 0.34], [1, 1, 0.94]);
  const portraitOpacity = useTransform(scrollYProgress, [0, 0.14, 0.32], [1, 1, 0]);

  const wordmarkY = useTransform(scrollYProgress, [0, 0.14, 0.33], [0, 0, -42]);
  const wordmarkScale = useTransform(scrollYProgress, [0, 0.14, 0.33], [1, 1, 0.95]);
  const wordmarkOpacity = useTransform(scrollYProgress, [0, 0.14, 0.31], [1, 1, 0]);

  const horizonOpacity = useTransform(scrollYProgress, [0, 0.15, 0.34], [1, 1, 0]);
  const horizonScale = useTransform(scrollYProgress, [0, 0.14, 0.34], [1, 1, 1.07]);

  return (
    <section
      ref={heroRef}
      id="intro"
      className={
        prefersReducedMotion
          ? 'relative z-10 min-h-[100svh] flex flex-col justify-between px-[6vw] pt-[84px] pb-6 md:pb-8 overflow-hidden'
          : 'relative z-10 h-[260svh] md:h-[300svh]'
      }
    >
      <h1 className="sr-only">
        {personalData.name} — {personalData.role}
      </h1>

      <div
        className={
          prefersReducedMotion
            ? 'relative flex-1 flex flex-col justify-between'
            : 'sticky top-0 h-[100svh] flex flex-col justify-between px-[6vw] pt-[84px] pb-6 md:pb-8 overflow-hidden'
        }
      >
        {/* Restrained Architectural Horizon & Warm Light Composition */}
        <motion.div
          style={
            prefersReducedMotion
              ? undefined
              : {
                  opacity: horizonOpacity,
                  scale: horizonScale,
                }
          }
          className="pointer-events-none absolute inset-0 overflow-hidden will-change-transform"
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
        <motion.div
          style={prefersReducedMotion ? undefined : { opacity: heroLayerOpacity }}
          className="relative z-10 w-full max-w-[1320px] mx-auto flex items-center justify-between pt-3 pb-4 border-t border-[#242321]/80"
        >
          <span className="index-label text-[#96918a]">01 / 05 — Identity</span>
        </motion.div>

        {/* OriginKit Vector Wordmark Bezier — DEEPAK anchored lower-left */}
        <motion.div
          style={
            prefersReducedMotion
              ? undefined
              : {
                  y: wordmarkY,
                  scale: wordmarkScale,
                  opacity: wordmarkOpacity,
                  transformOrigin: 'left bottom',
                }
          }
          className="relative z-[12] w-[calc(100%+8vw)] -mx-[4vw] mt-auto mb-1 sm:mb-2 will-change-transform"
        >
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
        </motion.div>

        {/* Bottom Horizon Metadata */}
        <motion.div
          style={prefersReducedMotion ? undefined : { opacity: heroLayerOpacity }}
          className="relative z-10 w-full max-w-[1320px] mx-auto flex items-center justify-between pt-4 border-t border-[#242321]/80 text-xs text-[#96918a]"
        >
          <a
            href="#about"
            className="inline-flex items-center gap-2 hover:text-[#f4f0e9] transition-colors"
          >
            <ArrowDown size={14} className="text-[#ff4b25]" />
            <span>Scroll to begin</span>
          </a>
        </motion.div>
      </div>
    </section>
  );
};
