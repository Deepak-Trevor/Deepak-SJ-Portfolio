import React from 'react';
import { motion } from 'framer-motion';
import { AmbientOrb } from '../components/common/AmbientOrb';
import { VectorWordmark } from '../components/showcase/VectorWordmark';
import { personalData } from '../data/personal';

export const HeroSection: React.FC = () => {
  return (
    <section
      className="relative min-h-[100svh] flex flex-col items-center justify-center px-[5vw] py-24 overflow-hidden"
      id="hero"
    >
      {/* 1. Subtle Cinematic Ambient Background */}
      <AmbientOrb />

      {/* Hero Content Container */}
      <div className="relative z-10 w-full max-w-[1200px] mx-auto flex flex-col items-center text-center -mt-[4vh]">
        {/* 2. Signature Interactive Vector Wordmark */}
        <VectorWordmark />

        {/* 3. Professional Role Badge */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="mt-6 md:mt-8 flex items-center gap-2.5 px-4 py-1.5 rounded-full border border-[#242321] bg-[#0c0c0c]/80 backdrop-blur-sm select-none"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[#ff4b25] animate-pulse" />
          <span className="mono text-[10px] md:text-[11px] text-[#f4f0e9] font-medium tracking-widest">
            {personalData.role || 'AI/ML Intern & Software Developer'}
          </span>
        </motion.div>

        {/* 4. Professional Introduction Copy */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.15, ease: [0.22, 1, 0.36, 1] }}
          className="text-[clamp(15px,1.6vw,21px)] text-[#b8b2aa] max-w-[620px] mx-auto mt-6 leading-[1.5] font-normal"
        >
          {personalData.bio}
        </motion.p>

        {/* 5. Quick Feature / Navigation Pills */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1.35, ease: [0.22, 1, 0.36, 1] }}
          className="flex justify-center items-center gap-3 mt-8"
        >
          <div
            className="w-[42px] h-[42px] border border-[#333] rounded-xl grid place-items-center font-bold text-xs bg-[#0d0d0d] text-[#f4f0e9] transition-all duration-300 hover:-translate-y-1 hover:border-[#ff4b25] hover:text-[#ff4b25] cursor-default select-none shadow-[0_4px_12px_rgba(0,0,0,0.5)]"
            title="Artificial Intelligence & Machine Learning"
          >
            AI
          </div>
          <div
            className="w-[42px] h-[42px] border border-[#333] rounded-xl grid place-items-center font-bold text-xs bg-[#0d0d0d] text-[#f4f0e9] transition-all duration-300 hover:-translate-y-1 hover:border-[#ff4b25] hover:text-[#ff4b25] cursor-default select-none shadow-[0_4px_12px_rgba(0,0,0,0.5)]"
            title="Software Architecture & Engineering"
          >
            ?
          </div>
          <a
            href="#work"
            className="w-[42px] h-[42px] border border-[#333] rounded-xl grid place-items-center font-bold text-xs bg-[#0d0d0d] text-[#f4f0e9] transition-all duration-300 hover:-translate-y-1 hover:border-[#ff4b25] hover:text-[#ff4b25] shadow-[0_4px_12px_rgba(0,0,0,0.5)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff4b25]"
            title="Explore Selected Work"
            aria-label="Scroll to Selected Work"
          >
            ?
          </a>
        </motion.div>
      </div>

      {/* 6. Cinematic Scroll Explorer Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.6 }}
        className="absolute bottom-8 left-[5vw] flex items-center gap-2 mono text-[10px] text-[#777] tracking-widest select-none"
      >
        <span>SCROLL TO EXPLORE</span>
        <span className="text-[#ff4b25] animate-bounce">?</span>
      </motion.div>
    </section>
  );
};
