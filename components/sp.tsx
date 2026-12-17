// Building blocks for the service and project pages. No hooks, so they render
// on the server into static HTML.
import Image from 'next/image';
import { whatsappHref } from '@/lib/track';
import { PHONE, PHONE_DISPLAY } from '@/lib/seo';
import type { ProjectPage } from '@/lib/pages';
import { coverOf, projectFor } from '@/lib/pages';

export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }} />;
}

export function Breadcrumbs({ trail }: { trail: { name: string; href?: string }[] }) {
  return (
    <nav className="sp-crumbs" aria-label="Breadcrumb">
      <ol>
        {trail.map((t, i) => (
          <li key={t.name}>
            {t.href && i < trail.length - 1 ? <a href={t.href}>{t.name}</a> : <span aria-current="page">{t.name}</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function WhatsAppIcon() {
  return (
    <svg className="btn-ic" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91C21.96 6.45 17.5 2 12.04 2zm0 18.02h-.01a8.2 8.2 0 0 1-4.18-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.18 8.18 0 0 1-1.26-4.37c0-4.54 3.7-8.23 8.24-8.23 2.2 0 4.27.86 5.82 2.42a8.18 8.18 0 0 1 2.41 5.82c0 4.54-3.69 8.4-8.23 8.4zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.16.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.01-.38.11-.51.11-.11.25-.29.37-.43.13-.14.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.22.25-.86.85-.86 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.68-1.18.21-.58.21-1.07.14-1.18-.06-.1-.22-.16-.47-.28z" />
    </svg>
  );
}

/** The two primary calls to action used in page heroes and the closing band. */
export function CtaButtons({ topic }: { topic: string }) {
  return (
    <div className="cta-row">
      <a href={whatsappHref(topic)} target="_blank" rel="noopener" className="cta-btn solid">
        <WhatsAppIcon />
        WhatsApp us <span className="arrow" />
      </a>
      <a href="/#enquiry" className="cta-btn">
        Book a free site visit <span className="arrow" />
      </a>
    </div>
  );
}

export function CtaBand({ topic, title }: { topic: string; title?: React.ReactNode }) {
  return (
    <section className="section section-tight" aria-label="Start your project">
      <div className="max-w-[1500px] w-full mx-auto">
        <div className="sp-band">
          <div>
            <div className="wk-kicker">
              <span className="wk-dot" /> Free site visit · anywhere in the UAE
            </div>
            <h2 className="sp-band-h font-display">
              {title ?? (
                <>
                  Tell us about your <em>space.</em>
                </>
              )}
            </h2>
            <p className="sp-band-p">
              We visit, assess the space, and give you an indicative budget and a clear delivery plan, with no obligation.
              Or call us on{' '}
              <a href={`tel:${PHONE}`} className="faq-inline">
                {PHONE_DISPLAY}
              </a>
              .
            </p>
          </div>
          <CtaButtons topic={topic} />
        </div>
      </div>
    </section>
  );
}

export function ProjectCard({ page }: { page: ProjectPage }) {
  const p = projectFor(page);
  const cover = coverOf(page);
  return (
    <a href={`/projects/${page.slug}/`} className="sp-proj">
      <span className="sp-proj-img">
        <Image src={cover.src} alt={cover.alt} fill sizes="(max-width: 700px) 92vw, 33vw" style={{ objectFit: 'cover' }} />
      </span>
      <span className="sp-proj-body">
        <span className="sp-proj-cat">
          {p.category} · {p.location}
        </span>
        <span className="sp-proj-name font-display">{p.name}</span>
        <span className="sp-proj-more">
          View project <span aria-hidden="true">→</span>
        </span>
      </span>
    </a>
  );
}

export function FaqBlock({ faqs, title }: { faqs: { q: string; a: string }[]; title: string }) {
  return (
    <section className="section section-tight" aria-label="Questions">
      <div className="max-w-[1500px] w-full mx-auto faq-wrap">
        <div className="faq-head">
          <div className="eyebrow">QUESTIONS</div>
          <h2 className="faq-h2 font-display">{title}</h2>
        </div>
        <div className="faq-list">
          {faqs.map((f, i) => (
            <details key={f.q} className="faq-item" open={i === 0}>
              <summary>
                <span className="faq-n">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="faq-q">{f.q}</h3>
                <span className="faq-plus" aria-hidden="true" />
              </summary>
              <p className="faq-a">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

/**
 * Key facts as a definition list: short, self-contained statements that people
 * can scan and that search and AI answer engines can quote directly.
 */
export function Facts({ title, items }: { title: string; items: { k: string; v: React.ReactNode }[] }) {
  return (
    <section className="section section-tight" aria-label={title}>
      <div className="max-w-[1500px] w-full mx-auto">
        <div className="eyebrow">{title.toUpperCase()}</div>
        <dl className="sp-facts">
          {items.map((i) => (
            <div key={i.k} className="sp-fact">
              <dt>{i.k}</dt>
              <dd>{i.v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
