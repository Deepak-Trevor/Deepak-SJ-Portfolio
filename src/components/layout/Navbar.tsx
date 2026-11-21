import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';

interface NavItem {
  label: string;
  href: string;
}

const navItems: NavItem[] = [
  { label: 'WORK', href: '#work' },
  { label: 'ABOUT', href: '#about' },
  { label: 'CONTACT', href: '#contact' },
];

export const Navbar: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const toggleMenu = () => setMobileMenuOpen(prev => !prev);
  const closeMenu = () => setMobileMenuOpen(false);

  return (
    <>
      <header className="fixed z-50 left-0 right-0 top-0 h-[72px] px-[5vw] flex justify-between items-center mix-blend-difference">
        <a
          href="#top"
          className="mono text-white text-[11px] tracking-widest font-semibold hover:text-[#ff4b25] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff4b25]"
          aria-label="Deepak S J - Home"
        >
          DEEPAK S J
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-7 mono text-[11px]" aria-label="Main Navigation">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="text-[#f4f0e9] hover:text-[#ff4b25] transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#ff4b25]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Mobile Hamburger Button */}
        <button
          type="button"
          onClick={toggleMenu}
          className="md:hidden flex items-center justify-center w-10 h-10 text-white rounded-lg hover:text-[#ff4b25] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff4b25]"
          aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileMenuOpen}
        >
          {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </header>

      {/* Mobile Drawer Overlay */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-40 bg-[#050505]/95 backdrop-blur-md md:hidden flex flex-col justify-center items-center px-8 transition-opacity"
          aria-modal="true"
          role="dialog"
        >
          <nav className="flex flex-col items-center gap-8 mono text-lg">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={closeMenu}
                className="text-[#f4f0e9] hover:text-[#ff4b25] tracking-widest text-xl transition-colors py-2"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </>
  );
};
