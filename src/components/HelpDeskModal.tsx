import React, { useEffect } from 'react';
import { Headphones, MessageCircle, PhoneCall, X } from 'lucide-react';
import { STUDIO_CONFIG } from '../data/mehndiData';

interface HelpDeskModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const HelpDeskModal: React.FC<HelpDeskModalProps> = ({ isOpen, onClose }) => {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="helpdesk-modal-title"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/35 backdrop-blur-sm p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md rounded-2xl border-2 border-[#D4AF37] bg-white p-6 sm:p-7 text-[#1C1608] shadow-[0_20px_50px_rgba(212,175,55,0.25)] space-y-5"
      >
        <div className="flex items-center justify-between border-b border-[#D4AF37]/25 pb-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#F5C518] to-[#D4AF37] text-[#1C1608]">
              <Headphones className="h-5 w-5" />
            </div>
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#B8860B]">
                Official Support
              </p>
              <h3 id="helpdesk-modal-title" className="font-serif text-xl font-bold text-[#1C1608]">
                Studio Help Desk
              </h3>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close Help Desk"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#D4AF37]/40 bg-[#FFFDF5] text-[#4A4230] hover:border-[#B8860B] hover:text-[#1C1608] transition-colors cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <p className="text-sm text-[#4A4230] leading-relaxed">
          For quick assistance with bridal packages, group bookings, kids discounts, or directions to our Birpara studio, please connect with our Help Desk coordinator (10:00 AM – 8:00 PM).
        </p>

        <div className="space-y-3">
          <a
            href={STUDIO_CONFIG.helpdeskTelUri}
            className="w-full inline-flex items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-[#F5C518] via-[#E5B82E] to-[#D4AF37] px-5 py-3.5 text-sm font-bold text-[#1C1608] hover:brightness-105 transition-all"
          >
            <PhoneCall className="h-4 w-4" />
            <span>Direct Call Help Desk</span>
          </a>

          <a
            href={STUDIO_CONFIG.helpdeskWhatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full inline-flex items-center justify-center gap-2.5 rounded-xl border-2 border-[#D4AF37] bg-[#FFFDF5] px-5 py-3.5 text-sm font-bold text-[#1C1608] hover:bg-[#FEF9E7] transition-colors"
          >
            <MessageCircle className="h-4 w-4 text-[#B8860B]" />
            <span>Chat with Help Desk on WhatsApp</span>
          </a>
        </div>

        <p className="text-center text-xs text-[#4A4230]">
          Private direct coordinator line · Confidential studio support
        </p>
      </div>
    </div>
  );
};
