import React from 'react';
import { personalData } from '../../data/personal';

interface FooterProps {
  onNavigate: (path: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const currentYear = new Date().getFullYear();

  const handleRouteClick = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <footer className="relative z-10 px-[6vw] py-5 sm:py-6 border-t border-[#242321] text-[#96918a] text-xs select-none">
      <div className="max-w-[1180px] mx-auto flex flex-col sm:flex-row justify-between items-center gap-4">
        <div className="flex items-center gap-3">
          <span className="font-display tracking-wide text-[#f4f0e9] font-medium">
            {personalData.name}
          </span>
          <span className="text-[#4a4742]">/</span>
          <span>AI/ML &amp; Software</span>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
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
          <a
            href="/privacy"
            onClick={(e) => handleRouteClick(e, '/privacy')}
            className="hover:text-[#ff4b25] transition-colors"
          >
            Privacy
          </a>
          <a
            href="/terms"
            onClick={(e) => handleRouteClick(e, '/terms')}
            className="hover:text-[#ff4b25] transition-colors"
          >
            Terms
          </a>
          <span className="index-label text-[#6e6a64]">&copy; {currentYear}</span>
        </div>
      </div>
    </footer>
  );
};
