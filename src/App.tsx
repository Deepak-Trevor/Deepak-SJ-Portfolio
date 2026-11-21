import React from 'react';
import { NoiseOverlay } from './components/common/NoiseOverlay';
import { CustomCursor } from './components/common/CustomCursor';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { HeroSection } from './sections/HeroSection';
import { MarqueeSection } from './sections/MarqueeSection';
import { WorkSection } from './sections/WorkSection';
import { ToolkitSection } from './sections/ToolkitSection';
import { AboutSection } from './sections/AboutSection';
import { ContactSection } from './sections/ContactSection';

export const App: React.FC = () => {
  return (
    <div className="relative min-h-screen bg-[#050505] text-[#f4f0e9]">
      {/* Visual Ambiance Overlays */}
      <NoiseOverlay />
      <CustomCursor />

      {/* Global Navigation */}
      <Navbar />

      {/* Main Content Sections */}
      <main id="top">
        <HeroSection />
        <MarqueeSection />
        <WorkSection />
        <ToolkitSection />
        <AboutSection />
        <ContactSection />
      </main>

      {/* Global Footer */}
      <Footer />
    </div>
  );
};

export default App;
