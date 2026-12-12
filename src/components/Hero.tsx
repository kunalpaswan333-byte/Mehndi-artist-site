import React from 'react';
import { ArrowDown, Headphones } from 'lucide-react';
import { STUDIO_CONFIG } from '../data/mehndiData';

interface HeroProps {
  onOpenHelpDesk: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenHelpDesk }) => {
  return (
    <section id="home" className="relative z-10 border-b border-[#D4AF37]/30 bg-white/60">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 pt-12 pb-16 sm:pt-16 sm:pb-20 text-center">
        {/* Logo on Top, Brand Name Directly Below */}
        <div className="flex flex-col items-center space-y-5">
          <div className="h-36 w-36 sm:h-44 sm:w-44 rounded-full p-1.5 bg-gradient-to-tr from-[#B8860B] via-[#F5C518] to-[#D4AF37] shadow-[0_12px_36px_rgba(212,175,55,0.32)]">
            <img
              src={STUDIO_CONFIG.logoSrc}
              alt="Mehandi By Amity & Krity Official Logo"
              referrerPolicy="no-referrer"
              className="h-full w-full rounded-full object-cover bg-white"
            />
          </div>

          <div className="space-y-2">
            <h1 className="font-serif text-[clamp(2.2rem,4.5vw,3.65rem)] font-bold tracking-tight text-[#1C1608] leading-[1.12] [text-wrap:balance]">
              {STUDIO_CONFIG.brandName}
            </h1>
            <p className="text-xs sm:text-sm font-bold tracking-wide text-[#B8860B]">
              Birpara, West Bengal <span aria-hidden="true" className="mx-2 text-[#D4AF37]">·</span> Royal Bridal &amp; Designer Mehndi Studio
            </p>
          </div>
        </div>

        {/* Simple Formal English Intro */}
        <div className="mx-auto mt-6 max-w-2xl space-y-3">
          <p className="font-serif italic text-lg sm:text-xl text-[#4A4230]">
            “Every design is crafted with precision, hygiene, and timeless elegance.”
          </p>
          <p className="text-sm sm:text-base text-[#4A4230] leading-relaxed">
            Whether you are booking for a wedding, engagement, festival, or family celebration, choose your preferred Mehndi style, enter your name, phone number, and location below, and confirm directly on WhatsApp.
          </p>
        </div>

        {/* Royal Gold Primary Button + White & Gold Secondary Button */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3.5">
          <a
            href="#book-now"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-gradient-to-r from-[#F5C518] via-[#E5B82E] to-[#D4AF37] px-8 py-3.5 text-sm font-bold text-[#1C1608] hover:brightness-105 transition-all shadow-[0_8px_24px_rgba(212,175,55,0.32)]"
          >
            <span>Book Now on WhatsApp</span>
            <ArrowDown className="h-4 w-4" />
          </a>

          <a
            href="#styles"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl border-2 border-[#D4AF37] bg-white px-7 py-3.5 text-sm font-semibold text-[#1C1608] hover:bg-[#FFFDF5] transition-colors"
          >
            <span>View 7 Mehndi Styles</span>
          </a>
        </div>

        {/* Clean Help Desk Trigger */}
        <div className="mt-6 flex items-center justify-center text-xs sm:text-sm text-[#4A4230]">
          <button
            type="button"
            onClick={onOpenHelpDesk}
            className="inline-flex items-center gap-1.5 font-semibold text-[#B8860B] hover:text-[#1C1608] transition-colors cursor-pointer"
          >
            <Headphones className="h-3.5 w-3.5" />
            <span>Need Assistance? Contact Studio Help Desk</span>
          </button>
        </div>

        {/* Clean White & Gold Highlights Row */}
        <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-3.5 text-left">
          <div className="rounded-xl border border-[#D4AF37]/45 bg-white/95 p-4 shadow-[0_4px_16px_rgba(212,175,55,0.08)]">
            <p className="text-sm font-bold text-[#B8860B]">Women-Owned</p>
            <p className="text-xs text-[#4A4230] mt-1">Safe and welcoming Birpara studio</p>
          </div>
          <div className="rounded-xl border border-[#D4AF37]/45 bg-white/95 p-4 shadow-[0_4px_16px_rgba(212,175,55,0.08)]">
            <p className="text-sm font-bold text-[#B8860B]">100% Organic Henna</p>
            <p className="text-xs text-[#4A4230] mt-1">Rich, natural dark-mahogany stain</p>
          </div>
          <div className="rounded-xl border border-[#D4AF37]/45 bg-white/95 p-4 shadow-[0_4px_16px_rgba(212,175,55,0.08)]">
            <p className="text-sm font-bold text-[#B8860B]">Kids Discounts</p>
            <p className="text-xs text-[#4A4230] mt-1">Special festive rates for children</p>
          </div>
          <div className="rounded-xl border border-[#D4AF37]/45 bg-white/95 p-4 shadow-[0_4px_16px_rgba(212,175,55,0.08)]">
            <p className="text-sm font-bold text-[#B8860B]">Open Daily</p>
            <p className="text-xs text-[#4A4230] mt-1 tabular-nums">10:00 AM – 8:00 PM</p>
          </div>
        </div>
      </div>
    </section>
  );
};
