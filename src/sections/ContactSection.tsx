import React from 'react';
import { motion } from 'framer-motion';
import { personalData } from '../data/personal';

export const ContactSection: React.FC = () => {
  return (
    <section className="min-h-[85vh] flex items-center justify-center text-center px-[5vw] py-24 border-t border-[#242321]" id="contact">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9, ease: [0.2, 0.7, 0.2, 1] }}
        className="max-w-[1000px] mx-auto"
      >
        <div className="mono text-[11px] text-[#aaa] tracking-widest mb-9 select-none">
          05 / LET'S CONNECT
        </div>

        <h2 className="text-[clamp(65px,14vw,200px)] tracking-[-0.09em] leading-[0.74] font-semibold text-[#f4f0e9] m-0">
          LET'S<br />
          BUILD<span className="text-[#ff4b25]">.</span>
        </h2>

        <div className="flex flex-wrap justify-center items-center gap-4 md:gap-5 mt-12 md:mt-14">
          <a
            href={personalData.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="mono text-xs text-[#f4f0e9] px-6 py-4 rounded-full border border-[#444] transition-all hover:bg-[#eee] hover:text-[#050505] hover:border-[#eee] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff4b25]"
            aria-label="Deepak S J on LinkedIn (opens in a new tab)"
          >
            LINKEDIN ?
          </a>

          {personalData.github && (
            <a
              href={personalData.github}
              target="_blank"
              rel="noopener noreferrer"
              className="mono text-xs text-[#f4f0e9] px-6 py-4 rounded-full border border-[#444] transition-all hover:bg-[#eee] hover:text-[#050505] hover:border-[#eee] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff4b25]"
              aria-label="Deepak S J on GitHub (opens in a new tab)"
            >
              GITHUB ?
            </a>
          )}

          <a
            href={`mailto:${personalData.email}`}
            className="mono text-xs text-[#f4f0e9] px-6 py-4 rounded-full border border-[#444] transition-all hover:bg-[#ff4b25] hover:text-[#fff] hover:border-[#ff4b25] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff4b25]"
            aria-label="Send email directly to Deepak S J"
          >
            EMAIL DIRECT ?
          </a>
        </div>
      </motion.div>
    </section>
  );
};
