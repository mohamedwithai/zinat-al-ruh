'use client';

import type { ReactNode } from 'react';
import ScrollProvider from './ScrollProvider';
import Ambient from './Ambient';
import Nav from './Nav';
import Footer from './Footer';
import WhatsAppFab from './WhatsAppFab';
import LeadTracking from './LeadTracking';

/**
 * Frame for the service and project pages: the same header, background,
 * footer, WhatsApp button and lead tracking as the home page, without the
 * intro loader. `topic` sets the WhatsApp button's prefilled message.
 */
export default function PageShell({ children, topic }: { children: ReactNode; topic?: string }) {
  return (
    <ScrollProvider>
      <Ambient />
      <Nav />
      <main className="sp-main" style={{ position: 'relative', zIndex: 3 }}>
        {children}
        <div className="sp-foot max-w-[1500px] w-full mx-auto">
          <Footer />
        </div>
      </main>
      <WhatsAppFab topic={topic} />
      <LeadTracking />
    </ScrollProvider>
  );
}
