'use client';

import { useEffect } from 'react';
import { track } from '@/lib/track';

/**
 * Reports every contact action as a GA4 event, so the owner can see which
 * buttons and sections bring in enquiries. One delegated listener covers all
 * WhatsApp, phone and email links on the page, including ones added later.
 * Each also fires GA4's recommended `generate_lead`, which can be marked as a
 * key event (conversion) in Google Analytics.
 */
export default function LeadTracking() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.('a[href]') as HTMLAnchorElement | null;
      if (!a) return;
      if (a.dataset.track === 'google_review') {
        track('review_click', { location: 'footer' });
        return;
      }
      const href = a.getAttribute('href') || '';
      if (href.includes('instagram.com')) {
        const where = (a.closest('[data-section]') as HTMLElement | null)?.dataset.section || 'page';
        track('instagram_click', { location: where });
        return;
      }
      const method = href.startsWith('https://wa.me')
        ? 'whatsapp'
        : href.startsWith('tel:')
          ? 'phone'
          : href.startsWith('mailto:')
            ? 'email'
            : '';
      if (!method) return;
      const section =
        a.dataset.track || (a.closest('[data-section]') as HTMLElement | null)?.dataset.section || 'page';
      track(`${method}_click`, { location: section });
      track('generate_lead', { method, location: section });
    };
    document.addEventListener('click', onClick, true);
    return () => document.removeEventListener('click', onClick, true);
  }, []);

  return null;
}
