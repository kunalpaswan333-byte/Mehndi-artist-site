import React from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import { MEHNDI_STYLES, MehndiStyleItem } from '../data/mehndiData';
import { MehndiMotifSvg } from './MehndiArtwork';

interface StylesSectionProps {
  onSelectStyle: (styleName: string) => void;
}

export const StylesSection: React.FC<StylesSectionProps> = ({ onSelectStyle }) => {
  return (
    <section id="styles" className="relative z-10 py-14 sm:py-20 border-b border-[#D4AF37]/30 bg-white/75">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-2.5 mb-10">
          <p className="text-xs sm:text-sm font-bold text-[#B8860B]">
            Our Signature Services <span aria-hidden="true" className="mx-1.5 text-[#D4AF37]">·</span> Select Any Style to Book
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1C1608] [text-wrap:balance]">
            7 Signature Mehndi Styles
          </h2>
          <p className="text-sm text-[#4A4230]">
            Choose your preferred Mehndi design below. Clicking any style automatically pre-selects it in the booking form.
          </p>
        </div>

        {/* Pure White & Royal Gold Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {MEHNDI_STYLES.map((style: MehndiStyleItem) => (
            <article
              key={style.id}
              className="rounded-2xl border border-[#D4AF37]/45 bg-white hover:border-[#B8860B] transition-all flex flex-col justify-between overflow-hidden shadow-[0_6px_24px_rgba(212,175,55,0.09)]"
            >
              <div>
                <div className="h-36 bg-gradient-to-b from-[#FFFDF5] to-white border-b border-[#D4AF37]/25 p-5 flex items-center justify-center text-[#C9971A]">
                  <MehndiMotifSvg motif={style.id} className="w-full h-28" />
                </div>

                <div className="p-5 space-y-2">
                  <p className="text-xs font-bold text-[#B8860B] tabular-nums">
                    {style.index} <span aria-hidden="true" className="mx-1 text-[#D4AF37]">·</span> {style.coverage}
                  </p>
                  <h3 className="font-serif text-xl font-bold text-[#1C1608]">
                    {style.name}
                  </h3>
                  <p className="text-xs font-semibold text-[#B8860B]">
                    {style.subtitle} · {style.idealFor}
                  </p>
                  <p className="text-sm text-[#4A4230] leading-relaxed pt-1">
                    {style.description}
                  </p>
                </div>
              </div>

              <div className="px-5 pb-5 pt-2">
                <button
                  type="button"
                  onClick={() => onSelectStyle(style.name)}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-xl border border-[#D4AF37] bg-[#FFFDF5] px-4 py-2.5 text-xs font-bold text-[#1C1608] hover:bg-gradient-to-r hover:from-[#F5C518] hover:to-[#D4AF37] transition-all cursor-pointer"
                >
                  <span>Select &amp; Book</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </article>
          ))}

          {/* Kids Special Discount Card in Luminous Gold & White */}
          <article className="sm:col-span-2 rounded-2xl border-2 border-[#D4AF37] bg-gradient-to-br from-white via-[#FFFDF5] to-[#FEF3C7]/70 p-6 sm:p-7 flex flex-col justify-between gap-5 shadow-[0_8px_28px_rgba(212,175,55,0.16)]">
            <div className="space-y-2.5">
              <div className="flex items-center gap-2 text-xs font-bold text-[#B8860B]">
                <Sparkles className="h-4 w-4 text-[#D4AF37]" />
                <span>Family &amp; Kids Special Offer</span>
              </div>
              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#1C1608]">
                Special Discounts Available for Kids
              </h3>
              <p className="text-sm font-semibold text-[#B8860B]">
                Festive Packages for Children &amp; Family Groups
              </p>
              <p className="text-sm text-[#4A4230] leading-relaxed max-w-xl">
                Enjoy special discounted rates for children and custom family group bookings during weddings, festivals, and family celebrations.
              </p>
            </div>

            <div>
              <button
                type="button"
                onClick={() => onSelectStyle('Kids Special (Discount Offer)')}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#F5C518] via-[#E5B82E] to-[#D4AF37] px-6 py-3 text-xs sm:text-sm font-bold text-[#1C1608] hover:brightness-105 transition-all shadow-[0_4px_14px_rgba(212,175,55,0.28)] cursor-pointer"
              >
                <span>Book Kids Special</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
};
