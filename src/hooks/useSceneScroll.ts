import { RefObject } from 'react';
import { useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';

interface UseSceneScrollOptions {
  /** Tall sections (such as Work) enter/exit across a tighter normalized band */
  tall?: boolean;
}

/**
 * Reusable scrubbed scroll-choreography hook.
 * Continuously maps section scroll progress to smooth, reversible depth transforms
 * without scroll-jacking or one-time entrance locks.
 */
export function useSceneScroll(
  ref: RefObject<HTMLElement>,
  { tall = false }: UseSceneScrollOptions = {}
) {
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 150,
    damping: 28,
    mass: 0.35,
  });

  const enterEnd = tall ? 0.08 : 0.18;
  const exitStart = tall ? 0.92 : 0.82;

  const opacity = useTransform(smoothProgress, [0, enterEnd, exitStart, 1], [0.14, 1, 1, 0.16]);
  const y = useTransform(smoothProgress, [0, enterEnd, exitStart, 1], [44, 0, 0, -36]);
  const scale = useTransform(smoothProgress, [0, enterEnd, exitStart, 1], [0.965, 1, 1, 0.975]);
  const hairlineScaleX = useTransform(smoothProgress, [0, enterEnd, exitStart, 1], [0.35, 1, 1, 0.45]);
  const hairlineOpacity = useTransform(smoothProgress, [0, enterEnd, exitStart, 1], [0.25, 0.9, 0.9, 0.25]);

  return {
    prefersReducedMotion,
    progress: smoothProgress,
    opacity,
    y,
    scale,
    hairlineScaleX,
    hairlineOpacity,
  };
}
