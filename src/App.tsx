/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { APIProvider } from '@vis.gl/react-google-maps';
import { Footer } from './components/Footer';
import { HelpDeskModal } from './components/HelpDeskModal';
import { Hero } from './components/Hero';
import { MehndiBackgroundWatermark } from './components/MehndiBackgroundWatermark';
import { Navbar } from './components/Navbar';
import { SimpleBookingForm } from './components/SimpleBookingForm';
import { StudioLocation } from './components/StudioLocation';
import { StylesSection } from './components/StylesSection';

const GOOGLE_MAPS_API_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined;

export default function App() {
  const [helpDeskOpen, setHelpDeskOpen] = useState(false);
  const [mapsQuotaExceeded, setMapsQuotaExceeded] = useState(false);
  const [preselectedStyle, setPreselectedStyle] = useState<{
    style: string;
    triggerId: number;
  } | null>(null);

  useEffect(() => {
    const handleQuotaExceeded = () => {
      setMapsQuotaExceeded(true);
    };
    window.addEventListener('gmp-quota-exceeded', handleQuotaExceeded);
    return () => {
      window.removeEventListener('gmp-quota-exceeded', handleQuotaExceeded);
    };
  }, []);

  const handleSelectStyle = (styleName: string) => {
    setPreselectedStyle({
      style: styleName,
      triggerId: Date.now(),
    });

    const formEl = document.getElementById('book-now');
    if (formEl) {
      formEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const hasMapsKey = Boolean(GOOGLE_MAPS_API_KEY && GOOGLE_MAPS_API_KEY.trim().length > 0);

  const content = (
    <div className="relative min-h-screen flex flex-col bg-white text-[#1C1608]">
      {mapsQuotaExceeded && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-amber-950 hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}

      <MehndiBackgroundWatermark />

      <Navbar onOpenHelpDesk={() => setHelpDeskOpen(true)} />

      <main className="flex-1">
        <Hero onOpenHelpDesk={() => setHelpDeskOpen(true)} />

        <StylesSection onSelectStyle={handleSelectStyle} />

        <SimpleBookingForm
          preselectedStyle={preselectedStyle}
          mapsAvailable={hasMapsKey}
        />

        <StudioLocation onOpenHelpDesk={() => setHelpDeskOpen(true)} />
      </main>

      <Footer onOpenHelpDesk={() => setHelpDeskOpen(true)} />

      <HelpDeskModal isOpen={helpDeskOpen} onClose={() => setHelpDeskOpen(false)} />
    </div>
  );

  if (!hasMapsKey) {
    return content;
  }

  return (
    <APIProvider
      apiKey={GOOGLE_MAPS_API_KEY!}
      libraries={['places', 'marker', 'geocoding']}
      language="en"
      region="IN"
    >
      {content}
    </APIProvider>
  );
}
