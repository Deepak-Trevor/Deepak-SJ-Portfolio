import React from 'react';
import { motion, MotionValue, useReducedMotion } from 'framer-motion';
import { personalData } from '../../data/personal';

interface PortraitStageProps {
  scrollY?: MotionValue<number>;
  scrollScale?: MotionValue<number>;
  scrollOpacity?: MotionValue<number>;
}

/**
 * Art-directed profile silhouette using `/assets/hero-rimlight.png.png`.
 * Uses nested horizontal + vertical linear masks so all four edges reach 0% alpha
 * strictly inside the image bounds—eliminating any straight rectangular edge—while
 * keeping the profile silhouette and #FF4B25-harmonized rim light strong.
 */
export const PortraitStage: React.FC<PortraitStageProps> = ({
  scrollY,
  scrollScale,
  scrollOpacity,
}) => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      className="pointer-events-none absolute inset-0 overflow-hidden select-none z-[8]"
      style={
        prefersReducedMotion
          ? undefined
          : {
              y: scrollY,
              scale: scrollScale,
              opacity: scrollOpacity,
            }
      }
      aria-hidden="true"
    >
      <motion.div
        initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 18, scale: 1.015 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 1.1, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
        className="
          absolute bottom-0
          right-[-6vw] sm:right-[-2vw] md:right-[1vw] lg:right-[2vw] xl:right-[4vw]
          w-[92vw] sm:w-[68vw] md:w-[54vw] lg:w-[46vw] max-w-[680px]
          h-[64svh] sm:h-[74svh] md:h-[84svh] lg:h-[88svh] max-h-[840px]
          flex items-end justify-end
          will-change-transform
        "
      >
        {/* Subtle #FF4B25 atmospheric harmony behind the profile rim */}
        <div
          className="absolute left-[10%] top-[20%] w-[72%] h-[65%] rounded-full"
          style={{
            background:
              'radial-gradient(circle at 45% 48%, rgba(255, 75, 37, 0.13) 0%, rgba(123, 31, 15, 0.07) 44%, rgba(5, 5, 5, 0) 74%)',
            filter: 'blur(42px)',
          }}
        />

        {/* Horizontal mask wrapper: fades left red backdrop deeply while keeping shoulder solid */}
        <div
          className="relative w-full max-h-full flex items-end justify-end"
          style={{
            WebkitMaskImage:
              'linear-gradient(to right, rgba(0,0,0,0) 0%, rgba(0,0,0,0.08) 12%, rgba(0,0,0,0.65) 26%, rgba(0,0,0,1) 36%, rgba(0,0,0,0.98) 84%, rgba(0,0,0,0) 100%)',
            maskImage:
              'linear-gradient(to right, rgba(0,0,0,0) 0%, rgba(0,0,0,0.08) 12%, rgba(0,0,0,0.65) 26%, rgba(0,0,0,1) 36%, rgba(0,0,0,0.98) 84%, rgba(0,0,0,0) 100%)',
          }}
        >
          {/* Vertical mask on image: keeps shoulder solid so K edge hides cleanly behind it */}
          <img
            src="/assets/hero-rimlight.png.png"
            alt={`${personalData.name} profile silhouette`}
            className="
              relative w-full h-auto max-h-full object-contain object-bottom
              opacity-60 sm:opacity-80 md:opacity-95 lg:opacity-100
            "
            style={{
              filter: 'brightness(0.76) contrast(1.12) saturate(0.84) hue-rotate(6deg)',
              WebkitMaskImage:
                'linear-gradient(to bottom, rgba(0,0,0,0) 0%, rgba(0,0,0,0.72) 10%, rgba(0,0,0,1) 22%, rgba(0,0,0,1) 78%, rgba(0,0,0,0.52) 89%, rgba(0,0,0,0) 99%)',
              maskImage:
                'linear-gradient(to bottom, rgba(0,0,0,0) 0%, rgba(0,0,0,0.72) 10%, rgba(0,0,0,1) 22%, rgba(0,0,0,1) 78%, rgba(0,0,0,0.52) 89%, rgba(0,0,0,0) 99%)',
            }}
            decoding="async"
          />
        </div>
        {/* Small, elegant signature mark centered under the portrait, nudged slightly right and up */}
        <div className="pointer-events-none absolute bottom-6 sm:bottom-8 left-[52%] -translate-x-1/2 z-20 flex items-center justify-center opacity-80">
          <img
            src="/assets/deepak-mark.png"
            alt=""
            className="w-16 sm:w-20 md:w-24 h-auto object-contain"
            decoding="async"
          />
        </div>
      </motion.div>
    </motion.div>
  );
};
