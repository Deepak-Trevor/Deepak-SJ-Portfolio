import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { toolkitCards, toolkitTags } from '../data/skills';
import { codingProfilesData, coursesData } from '../data/credentials';
import { ScrollScene } from '../components/showcase/ScrollScene';

export const CredentialsSection: React.FC = () => {
  return (
    <ScrollScene id="credentials" className="py-24 md:py-36 px-[6vw]">
      <div className="max-w-[1180px] mx-auto space-y-16">
        {/* Header & Core Capabilities */}
        <div>
          <div className="flex items-center justify-between pb-5 mb-12 border-b border-[#242321]">
            <span className="index-label text-[#ff4b25]">
              04 / 05 — Capabilities &amp; Credentials
            </span>
          </div>

          <div className="text-center max-w-[640px] mx-auto mb-12">
            <h2 className="font-display font-semibold text-[clamp(32px,4.4vw,56px)] leading-[1.05] tracking-[-0.025em] text-[#f4f0e9] m-0">
              Skills, Courses &amp; Profiles
            </h2>
            <p className="mt-4 text-base text-[#96918a] leading-[1.65]">
              Core technical areas, verified NPTEL coursework, and developer profiles.
            </p>
          </div>

          {/* 3-Column Balanced Capabilities */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-6 border-t border-[#242321]">
            {toolkitCards.map((card) => (
              <div key={card.number} className="pt-2">
                <div className="text-xs font-medium text-[#ff4b25] mb-2">
                  {card.category}
                </div>
                <h3 className="font-display font-semibold text-xl md:text-2xl text-[#f4f0e9] leading-snug">
                  {card.title[0]} {card.title[1]}
                </h3>
                <p className="text-sm text-[#96918a] leading-[1.65] mt-2.5">
                  {card.description}
                </p>
              </div>
            ))}
          </div>

          {/* Core Technologies Strip */}
          <div className="mt-10 pt-6 border-t border-[#242321] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <span className="text-xs font-medium text-[#96918a]">
              Core Technologies
            </span>
            <div className="flex flex-wrap gap-2">
              {toolkitTags.map((tag) => (
                <span
                  key={tag}
                  className="px-3.5 py-1.5 rounded-md border border-[#242321] bg-[#080808] text-xs font-medium text-[#f4f0e9]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Balanced 2-Column Split: NPTEL Courses & Coding Profiles */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 pt-8 border-t border-[#242321]">
          {/* Courses & Certifications */}
          <div className="lg:col-span-6">
            <h3 className="font-display font-semibold text-2xl text-[#f4f0e9] mb-6">
              Courses &amp; Certifications
            </h3>

            <div className="divide-y divide-[#242321] border-y border-[#242321]">
              {coursesData.map((course) => (
                <div key={course.id} className="py-5 flex items-baseline justify-between gap-4">
                  <div>
                    <div className="text-xs font-medium text-[#ff4b25]">
                      {course.provider}
                    </div>
                    <h4 className="font-display font-medium text-lg text-[#f4f0e9] mt-1">
                      {course.title}
                    </h4>
                  </div>
                  <span className="text-sm font-medium text-[#f4f0e9] shrink-0">
                    {course.details}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Coding Profiles */}
          <div className="lg:col-span-6">
            <h3 className="font-display font-semibold text-2xl text-[#f4f0e9] mb-6">
              Coding Profiles
            </h3>

            <div className="divide-y divide-[#242321] border-y border-[#242321]">
              {codingProfilesData.map((profile) => (
                <div key={profile.id} className="py-5 flex items-start justify-between gap-4">
                  <div>
                    <div className="font-display font-medium text-lg text-[#f4f0e9]">
                      {profile.platform}
                    </div>
                    <div className="text-xs text-[#96918a] mt-0.5">
                      {profile.handle}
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
