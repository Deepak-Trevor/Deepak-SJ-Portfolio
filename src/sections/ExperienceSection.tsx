import React from 'react';
import { personalData } from '../data/personal';
import { ScrollScene } from '../components/showcase/ScrollScene';

export const ExperienceSection: React.FC = () => {
  return (
    <ScrollScene id="experience" className="py-24 md:py-36 px-[6vw] border-t border-[#242321]/60">
      <div className="max-w-[1320px] mx-auto">
        <div className="flex items-center justify-between pb-5 mb-14 border-b border-[#242321]">
          <span className="index-label text-[#ff4b25]">03 / 07 — Experience</span>
          <span className="index-label text-[#96918a] hidden sm:inline">Timeline</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          <div className="lg:col-span-5">
            <h2 className="font-display font-semibold text-[clamp(32px,4.2vw,56px)] leading-[1.04] tracking-[-0.025em] text-[#f4f0e9] m-0">
              Practical Engineering &amp; AI Exploration
            </h2>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <div className="border-l-2 border-[#ff4b25] pl-6 py-1">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-display text-xl md:text-2xl font-medium text-[#f4f0e9]">
                  {personalData.role}
                </h3>
                <span className="index-label text-[#96918a]">Dates — Pending Review</span>
              </div>
              <p className="text-sm text-[#c8c2b8] mt-2 leading-relaxed">
                Organization name, duration, and verified responsibilities are intentionally left uninvented and marked for review.
              </p>
            </div>
          </div>
        </div>
      </div>
    </ScrollScene>
  );
};
