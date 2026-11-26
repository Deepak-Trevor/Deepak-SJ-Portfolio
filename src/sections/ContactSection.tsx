import React from 'react';
import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { useReducedMotion } from 'framer-motion';
import { personalData } from '../data/personal';
import { ScrollScene } from '../components/showcase/ScrollScene';

export const ContactSection: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();

  const handleReturnToHero = () => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  };

  return (
    <ScrollScene id="contact" className="py-28 md:py-40 px-[6vw]">
      <div className="max-w-[1180px] mx-auto">
        <div className="flex items-center justify-between pb-5 mb-16 border-b border-[#242321]">
          <span className="index-label text-[#ff4b25]">05 / 05 — Contact</span>
        </div>

        <div className="max-w-[780px] mx-auto text-center">
          <h2 className="font-display font-semibold text-[clamp(38px,6vw,80px)] leading-[1.02] tracking-[-0.03em] text-[#f4f0e9] m-0">
            Let’s build something thoughtful
          </h2>

          <p className="mt-6 text-base md:text-lg text-[#b8b2aa] leading-relaxed max-w-[540px] mx-auto">
            Open to AI/ML internships, software engineering roles, and collaborative technical projects.
          </p>

          <div className="mt-10 flex flex-wrap justify-center items-center gap-4">
            <a
              href={`mailto:${personalData.email}`}
              className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-[#ff4b25] text-white text-sm font-medium hover:bg-[#ff542b] transition-colors"
              aria-label={`Email ${personalData.name} at ${personalData.email}`}
            >
              <span>{personalData.email}</span>
              <ArrowUpRight size={16} />
            </a>

            <a
              href={personalData.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-[#33302c] text-[#f4f0e9] text-sm font-medium hover:border-[#f4f0e9] transition-colors"
              aria-label="Deepak S J on LinkedIn (opens in a new tab)"
            >
              <span>LinkedIn</span>
              <ArrowUpRight size={15} />
            </a>

            {personalData.github && (
              <a
                href={personalData.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-[#33302c] text-[#f4f0e9] text-sm font-medium hover:border-[#f4f0e9] transition-colors"
                aria-label="Deepak S J on GitHub (opens in a new tab)"
              >
                <span>GitHub</span>
                <ArrowUpRight size={15} />
              </a>
            )}
          </div>

          {/* Controlled transition back to the opening hero scene */}
          <div className="mt-16 pt-8 border-t border-[#242321]/70 flex justify-center">
            <button
              type="button"
              onClick={handleReturnToHero}
              className="inline-flex items-center gap-2 text-xs font-medium text-[#96918a] hover:text-[#f4f0e9] transition-colors"
            >
              <ArrowUp size={14} className="text-[#ff4b25]" />
              <span>Return to opening scene</span>
            </button>
          </div>
        </div>
      </div>
    </ScrollScene>
  );
};
