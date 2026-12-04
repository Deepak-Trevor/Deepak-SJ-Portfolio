import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { personalData } from '../data/personal';

interface LegalPageProps {
  onNavigate: (path: string) => void;
}

export const PrivacyPolicyPage: React.FC<LegalPageProps> = ({ onNavigate }) => {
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
          <span className="index-label text-[#ff4b25]">Legal / Privacy Policy</span>
        </div>

        <h1 className="font-display font-semibold text-3xl sm:text-4xl md:text-5xl tracking-[-0.025em] text-[#f4f0e9]">
          Privacy Policy
        </h1>
        <p className="mt-3 text-sm text-[#96918a]">
          Personal portfolio of {personalData.name}. Last updated: {new Date().getFullYear()}.
        </p>

        <div className="mt-10 space-y-8 text-sm sm:text-[15px] leading-[1.75] text-[#c8c2b8]">
          <section>
            <h2 className="font-display font-medium text-lg text-[#f4f0e9] mb-2">
              1. Overview
            </h2>
            <p>
              This website is a static personal portfolio showcasing software engineering and AI/ML projects by {personalData.name}. It does not include user accounts, login systems, or server-side contact forms.
            </p>
          </section>

          <section>
            <h2 className="font-display font-medium text-lg text-[#f4f0e9] mb-2">
              2. Data Collection, Cookies, and Analytics
            </h2>
            <p>
              This site does not set advertising or tracking cookies, does not run third-party analytics scripts, and does not collect or store personal form submissions on a backend server.
            </p>
          </section>

          <section>
            <h2 className="font-display font-medium text-lg text-[#f4f0e9] mb-2">
              3. Direct Email &amp; External Links
            </h2>
            <p>
              Email links use standard <code className="text-[#f4f0e9]">mailto:</code> links that open your own email client to message{' '}
              <a
                href={`mailto:${personalData.email}`}
                className="text-[#ff4b25] hover:underline"
              >
                {personalData.email}
              </a>
              . External links to LinkedIn, GitHub, and project repositories open in a new tab and are governed by their respective privacy policies.
            </p>
          </section>

          <section>
            <h2 className="font-display font-medium text-lg text-[#f4f0e9] mb-2">
              4. Third-Party Assets &amp; Hosting Logs
            </h2>
            <p>
              Typography stylesheets are loaded from Google Fonts (<code className="text-[#f4f0e9]">fonts.googleapis.com</code> and <code className="text-[#f4f0e9]">fonts.gstatic.com</code>). Standard hosting providers may process basic HTTP request metadata (such as IP address and user agent) temporarily to deliver pages securely.
            </p>
          </section>

          <section>
            <h2 className="font-display font-medium text-lg text-[#f4f0e9] mb-2">
              5. Browser Audio Controls
            </h2>
            <p>
              The optional ambient sound player synthesizes audio locally in your browser using the Web Audio API only after you click play. No audio data is recorded or transmitted.
            </p>
          </section>

          <section>
            <h2 className="font-display font-medium text-lg text-[#f4f0e9] mb-2">
              6. Contact
            </h2>
            <p>
              For any privacy-related questions regarding this portfolio, please reach out directly via{' '}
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
