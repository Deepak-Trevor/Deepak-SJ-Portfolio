import React from 'react';
import { personalData } from '../../data/personal';

export const Footer: React.FC = () => {
  return (
    <footer className="px-[6vw] py-7 border-t border-[#242321] text-[#96918a] text-xs select-none">
      <div className="max-w-[1180px] mx-auto flex flex-col sm:flex-row justify-between items-center gap-4">
        <div className="flex items-center gap-3">
          <span className="font-display tracking-wide text-[#f4f0e9] font-medium">
            {personalData.name}
          </span>
          <span className="text-[#4a4742]">/</span>
          <span>AI/ML &amp; Software</span>
        </div>
        <div className="flex items-center gap-6">
          <a
            href={personalData.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#ff4b25] transition-colors"
            aria-label="LinkedIn profile"
          >
            LinkedIn
          </a>
          {personalData.github && (
            <a
              href={personalData.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#ff4b25] transition-colors"
              aria-label="GitHub profile"
            >
              GitHub
            </a>
          )}
          <span className="index-label text-[#6e6a64]">{personalData.year}</span>
        </div>
      </div>
    </footer>
  );
};
