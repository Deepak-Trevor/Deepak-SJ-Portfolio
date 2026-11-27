import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { useSceneScroll } from '../../hooks/useSceneScroll';

interface ScrollSceneProps {
  id: string;
  children: React.ReactNode;
  className?: string;
  tall?: boolean;
}

/**
 * Scroll-linked section wrapper with scrubbed, reversible depth & hairline transitions.
 * Stable when paused mid-scroll and respects prefers-reduced-motion.
 */
export const ScrollScene: React.FC<ScrollSceneProps> = ({
  id,
  children,
  className = '',
  tall = false,
}) => {
  const ref = useRef<HTMLElement>(null);
  const {
    prefersReducedMotion,
    opacity,
    y,
    scale,
    hairlineScaleX,
    hairlineOpacity,
  } = useSceneScroll(ref, { tall });

  return (
    <section id={id} ref={ref} className={`relative z-10 ${className}`}>
      <motion.div
        style={
          prefersReducedMotion
            ? undefined
            : {
                scaleX: hairlineScaleX,
                opacity: hairlineOpacity,
              }
        }
        className="pointer-events-none mx-auto max-w-[1180px] h-px bg-gradient-to-r from-transparent via-[#2d2926] to-transparent origin-center will-change-transform"
        aria-hidden="true"
      />
      <motion.div
        style={
          prefersReducedMotion
            ? undefined
            : {
                opacity,
                y,
                scale,
                transformOrigin: '50% 25%',
              }
        }
        className="will-change-transform"
      >
        {children}
      </motion.div>
    </section>
  );
};
