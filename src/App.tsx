/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { AboutCredentialsSection } from './components/AboutCredentialsSection';
import { BookingModal } from './components/BookingModal';
import { CtaMarqueeSection } from './components/CtaMarqueeSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { HowWeWorkSection } from './components/HowWeWorkSection';
import { LocationContactSection } from './components/LocationContactSection';
import { Navbar } from './components/Navbar';
import { ServicesSection } from './components/ServicesSection';
import { SpotlightTabsSection } from './components/SpotlightTabsSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { ServiceId } from './data/practiceData';

export default function App() {
  const [activeSpotlightTab, setActiveSpotlightTab] = useState<'deportiva' | 'wisc-v'>(
    'deportiva'
  );
  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingServiceId, setBookingServiceId] = useState<ServiceId>('adultos');

  const handleOpenBooking = (serviceId: ServiceId = 'adultos') => {
    setBookingServiceId(serviceId);
    setBookingOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#fffff3] text-[#3a3a3a]">
      <Navbar
        onOpenBooking={() => handleOpenBooking('adultos')}
        onSelectSpotlightTab={setActiveSpotlightTab}
      />

      <main>
        <HeroSection onOpenBooking={() => handleOpenBooking('adultos')} />

        <AboutCredentialsSection />

        <ServicesSection onSelectService={handleOpenBooking} />

        <SpotlightTabsSection
          activeTab={activeSpotlightTab}
          onChangeTab={setActiveSpotlightTab}
          onSelectService={handleOpenBooking}
        />

        <HowWeWorkSection />

        <TestimonialsSection />

        <CtaMarqueeSection onOpenBooking={() => handleOpenBooking('adultos')} />

        <LocationContactSection onOpenBooking={() => handleOpenBooking('adultos')} />
      </main>

      <Footer
        onOpenBooking={() => handleOpenBooking('adultos')}
        onSelectSpotlightTab={setActiveSpotlightTab}
      />

      <BookingModal
        isOpen={bookingOpen}
        initialServiceId={bookingServiceId}
        onClose={() => setBookingOpen(false)}
      />
    </div>
  );
}
