import React, { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';

/**
 * Finite closing spatial sequence after Contact & Footer.
 * Carries the camera smoothly toward the closing signature and settles cleanly
 * at a stable end state without teleporting, reloading, or resetting scrollY.
 */
export const ReturnPortalSection: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end end'],
  });

  const settledOpacity = useTransform(scrollYProgress, [0.72, 0.92], [0, 0.8]);

  if (prefersReducedMotion) {
    return null;
  }

  return (
    <div
      id="return-portal"
      ref={sectionRef}
      className="relative z-10 h-[180svh] pointer-events-none"
      aria-hidden="true"
    >
      <div className="sticky top-0 h-[100svh] flex items-end justify-center pb-10">
        <motion.div
          style={{ opacity: settledOpacity }}
          className="text-xs text-[#7c7770] tracking-wide text-center px-6"
        >
          End of journey · Scroll up to revisit
        </motion.div>
      </div>
    </div>
  );
};
