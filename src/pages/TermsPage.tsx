import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { personalData } from '../data/personal';

interface TermsPageProps {
  onNavigate: (path: string) => void;
}

export const TermsPage: React.FC<TermsPageProps> = ({ onNavigate }) => {
  const handleBack = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    onNavigate('/');
  };

  return (
    <main className="relative z-10 min-h-[calc(100svh-80px)] pt-28 pb-16 px-[6vw]">
      <div className="max-w-[780px] mx-auto">
        <a
          href="/"
          onClick={handleBack}
          className="inline-flex items-center gap-2 text-xs font-medium text-[#96918a] hover:text-[#ff4b25] transition-colors mb-8"
        >
          <ArrowLeft size={14} />
          <span>Back to portfolio</span>
        </a>

        <div className="pb-4 mb-8 border-b border-[#242321]">
          <span className="index-label text-[#ff4b25]">Legal / Terms &amp; Conditions</span>
        </div>

        <h1 className="font-display font-semibold text-3xl sm:text-4xl md:text-5xl tracking-[-0.025em] text-[#f4f0e9]">
          Terms and Conditions
        </h1>
        <p className="mt-3 text-sm text-[#96918a]">
          Personal portfolio of {personalData.name}. Last updated: {new Date().getFullYear()}.
        </p>

        <div className="mt-10 space-y-8 text-sm sm:text-[15px] leading-[1.75] text-[#c8c2b8]">
          <section>
            <h2 className="font-display font-medium text-lg text-[#f4f0e9] mb-2">
              1. Purpose of This Site
            </h2>
            <p>
              This website is a personal portfolio created by {personalData.name} to present software engineering projects, AI/ML work, coursework, and contact information for professional and academic review.
            </p>
          </section>

          <section>
            <h2 className="font-display font-medium text-lg text-[#f4f0e9] mb-2">
              2. Intellectual Property
            </h2>
            <p>
              Original text, visual layouts, custom artwork, and portfolio presentation on this site belong to {personalData.name} unless otherwise noted. Open-source project repositories linked from this site remain governed by their respective repository licenses.
            </p>
          </section>

          <section>
            <h2 className="font-display font-medium text-lg text-[#f4f0e9] mb-2">
              3. Acceptable Use
            </h2>
            <p>
              You may browse, reference, and share links to this portfolio for recruitment, collaboration, or personal review. You agree not to misrepresent the work presented here as your own or attempt to disrupt site availability.
            </p>
          </section>

          <section>
            <h2 className="font-display font-medium text-lg text-[#f4f0e9] mb-2">
              4. External Links &amp; Accuracy
            </h2>
            <p>
              This portfolio links to external platforms such as GitHub and LinkedIn. {personalData.name} is not responsible for the content or availability of external websites. Project descriptions and details are provided on an informational basis and may be updated over time.
            </p>
          </section>

          <section>
            <h2 className="font-display font-medium text-lg text-[#f4f0e9] mb-2">
              5. Contact
            </h2>
            <p>
              Questions about these terms or any project listed on this portfolio can be directed to{' '}
              <a
                href={`mailto:${personalData.email}`}
                className="text-[#ff4b25] hover:underline"
              >
                {personalData.email}
              </a>
              .
            </p>
          </section>
        </div>
      </div>
    </main>
  );
};
