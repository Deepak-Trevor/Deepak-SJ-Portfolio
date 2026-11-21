import React from 'react';
import { personalData } from '../../data/personal';

export const Footer: React.FC = () => {
  return (
    <footer className="px-[5vw] py-8 border-t border-[#242321] flex flex-col sm:flex-row justify-between items-center gap-4 text-[#888] mono text-[11px] select-none">
      <div className="flex items-center gap-4">
        <span className="tracking-widest text-[#aaa] font-medium">{personalData.name.toUpperCase()}</span>
        <span>•</span>
        <span>AI/ML & SOFTWARE</span>
      </div>
      <div className="flex items-center gap-6">
        <a
          href={personalData.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-[#ff4b25] transition-colors"
          aria-label="LinkedIn profile"
        >
          LINKEDIN
        </a>
        {personalData.github && (
          <a
            href={personalData.github}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#ff4b25] transition-colors"
            aria-label="GitHub profile"
          >
            GITHUB
          </a>
        )}
        <span className="text-[#666]">2026</span>
      </div>
    </footer>
  );
};
