import React from 'react';
import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { useReducedMotion } from 'framer-motion';
import { personalData } from '../data/personal';
import { ScrollScene } from '../components/showcase/ScrollScene';

export const ContactSection: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();

  const handleReturnToHero = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();

    if (window.location.hash) {
      window.history.replaceState(null, '', window.location.pathname + window.location.search);
    }

    const introEl = document.getElementById('intro');
    if (introEl) {
      introEl.scrollIntoView({
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
        block: 'start',
      });
      return;
    }

    window.scrollTo({
      top: 0,
      left: 0,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  };

  return (
    <ScrollScene id="contact" className="pt-16 sm:pt-20 md:pt-24 pb-10 sm:pb-12 md:pb-14 px-[6vw]">
      <div className="max-w-[1180px] mx-auto">
        <div className="flex items-center justify-between pb-4 mb-10 md:mb-12 border-b border-[#242321]">
          <span className="index-label text-[#ff4b25]">05 / 05 — Contact</span>
        </div>

        <div className="max-w-[780px] mx-auto text-center">
          <h2 className="font-display font-semibold text-[clamp(36px,5.5vw,74px)] leading-[1.04] tracking-[-0.03em] text-[#f4f0e9] m-0">
            Let’s build something thoughtful
          </h2>

          <p className="mt-5 text-base md:text-lg text-[#b8b2aa] leading-relaxed max-w-[540px] mx-auto">
            Open to AI/ML internships, software engineering roles, and collaborative technical projects.
          </p>

          <div className="mt-8 flex flex-wrap justify-center items-center gap-3.5 sm:gap-4">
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

          {/* Controlled transition back to the opening hero scene (01 / 05) */}
          <div className="mt-10 pt-5 border-t border-[#242321]/70 flex justify-center">
            <a
              href="#intro"
              onClick={handleReturnToHero}
              aria-label="Return to opening Hero scene (01 / 05)"
              className="group inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full border border-[#242321] bg-[#080808]/80 text-xs font-medium text-[#c8c2b8] hover:border-[#ff4b25]/60 hover:text-[#f4f0e9] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff4b25]"
            >
              <span className="index-label text-[#ff4b25]">01</span>
              <span>Return to opening scene</span>
              <ArrowUp
                size={14}
                className="text-[#ff4b25] transition-transform duration-300 group-hover:-translate-y-0.5"
              />
            </a>
          </div>
        </div>
      </div>
    </ScrollScene>
  );
};
