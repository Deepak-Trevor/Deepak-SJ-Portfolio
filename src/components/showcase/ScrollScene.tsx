import React, { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';

interface ScrollSceneProps {
  id: string;
  children: React.ReactNode;
  className?: string;
}

/**
 * Scroll-linked section wrapper with smooth, reversible entrance and exit transitions.
 * Eliminates abrupt section boundaries while keeping content readable and accessible.
 */
export const ScrollScene: React.FC<ScrollSceneProps> = ({ id, children, className = '' }) => {
  const ref = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    mass: 0.45,
  });

  const opacity = useTransform(smoothProgress, [0, 0.14, 0.86, 1], [0.18, 1, 1, 0.22]);
  const y = useTransform(smoothProgress, [0, 0.16, 0.84, 1], [36, 0, 0, -28]);

  return (
    <section id={id} ref={ref} className={`relative z-10 ${className}`}>
      <div
        className="pointer-events-none mx-auto max-w-[1240px] h-px bg-gradient-to-r from-transparent via-[#242321] to-transparent"
        aria-hidden="true"
      />
      <motion.div
        style={prefersReducedMotion ? undefined : { opacity, y }}
        className="will-change-transform"
      >
        {children}
      </motion.div>
    </section>
  );
};
