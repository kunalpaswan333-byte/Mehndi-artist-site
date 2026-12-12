import React, { useEffect, useMemo, useState } from 'react';
import { CheckCircle2, MapPin, MessageCircle } from 'lucide-react';
import { STUDIO_CONFIG, WIZARD_STYLE_OPTIONS } from '../data/mehndiData';
import { LocationMapModal, SelectedMapLocation } from './LocationMapModal';

interface SimpleBookingFormProps {
  preselectedStyle?: { style: string; triggerId: number } | null;
  mapsAvailable?: boolean;
}

export const SimpleBookingForm: React.FC<SimpleBookingFormProps> = ({
  preselectedStyle,
  mapsAvailable = false,
}) => {
  const todayStr = useMemo(() => new Date().toISOString().split('T')[0], []);

  const [customerName, setCustomerName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [location, setLocation] = useState('');
  const [pinnedLocation, setPinnedLocation] = useState<SelectedMapLocation | null>(null);
  const [mapModalOpen, setMapModalOpen] = useState(false);

  const [mehndiStyle, setMehndiStyle] = useState('Bridal Mehndi');
  const [eventDate, setEventDate] = useState(todayStr);
  const [submittedUrl, setSubmittedUrl] = useState('');

  const [errors, setErrors] = useState<{
    name?: string;
    phone?: string;
    location?: string;
  }>({});

  useEffect(() => {
    if (preselectedStyle) {
      setMehndiStyle(preselectedStyle.style);
    }
  }, [preselectedStyle]);

  const handleConfirmMapLocation = (loc: SelectedMapLocation) => {
    setLocation(loc.address);
    setPinnedLocation(loc);
    if (errors.location) {
      setErrors((prev) => ({ ...prev, location: undefined }));
    }
  };

  const handleBookNow = (e: React.FormEvent) => {
    e.preventDefault();

    const nextErrors: { name?: string; phone?: string; location?: string } = {};
    if (!customerName.trim()) {
      nextErrors.name = 'Please enter your full name.';
    }
    if (!phoneNumber.trim() || phoneNumber.replace(/\D/g, '').length < 10) {
      nextErrors.phone = 'Please enter a valid 10-digit phone number.';
    }
    if (!location.trim()) {
      nextErrors.location = 'Please enter your location or select it on the map.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setSubmittedUrl('');
      return;
    }

    setErrors({});

    const messageLines = [
      '*MEHNDI APPOINTMENT REQUEST*',
      `Studio: ${STUDIO_CONFIG.brandName}`,
      '----------------------',
      `Name: ${customerName.trim()}`,
      `Phone: ${phoneNumber.trim()}`,
      `Location: ${location.trim()}`,
    ];

    if (pinnedLocation && pinnedLocation.address === location.trim()) {
      messageLines.push(
        `Map Pin: https://maps.google.com/?q=${pinnedLocation.lat.toFixed(6)},${pinnedLocation.lng.toFixed(6)}`
      );
    }

    messageLines.push(
      `Mehndi Style: ${mehndiStyle}`,
      `Date: ${eventDate || 'Flexible'}`,
      '----------------------',
      'Hello, I would like to book this Mehndi appointment. Please confirm availability.'
    );

    const whatsappUrl = `https://wa.me/${STUDIO_CONFIG.whatsappBookingNumber}?text=${encodeURIComponent(
      messageLines.join('\n')
    )}`;

    setSubmittedUrl(whatsappUrl);

    const anchor = document.createElement('a');
    anchor.href = whatsappUrl;
    anchor.target = '_blank';
    anchor.rel = 'noopener noreferrer';
    anchor.click();
  };

  return (
    <section
      id="book-now"
      className="relative z-10 py-14 sm:py-20 border-b border-[#D4AF37]/30 bg-gradient-to-b from-white via-[#FFFDF5] to-white"
    >
      <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-2.5 mb-8">
          <p className="text-xs sm:text-sm font-bold text-[#B8860B]">
            Quick Appointment Booking <span aria-hidden="true" className="mx-1.5 text-[#D4AF37]">·</span> Direct WhatsApp
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1C1608] [text-wrap:balance]">
            Book Your Mehndi Appointment
          </h2>
          <p className="text-sm text-[#4A4230]">
            Enter your name, phone number, and location (or pick directly from Google Maps) to send your booking request on WhatsApp.
          </p>
        </div>

        <form
          onSubmit={handleBookNow}
          noValidate
          className="rounded-2xl border-2 border-[#D4AF37]/65 bg-white p-6 sm:p-8 shadow-[0_14px_40px_rgba(212,175,55,0.14)] space-y-5"
        >
          {/* 1. Customer Name */}
          <div>
            <label htmlFor="booking-name" className="block text-xs font-bold uppercase tracking-wider text-[#B8860B] mb-1.5">
              1. Customer Name *
            </label>
            <input
              id="booking-name"
              type="text"
              required
              value={customerName}
              onChange={(e) => {
                setCustomerName(e.target.value);
                if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
              }}
              placeholder="Enter your full name (e.g., Priya Sharma)"
              className={`w-full rounded-xl border bg-[#FFFDF7] px-4 py-3 text-sm text-[#1C1608] placeholder:text-[#4A4230]/50 focus:bg-white focus:outline-none ${
                errors.name ? 'border-red-500' : 'border-[#D4AF37]/45 focus:border-[#B8860B]'
              }`}
            />
            {errors.name && (
              <p role="alert" className="mt-1.5 text-xs font-medium text-red-600">
                {errors.name}
              </p>
            )}
          </div>

          {/* 2. Phone Number */}
          <div>
            <label htmlFor="booking-phone" className="block text-xs font-bold uppercase tracking-wider text-[#B8860B] mb-1.5">
              2. Phone Number *
            </label>
            <input
              id="booking-phone"
              type="tel"
              inputMode="tel"
              required
              value={phoneNumber}
              onChange={(e) => {
                setPhoneNumber(e.target.value);
                if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
              }}
              placeholder="Enter your 10-digit mobile number"
              className={`w-full rounded-xl border bg-[#FFFDF7] px-4 py-3 text-sm text-[#1C1608] placeholder:text-[#4A4230]/50 focus:bg-white focus:outline-none tabular-nums ${
                errors.phone ? 'border-red-500' : 'border-[#D4AF37]/45 focus:border-[#B8860B]'
              }`}
            />
            {errors.phone && (
              <p role="alert" className="mt-1.5 text-xs font-medium text-red-600">
                {errors.phone}
              </p>
            )}
          </div>

          {/* 3. Location + Interactive Map Option */}
          <div>
            <div className="flex items-center justify-between gap-2 mb-1.5">
              <label htmlFor="booking-location" className="block text-xs font-bold uppercase tracking-wider text-[#B8860B]">
                3. Location *
              </label>
              {pinnedLocation && pinnedLocation.address === location.trim() && (
                <span className="text-[11px] font-semibold text-emerald-700">
                  Location pinned on map
                </span>
              )}
            </div>

            <div className="flex flex-col sm:flex-row gap-2.5">
              <input
                id="booking-location"
                type="text"
                required
                value={location}
                onChange={(e) => {
                  setLocation(e.target.value);
                  if (errors.location) setErrors((prev) => ({ ...prev, location: undefined }));
                }}
                placeholder="Enter your area or select on the map"
                className={`flex-1 rounded-xl border bg-[#FFFDF7] px-4 py-3 text-sm text-[#1C1608] placeholder:text-[#4A4230]/50 focus:bg-white focus:outline-none ${
                  errors.location ? 'border-red-500' : 'border-[#D4AF37]/45 focus:border-[#B8860B]'
                }`}
              />

              {mapsAvailable && (
                <button
                  type="button"
                  onClick={() => setMapModalOpen(true)}
                  className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-[#D4AF37] bg-[#FFFDF5] px-4 py-3 text-xs sm:text-sm font-bold text-[#1C1608] hover:bg-[#FEF9E7] transition-colors cursor-pointer shrink-0"
                >
                  <MapPin className="h-4 w-4 text-[#B8860B]" />
                  <span>{pinnedLocation ? 'Change Map Pin' : 'Select on Map'}</span>
                </button>
              )}
            </div>

            {errors.location && (
              <p role="alert" className="mt-1.5 text-xs font-medium text-red-600">
                {errors.location}
              </p>
            )}
          </div>

          {/* 4. Optional Mehndi Style & Date */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
            <div>
              <label htmlFor="booking-style" className="block text-xs font-bold uppercase tracking-wider text-[#B8860B] mb-1.5">
                Mehndi Style
              </label>
              <select
                id="booking-style"
                value={mehndiStyle}
                onChange={(e) => setMehndiStyle(e.target.value)}
                className="w-full rounded-xl border border-[#D4AF37]/45 bg-[#FFFDF7] px-4 py-3 text-sm text-[#1C1608] focus:border-[#B8860B] focus:bg-white focus:outline-none"
              >
                {WIZARD_STYLE_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="booking-date" className="block text-xs font-bold uppercase tracking-wider text-[#B8860B] mb-1.5">
                Preferred Date (Optional)
              </label>
              <input
                id="booking-date"
                type="date"
                min={todayStr}
                value={eventDate}
                onChange={(e) => setEventDate(e.target.value)}
                className="w-full rounded-xl border border-[#D4AF37]/45 bg-[#FFFDF7] px-4 py-3 text-sm text-[#1C1608] focus:border-[#B8860B] focus:bg-white focus:outline-none tabular-nums"
              />
            </div>
          </div>

          {/* Primary Royal Gold Book Now Button */}
          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-[#F5C518] via-[#E5B82E] to-[#D4AF37] px-6 py-4 text-sm sm:text-base font-bold text-[#1C1608] hover:brightness-105 transition-all shadow-[0_8px_24px_rgba(212,175,55,0.3)] cursor-pointer"
          >
            <MessageCircle className="h-5 w-5" />
            <span>Book Now on WhatsApp</span>
          </button>

          {/* Direct Confirmation Banner if browser blocks popup */}
          {submittedUrl && (
            <div
              role="status"
              className="rounded-xl border border-emerald-600/30 bg-emerald-50 p-4 text-xs sm:text-sm text-emerald-900 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
            >
              <div className="flex items-center gap-2 font-medium">
                <CheckCircle2 className="h-4 w-4 text-emerald-700 shrink-0" />
                <span>Your booking details are ready to send.</span>
              </div>
              <a
                href={submittedUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-lg bg-emerald-700 px-4 py-2 text-xs font-bold text-white hover:bg-emerald-800 transition-colors whitespace-nowrap"
              >
                Open WhatsApp Chat
              </a>
            </div>
          )}
        </form>
      </div>

      {mapsAvailable && (
        <LocationMapModal
          isOpen={mapModalOpen}
          initialLocation={pinnedLocation}
          onClose={() => setMapModalOpen(false)}
          onConfirmLocation={handleConfirmMapLocation}
        />
      )}
    </section>
  );
};
