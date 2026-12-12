import React from 'react';
import { Clock, Headphones, MapPin, Navigation } from 'lucide-react';
import { STUDIO_CONFIG } from '../data/mehndiData';

interface StudioLocationProps {
  onOpenHelpDesk: () => void;
}

export const StudioLocation: React.FC<StudioLocationProps> = ({ onOpenHelpDesk }) => {
  return (
    <section id="studio" className="relative z-10 py-14 sm:py-20 bg-white/75">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto space-y-2.5 mb-10">
          <p className="text-xs sm:text-sm font-bold text-[#B8860B]">
            Birpara Studio &amp; Hours <span aria-hidden="true" className="mx-1.5 text-[#D4AF37]">·</span> Open All 7 Days
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1C1608] [text-wrap:balance]">
            Visit Our Studio in Birpara
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Studio Card (5 Cols — zero visible phone digits) */}
          <div className="lg:col-span-5 rounded-2xl border border-[#D4AF37]/50 bg-white p-6 sm:p-7 flex flex-col justify-between space-y-6 shadow-[0_8px_28px_rgba(212,175,55,0.1)]">
            <div className="space-y-5">
              <div className="flex items-center gap-3.5 border-b border-[#D4AF37]/25 pb-4">
                <img
                  src={STUDIO_CONFIG.logoSrc}
                  alt="Mehandi By Amity & Krity emblem"
                  referrerPolicy="no-referrer"
                  className="h-12 w-12 rounded-full object-cover border-2 border-[#D4AF37] shrink-0"
                />
                <div>
                  <h3 className="font-serif text-lg font-bold text-[#1C1608]">
                    {STUDIO_CONFIG.brandName}
                  </h3>
                  <p className="text-xs font-semibold text-[#B8860B]">Women-Owned Mehndi Studio · Birpara</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-[#D4AF37] shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#B8860B]">
                    Studio Address
                  </p>
                  <p className="text-sm text-[#1C1608] mt-1 leading-relaxed">
                    {STUDIO_CONFIG.address}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="h-5 w-5 text-[#D4AF37] shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#B8860B]">
                    Opening Hours
                  </p>
                  <p className="text-sm text-[#1C1608] mt-1 tabular-nums">{STUDIO_CONFIG.hours}</p>
                  <p className="text-xs text-[#4A4230] mt-0.5">
                    Prior &amp; Online Appointments Required
                  </p>
                </div>
              </div>

              <p className="border-t border-[#D4AF37]/25 pt-3.5 text-xs text-[#4A4230] leading-relaxed">
                Free Onsite &amp; Street Parking <span aria-hidden="true" className="text-[#D4AF37]">·</span> Mobile NFC / UPI &amp; Cash{' '}
                <span aria-hidden="true" className="text-[#D4AF37]">·</span> Special Discounts for Kids
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-2.5">
              <a
                href={STUDIO_CONFIG.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-gradient-to-r from-[#F5C518] via-[#E5B82E] to-[#D4AF37] px-4 py-3 text-xs sm:text-sm font-bold text-[#1C1608] hover:brightness-105 transition-all"
              >
                <Navigation className="h-4 w-4" />
                <span>Open in Maps</span>
              </a>

              <button
                type="button"
                onClick={onOpenHelpDesk}
                className="flex-1 inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-[#D4AF37] bg-[#FFFDF5] px-4 py-3 text-xs sm:text-sm font-semibold text-[#1C1608] hover:bg-[#FEF9E7] transition-colors cursor-pointer"
              >
                <Headphones className="h-4 w-4 text-[#B8860B]" />
                <span>Contact Help Desk</span>
              </button>
            </div>
          </div>

          {/* Interactive Google Maps Embed (7 Cols) */}
          <div className="lg:col-span-7 rounded-2xl overflow-hidden border-2 border-[#D4AF37]/50 bg-[#FFFDF5] min-h-[360px] shadow-[0_8px_28px_rgba(212,175,55,0.1)]">
            <iframe
              title="Mehandi By Amity & Krity - Birpara Tea Garden Map"
              src={STUDIO_CONFIG.mapsEmbedUrl}
              className="h-full w-full min-h-[360px] border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  );
};
