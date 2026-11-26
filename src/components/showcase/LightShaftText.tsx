import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

interface LightShaftTextProps {
  text: string;
  className?: string;
}

/**
 * OriginKit-inspired Light Shaft Text:
 * Crisp selectable HTML heading with a restrained diagonal warm light sweep
 * that preserves full legibility on #050505.
 */
export const LightShaftText: React.FC<LightShaftTextProps> = ({ text, className = '' }) => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <span className={`relative inline-block ${className}`}>
      {/* Base crisp selectable text */}
      <span className="relative z-10 text-[#f4f0e9]">{text}</span>

      {/* Subtle diagonal light shaft sheen layered across glyph silhouettes */}
      {!prefersReducedMotion && (
        <motion.span
          aria-hidden="true"
          initial={{ backgroundPosition: '-140% 0%' }}
          animate={{ backgroundPosition: '220% 0%' }}
          transition={{
            duration: 2.8,
            delay: 0.35,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="pointer-events-none select-none absolute inset-0 z-20 bg-clip-text text-transparent"
          style={{
            backgroundImage:
              'linear-gradient(108deg, rgba(244,240,233,0) 30%, rgba(255,255,255,0.62) 46%, rgba(255,75,37,0.34) 52%, rgba(244,240,233,0) 68%)',
            backgroundSize: '220% 100%',
            WebkitBackgroundClip: 'text',
          }}
        >
          {text}
        </motion.span>
      )}
    </span>
  );
};
