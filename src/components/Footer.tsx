import React from 'react';
import { STUDIO_CONFIG } from '../data/mehndiData';

interface FooterProps {
  onOpenHelpDesk: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenHelpDesk }) => {
  const year = new Date().getFullYear();

  return (
    <footer className="relative z-10 border-t border-[#D4AF37]/35 bg-[#FFFDF5] text-[#4A4230] py-8">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-5 text-center md:text-left">
        <div className="flex items-center gap-3">
          <img
            src={STUDIO_CONFIG.logoSrc}
            alt="Mehandi By Amity & Krity logo"
            referrerPolicy="no-referrer"
            className="h-10 w-10 rounded-full object-cover border-2 border-[#D4AF37] shrink-0"
          />
          <div>
            <p className="font-serif text-base font-bold text-[#1C1608]">
              {STUDIO_CONFIG.brandName}
            </p>
            <p className="text-xs text-[#4A4230] mt-0.5">
              Birpara Tea Garden, Birpara, West Bengal 735204 · Open Daily 10 AM – 8 PM
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-5 text-xs font-semibold">
          <a href="#book-now" className="text-[#B8860B] hover:text-[#1C1608] transition-colors">
            Book Now
          </a>
          <button
            type="button"
            onClick={onOpenHelpDesk}
            className="text-[#4A4230] hover:text-[#B8860B] transition-colors cursor-pointer"
          >
            Help Desk
          </button>
          <a
            href={STUDIO_CONFIG.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#4A4230] hover:text-[#B8860B] transition-colors"
          >
            Directions
          </a>
        </div>

        <p className="text-xs text-[#4A4230] tabular-nums">
          &copy; {year} {STUDIO_CONFIG.brandName}
        </p>
      </div>
    </footer>
  );
};
