import React, { useCallback, useEffect, useLayoutEffect, useState } from 'react';
import { NoiseOverlay } from './components/common/NoiseOverlay';
import { SpatialAtmosphere } from './components/scene/SpatialAtmosphere';
import { Navbar } from './components/layout/Navbar';
import { ChapterRail } from './components/navigation/ChapterRail';
import { AmbientAudioPlayer } from './components/audio/AmbientAudioPlayer';
import { Footer } from './components/layout/Footer';
import { HeroSection } from './sections/HeroSection';
import { AboutSection } from './sections/AboutSection';
import { WorkSection } from './sections/WorkSection';
import { CredentialsSection } from './sections/CredentialsSection';
import { ContactSection } from './sections/ContactSection';
import { PrivacyPolicyPage } from './pages/PrivacyPolicyPage';
import { TermsPage } from './pages/TermsPage';
import { NotFoundPage } from './pages/NotFoundPage';

const normalizePath = (pathname: string): string => {
  if (!pathname || pathname === '/') return '/';
  return pathname.replace(/\/+$/, '') || '/';
};

const routeMeta: Record<string, { title: string; description: string }> = {
  '/': {
    title: 'Deepak S J | AI/ML & Software Portfolio',
    description:
      'Portfolio of Deepak S J, AI/ML Intern and Software Developer building intelligent applications, computer vision systems, and practical software.',
  },
  '/privacy': {
    title: 'Privacy Policy | Deepak S J',
    description:
      'Privacy Policy for the personal portfolio of Deepak S J, detailing data, cookie, and third-party asset practices.',
  },
  '/terms': {
    title: 'Terms and Conditions | Deepak S J',
    description:
      'Terms and Conditions for browsing and reviewing the personal portfolio of Deepak S J.',
  },
};

export const App: React.FC = () => {
  const [currentPath, setCurrentPath] = useState<string>(() =>
    normalizePath(window.location.pathname)
  );

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(normalizePath(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    const meta = routeMeta[currentPath] ?? {
      title: '404 Page Not Found | Deepak S J',
      description: 'The requested page could not be found on Deepak S J’s portfolio.',
    };
    document.title = meta.title;
    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) {
      descEl.setAttribute('content', meta.description);
    }
  }, [currentPath]);

  const navigate = useCallback(
    (path: string, hash?: string) => {
      const normalized = normalizePath(path);
      const nextUrl = hash ? `${normalized}${hash}` : normalized;
      if (normalized !== currentPath || window.location.hash !== (hash || '')) {
        window.history.pushState(null, '', nextUrl);
        setCurrentPath(normalized);
      }

      if (hash) {
        requestAnimationFrame(() => {
          const target = document.getElementById(hash.slice(1));
          if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
          } else {
            window.scrollTo({ top: 0, behavior: 'auto' });
          }
        });
      } else {
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
    },
    [currentPath]
  );

  useLayoutEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }

    if (currentPath !== '/') {
      window.scrollTo(0, 0);
      return;
    }

    const hash = window.location.hash;
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: 'auto' });
        return;
      }
    }

    const html = document.documentElement;
    const prevBehavior = html.style.scrollBehavior;
    html.style.scrollBehavior = 'auto';
    window.scrollTo(0, 0);
    html.style.scrollBehavior = prevBehavior;
  }, [currentPath]);

  const isHome = currentPath === '/';
  const isPrivacy = currentPath === '/privacy';
  const isTerms = currentPath === '/terms';

  return (
    <div className="relative min-h-screen bg-[#050505] text-[#f4f0e9]">
      {/* Restrained Scroll-Linked 3D Background Atmosphere */}
      {isHome && <SpatialAtmosphere />}
      <NoiseOverlay />

      {/* Navigation & Audio */}
      <Navbar currentPath={currentPath} onNavigate={navigate} />
      {isHome && <ChapterRail />}
      {isHome && <AmbientAudioPlayer />}

      {/* Route Content */}
      {isHome && (
        <main>
          <HeroSection />
          <AboutSection />
          <WorkSection />
          <CredentialsSection />
          <ContactSection />
        </main>
      )}
      {isPrivacy && <PrivacyPolicyPage onNavigate={navigate} />}
      {isTerms && <TermsPage onNavigate={navigate} />}
      {!isHome && !isPrivacy && !isTerms && <NotFoundPage onNavigate={navigate} />}

      <Footer onNavigate={navigate} />
    </div>
  );
};

export default App;
