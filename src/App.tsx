import React, { useLayoutEffect } from 'react';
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
import { ReturnPortalSection } from './sections/ReturnPortalSection';

export const App: React.FC = () => {
  useLayoutEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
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
  }, []);

  return (
    <div className="relative min-h-screen bg-[#050505] text-[#f4f0e9]">
      {/* Restrained Scroll-Linked 3D Background Atmosphere */}
      <SpatialAtmosphere />
      <NoiseOverlay />

      {/* Navigation & Audio */}
      <Navbar />
      <ChapterRail />
      <AmbientAudioPlayer />

      {/* Connected 5-Chapter Journey */}
      <main>
        <HeroSection />
        <AboutSection />
        <WorkSection />
        <CredentialsSection />
        <ContactSection />
      </main>

      <Footer />
      <ReturnPortalSection />
    </div>
  );
};

export default App;
