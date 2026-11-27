import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { toolkitCards, toolkitTags } from '../data/skills';
import { codingProfilesData, coursesData } from '../data/credentials';
import { ScrollScene } from '../components/showcase/ScrollScene';

export const CredentialsSection: React.FC = () => {
  return (
    <ScrollScene id="credentials" className="py-16 sm:py-20 md:py-24 px-[6vw]">
      <div className="max-w-[1180px] mx-auto space-y-10 md:space-y-12">
        {/* Section Header */}
        <div>
          <div className="flex items-center justify-between pb-4 mb-8 md:mb-10 border-b border-[#242321]">
            <span className="index-label text-[#ff4b25]">
              04 / 05 — Capabilities &amp; Credentials
            </span>
          </div>

          <div className="text-center max-w-[660px] mx-auto mb-8 md:mb-10">
            <h2 className="font-display font-semibold text-[clamp(32px,4.4vw,56px)] leading-[1.06] tracking-[-0.025em] text-[#f4f0e9] m-0">
              Skills, Courses &amp; Profiles
            </h2>
            <p className="mt-3 text-base text-[#96918a] leading-[1.65]">
              Core engineering focus areas, verified NPTEL coursework, and developer profiles.
            </p>
          </div>

          {/* 3-Column Balanced Capability Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-6">
            {toolkitCards.map((card) => (
              <div
                key={card.number}
                className="rounded-xl border border-[#242321] bg-[#080808]/90 p-5 md:p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="index-label text-[#ff4b25]">{card.category}</span>
                    <span className="index-label text-[#6e6a64]">{card.number}</span>
                  </div>
                  <h3 className="font-display font-semibold text-xl md:text-2xl text-[#f4f0e9] leading-snug">
                    {card.title[0]} {card.title[1]}
                  </h3>
                  <p className="text-sm text-[#96918a] leading-[1.65] mt-3">
                    {card.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Core Technologies Bar */}
          <div className="mt-6 rounded-xl border border-[#242321] bg-[#080808]/60 px-6 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <span className="text-xs font-medium tracking-wide uppercase text-[#96918a] shrink-0">
              Core Technologies
            </span>
            <div className="flex flex-wrap gap-2">
              {toolkitTags.map((tag) => (
                <span
                  key={tag}
                  className="px-3.5 py-1.5 rounded-md border border-[#242321] bg-[#050505] text-xs font-medium text-[#f4f0e9]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Symmetrical 2-Column Layout: Courses & Coding Profiles */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 pt-4">
          {/* Courses & Certifications */}
          <div className="flex flex-col">
            <div className="flex items-baseline justify-between pb-4 mb-5 border-b border-[#242321]">
              <h3 className="font-display font-semibold text-2xl text-[#f4f0e9] m-0">
                Courses &amp; Certifications
              </h3>
              <span className="text-xs text-[#96918a]">NPTEL</span>
            </div>

            <div className="space-y-4 flex-1">
              {coursesData.map((course) => (
                <div
                  key={course.id}
                  className="rounded-xl border border-[#242321] bg-[#080808]/85 p-5 md:p-6 flex items-center justify-between gap-4"
                >
                  <div className="min-w-0">
                    <div className="index-label text-[#ff4b25] mb-1.5">
                      {course.provider}
                    </div>
                    <h4 className="font-display font-medium text-lg text-[#f4f0e9] leading-snug">
                      {course.title}
                    </h4>
                  </div>

                  <span className="px-3 py-1.5 rounded-md border border-[#ff4b25]/35 bg-[#ff4b25]/10 text-xs font-semibold text-[#f4f0e9] shrink-0">
                    {course.details}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Coding Profiles */}
          <div className="flex flex-col">
            <div className="flex items-baseline justify-between pb-4 mb-5 border-b border-[#242321]">
              <h3 className="font-display font-semibold text-2xl text-[#f4f0e9] m-0">
                Coding Profiles
              </h3>
              <span className="text-xs text-[#96918a]">Practice &amp; Code</span>
            </div>

            <div className="space-y-4 flex-1">
              {codingProfilesData.map((profile) => (
                <div
                  key={profile.id}
                  className="rounded-xl border border-[#242321] bg-[#080808]/85 p-5 md:p-6 flex items-start justify-between gap-4"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-3">
                      <h4 className="font-display font-medium text-lg text-[#f4f0e9]">
                        {profile.platform}
                      </h4>
                      <span className="text-xs text-[#7c7770]">
                        {profile.handle}
                      </span>
                    </div>
                    <p className="text-sm text-[#96918a] mt-2 leading-relaxed">
                      {profile.summary}
                    </p>
                  </div>

                  {profile.url && (
                    <a
                      href={profile.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-medium text-[#f4f0e9] border-b border-[#ff4b25] pb-0.5 hover:text-[#ff4b25] transition-colors shrink-0 mt-1"
                    >
                      <span>Open</span>
                      <ArrowUpRight size={13} className="text-[#ff4b25]" />
                    </a>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </ScrollScene>
  );
};
