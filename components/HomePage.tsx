'use client';

import { useState } from 'react';
import ScrollProvider from '@/components/ScrollProvider';
import Ambient from '@/components/Ambient';
import Loader from '@/components/Loader';
import Nav from '@/components/Nav';
import Hero from '@/components/Hero';
import Services from '@/components/Services';
import Divisions from '@/components/Divisions';
import Work from '@/components/Work';
import Instagram from '@/components/Instagram';
import About from '@/components/About';
import Faq from '@/components/Faq';
import Enquiry from '@/components/Enquiry';
import Contact from '@/components/Contact';
import TweaksPanel from '@/components/TweaksPanel';
import LeadTracking from '@/components/LeadTracking';
import WhatsAppFab from '@/components/WhatsAppFab';

export default function HomePage() {
  const [loaded, setLoaded] = useState(false);

  return (
    <ScrollProvider>
      <Loader onDone={() => setLoaded(true)} />

      {/* CSS ambient background */}
      <Ambient />

      <Nav />

      <main style={{ position: 'relative', zIndex: 3 }}>
        <Hero play={loaded} />
        <Services />
        <Divisions />
        <Work />
        <Instagram />
        <About />
        <Faq />
        <Enquiry />
        <Contact />
      </main>

      <WhatsAppFab />
      <LeadTracking />

      {/* Theme design tool from the prototype: development only, never shown to visitors. */}
      {process.env.NODE_ENV !== 'production' && <TweaksPanel />}
    </ScrollProvider>
  );
}
