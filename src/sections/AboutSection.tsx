import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { personalData } from '../data/personal';
import { ScrollScene } from '../components/showcase/ScrollScene';
import { HeroWordmark } from '../components/showcase/HeroWordmark';

export const AboutSection: React.FC = () => {
  return (
    <ScrollScene id="about" className="py-16 sm:py-20 md:py-24 px-[6vw]">
      <div className="w-full max-w-[1180px] mx-auto">
        <div className="flex items-center justify-between pb-4 mb-8 md:mb-10 border-b border-[#242321]">
          <span className="index-label text-[#ff4b25]">02 / 05 — About</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Column: Identity & Primary Bio */}
          <div className="lg:col-span-7">
            <p className="font-body text-[15px] md:text-[17px] font-medium text-[#c8c2b8] mb-3">
              {personalData.role}
            </p>

            <h2 className="font-hero font-extrabold uppercase text-[clamp(26px,3.9vw,54px)] leading-[1.02] tracking-[-0.025em] text-[#f4f0e9] m-0">
              <HeroWordmark text={personalData.name.toUpperCase()} nowrap />
            </h2>

            <div className="mt-6 md:mt-8 max-w-[540px]">
              <div className="w-12 h-[2px] bg-[#ff4b25] mb-5" aria-hidden="true" />

              <p className="text-base md:text-[17px] leading-[1.7] text-[#c8c2b8]">
                {personalData.bio}
              </p>

              <div className="flex flex-wrap items-center gap-x-7 gap-y-3 mt-7">
                <a
                  href="#work"
                  className="inline-flex items-center gap-2 text-sm font-medium text-[#f4f0e9] border-b border-[#ff4b25] pb-1 hover:text-[#ff4b25] transition-colors"
                >
                  <span>Selected Work</span>
                  <ArrowUpRight size={15} className="text-[#ff4b25]" />
                </a>

                <a
                  href={`mailto:${personalData.email}`}
                  className="text-sm font-medium text-[#96918a] hover:text-[#f4f0e9] transition-colors"
                >
                  {personalData.email}
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Engineering Focus & Education Summary */}
          <div className="lg:col-span-5 space-y-6 border-t lg:border-t-0 lg:border-l border-[#242321] pt-7 lg:pt-0 lg:pl-10">
            <div>
              <h3 className="font-display font-medium text-lg text-[#f4f0e9] mb-2">
                Background &amp; Focus
              </h3>
              <p className="text-sm md:text-[15px] text-[#b8b2aa] leading-[1.7]">
                {personalData.aboutDetails}
              </p>
            </div>

            <div className="h-px bg-[#242321]" />

            <div>
              <h3 className="font-display font-medium text-lg text-[#f4f0e9] mb-2">
                Education &amp; Experience
              </h3>
              <p className="text-sm text-[#96918a] leading-[1.65]">
                Computer Science undergraduate exploring software architecture, practical web systems, and retrieval-augmented AI applications.
              </p>
              <p className="text-xs text-[#7c7770] mt-3 leading-relaxed">
                {personalData.aboutNote}
              </p>
            </div>
          </div>
        </div>
      </div>
    </ScrollScene>
  );
};
