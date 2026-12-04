import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';

interface NavItem {
  label: string;
  href: string;
}

const navItems: NavItem[] = [
  { label: 'About', href: '#about' },
  { label: 'Work', href: '#work' },
  { label: 'Credentials', href: '#credentials' },
  { label: 'Contact', href: '#contact' },
];

interface NavbarProps {
  currentPath: string;
  onNavigate: (path: string, hash?: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentPath, onNavigate }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const toggleMenu = () => setMobileMenuOpen((prev) => !prev);
  const closeMenu = () => setMobileMenuOpen(false);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  const handleBrandClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    closeMenu();
    onNavigate('/', '#intro');
  };

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, hash: string) => {
    e.preventDefault();
    closeMenu();
    if (currentPath !== '/') {
      onNavigate('/', hash);
      return;
    }
    const target = document.getElementById(hash.slice(1));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header className="fixed z-50 left-0 right-0 top-0 h-[72px] px-[6vw] flex justify-between items-center bg-[#050505]/70 backdrop-blur-md border-b border-[#242321]/60">
        <a
          href="/"
          onClick={handleBrandClick}
          className="font-display text-sm font-medium tracking-[0.04em] text-[#f4f0e9] hover:text-[#ff4b25] transition-colors"
        >
          Portfolio
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8 text-[13px] font-medium" aria-label="Main Navigation">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={`/${item.href}`}
              onClick={(e) => handleNavClick(e, item.href)}
              className="text-[#96918a] hover:text-[#f4f0e9] transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Mobile Hamburger Button */}
        <button
          type="button"
          onClick={toggleMenu}
          className="md:hidden flex items-center justify-center w-10 h-10 text-[#f4f0e9] rounded-lg hover:text-[#ff4b25] transition-colors"
          aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileMenuOpen}
        >
          {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </header>

      {/* Mobile Drawer Overlay */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-40 bg-[#050505]/95 backdrop-blur-md md:hidden flex flex-col justify-center items-center px-8"
          aria-modal="true"
          role="dialog"
          aria-label="Mobile navigation"
        >
          <nav className="flex flex-col items-center gap-7 font-display text-2xl">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={`/${item.href}`}
                onClick={(e) => handleNavClick(e, item.href)}
                className="text-[#f4f0e9] hover:text-[#ff4b25] transition-colors py-1"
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
