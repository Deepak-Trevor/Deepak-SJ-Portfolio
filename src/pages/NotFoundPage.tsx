import React from 'react';
import { ArrowLeft } from 'lucide-react';

interface NotFoundPageProps {
  onNavigate: (path: string) => void;
}

export const NotFoundPage: React.FC<NotFoundPageProps> = ({ onNavigate }) => {
  const handleHome = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    onNavigate('/');
  };

  return (
    <main className="relative z-10 min-h-[calc(100svh-80px)] flex items-center justify-center px-[6vw] pt-24 pb-16">
      <div className="max-w-[560px] w-full text-center">
        <span className="index-label text-[#ff4b25]">404 / Page Not Found</span>

        <h1 className="mt-4 font-display font-semibold text-4xl sm:text-5xl md:text-6xl tracking-[-0.03em] text-[#f4f0e9]">
          Route not found
        </h1>

        <p className="mt-4 text-sm sm:text-base text-[#96918a] leading-[1.7]">
          The page you requested does not exist or may have been moved. Return to the main portfolio to explore all five chapters.
        </p>

        <div className="mt-8 flex justify-center">
          <a
            href="/"
            onClick={handleHome}
            className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-[#ff4b25] text-white text-sm font-medium hover:bg-[#ff542b] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff4b25]"
          >
            <ArrowLeft size={16} />
            <span>Return to portfolio</span>
          </a>
        </div>
      </div>
    </main>
  );
};
