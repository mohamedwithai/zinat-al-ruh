import Image from 'next/image';
import { SERVICE_PAGES } from '@/lib/pages';
import { AREA_PAGES, COST_GUIDE } from '@/lib/guides';

/**
 * Site footer, shared by the home page and the service and project pages.
 * The service links give every page a crawlable path to every other page.
 */
export default function Footer() {
  return (
    <>
      <nav className="footer-links" aria-label="Services">
        <span className="footer-links-h">Services</span>
        <ul>
          {SERVICE_PAGES.map((s) => (
            <li key={s.slug}>
              <a href={`/services/${s.slug}/`}>{s.name}</a>
            </li>
          ))}
        </ul>
      </nav>
      <nav className="footer-links" aria-label="Office fit-out by area">
        <span className="footer-links-h">Office fit-out</span>
        <ul>
          {AREA_PAGES.map((a) => (
            <li key={a.slug}>
              <a href={`/areas/${a.slug}/`}>{a.area}</a>
            </li>
          ))}
          <li>
            <a href={`/guides/${COST_GUIDE.slug}/`}>Cost guide</a>
          </li>
        </ul>
      </nav>
      <footer className="footer-bar">
        <div className="flex items-center gap-4">
          <Image src="/assets/logo-color.png" alt="" width={34} height={48} style={{ height: 48, width: 'auto' }} />
          <div className="leading-tight">
            <div className="text-[var(--ink)] font-display tracking-[0.18em] text-[14px]">
              ZINAT AL RUH
            </div>
            <div>TECHNICAL SERVICES LLC</div>
          </div>
        </div>
  
        <div className="flex gap-7">
          <a href="/#hero">Top</a>
          <a href="mailto:sales@zinatalruh.com">Email</a>
          <a href="tel:+971585258199">Call</a>
          <a
            href="https://maps.app.goo.gl/nC7gLs5XKru1xE8u5"
            target="_blank"
            rel="noopener"
            aria-label="Review us on Google"
            data-track="google_review"
            style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
            </svg>
            Review us
          </a>
          <a
            href="https://www.instagram.com/zinat_alruh"
            target="_blank"
            rel="noopener"
            aria-label="Instagram"
            style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
              <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
            </svg>
            Instagram
          </a>
          <a
            href="https://www.facebook.com/zinatalruh"
            target="_blank"
            rel="noopener"
            aria-label="Facebook"
            style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
            </svg>
            Facebook
          </a>
          <a
            href="https://www.linkedin.com/company/zinatalruh/posts/?feedView=all"
            target="_blank"
            rel="noopener"
            aria-label="LinkedIn"
            style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
              <rect x="2" y="9" width="4" height="12" />
              <circle cx="4" cy="4" r="2" />
            </svg>
            LinkedIn
          </a>
        </div>
      </footer>
    </>
  );
}
