import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { STUDIO_CONFIG } from '../data/mehndiData';

interface NavbarProps {
  onOpenHelpDesk: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenHelpDesk }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { label: 'Home', href: '#home' },
    { label: 'Mehndi Styles', href: '#styles' },
    { label: 'Book Now', href: '#book-now' },
    { label: 'Studio & Map', href: '#studio' },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-[#D4AF37]/35 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 sm:h-20 max-w-6xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single-line Brand Lockup */}
        <a
          href="#home"
          className="flex items-center gap-3 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] rounded-lg"
        >
          <img
            src={STUDIO_CONFIG.logoSrc}
            alt="Mehandi By Amity & Krity logo"
            referrerPolicy="no-referrer"
            className="h-10 w-10 sm:h-11 sm:w-11 rounded-full object-cover border-2 border-[#D4AF37] shrink-0"
          />
          <span className="font-serif text-base sm:text-xl font-semibold tracking-tight text-[#1C1608] whitespace-nowrap">
            {STUDIO_CONFIG.brandName}
          </span>
        </a>

        {/* Zone 2: Clean Single-Line Navigation Links */}
        <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-[#4A4230]" aria-label="Primary Navigation">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent hover:border-[#D4AF37] hover:text-[#B8860B] transition-colors"
            >
              {item.label}
            </a>
          ))}
          <button
            type="button"
            onClick={onOpenHelpDesk}
            className="whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent hover:border-[#D4AF37] hover:text-[#B8860B] transition-colors cursor-pointer"
          >
            Help Desk
          </button>
        </nav>

        {/* Zone 3: Single Primary Royal Gold CTA */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#book-now"
            className="hidden sm:inline-flex items-center justify-center whitespace-nowrap shrink-0 rounded-xl bg-gradient-to-r from-[#F5C518] via-[#E5B82E] to-[#D4AF37] px-5 py-2.5 text-xs sm:text-sm font-bold text-[#1C1608] hover:brightness-105 transition-all shadow-[0_4px_14px_rgba(212,175,55,0.28)]"
          >
            Book Now
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className="md:hidden inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#D4AF37]/50 bg-[#FFFDF5] text-[#B8860B] hover:bg-[#FEF9E7] transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-[#D4AF37]/25 bg-white px-4 py-4 space-y-1">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block rounded-xl px-4 py-3 text-sm font-medium text-[#1C1608] hover:bg-[#FFFDF5] hover:text-[#B8860B] transition-colors"
            >
              {item.label}
            </a>
          ))}
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenHelpDesk();
            }}
            className="block w-full text-left rounded-xl px-4 py-3 text-sm font-semibold text-[#B8860B] hover:bg-[#FFFDF5] transition-colors cursor-pointer"
          >
            Studio Help Desk
          </button>
        </div>
      )}
    </header>
  );
};
