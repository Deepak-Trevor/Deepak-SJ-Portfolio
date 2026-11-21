import React from 'react';
import { motion } from 'framer-motion';
import { personalData } from '../data/personal';

export const AboutSection: React.FC = () => {
  return (
    <section className="py-24 md:py-36 px-[5vw]" id="about">
      <div className="max-w-[1300px] mx-auto grid grid-cols-1 md:grid-cols-[0.85fr_1.15fr] gap-12 md:gap-[8vw] items-center">
        {/* Portrait Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.9 }}
          className="h-[460px] sm:h-[540px] md:h-[650px] rounded-2xl flex items-end justify-center overflow-hidden border border-[#242321]"
          style={{
            background: 'radial-gradient(circle at 50% 30%, #211713 0%, transparent 65%)',
          }}
        >
          <img
            src={personalData.portraitSrc}
            alt={personalData.name}
            className="h-full max-w-full object-contain filter grayscale-[0.1] contrast-[1.05]"
            loading="lazy"
          />
        </motion.div>

        {/* Narrative Copy */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.8 }}
          className="flex flex-col justify-center"
        >
          <div className="mono text-[11px] text-[#ff4b25] tracking-widest font-semibold">
            04 / ABOUT DEEPAK
          </div>

          <p className="text-[clamp(28px,3.8vw,56px)] leading-[1.02] tracking-[-0.06em] text-[#f4f0e9] my-6 font-medium">
            {personalData.aboutDetails}
          </p>

          <small className="text-[#888] leading-relaxed text-sm md:text-base font-normal">
            {personalData.aboutNote}
          </small>
        </motion.div>
      </div>
    </section>
  );
};
