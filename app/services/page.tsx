import type { Metadata } from 'next';
import Image from 'next/image';
import PageShell from '@/components/PageShell';
import { Breadcrumbs, CtaBand, JsonLd } from '@/components/sp';
import { SERVICE_PAGES } from '@/lib/pages';
import { ORG_ID, abs, breadcrumbLd } from '@/lib/seo';

const TITLE = 'Interior Fit-Out & Technical Services in Dubai | Zinat Al Ruh';
const DESCRIPTION =
  'Interior fit-out, renovation, glass and aluminium, flooring, custom joinery, MEP coordination, design consultation and site work in Dubai and the UAE.';
const URL = abs('/services/');

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: {
    type: 'website',
    locale: 'en_AE',
    siteName: 'Zinat Al Ruh Technical Services',
    url: URL,
    title: TITLE,
    description: DESCRIPTION,
    images: [{ url: abs('/assets/og.jpg'), width: 1200, height: 630 }],
  },
};

export default function ServicesIndex() {
  const ld = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': `${URL}#webpage`,
        url: URL,
        name: TITLE,
        description: DESCRIPTION,
        isPartOf: { '@id': abs('/#website') },
        about: { '@id': ORG_ID },
        breadcrumb: breadcrumbLd([
          { name: 'Home', path: '/' },
          { name: 'Services', path: '/services/' },
        ]),
        hasPart: SERVICE_PAGES.map((s) => ({ '@type': 'WebPage', name: s.name, url: abs(`/services/${s.slug}/`) })),
        inLanguage: 'en-AE',
      },
    ],
  };

  return (
    <PageShell topic="your interior fit-out services">
      <JsonLd data={ld} />
      <section className="section sp-hero" data-section="services-index">
        <div className="max-w-[1500px] w-full mx-auto">
          <Breadcrumbs trail={[{ name: 'Home', href: '/' }, { name: 'Services' }]} />
          <div className="wk-kicker">
            <span className="wk-dot" /> Our services · Dubai &amp; UAE
          </div>
          <h1 className="sp-h1 font-display">
            Interior fit-out &amp; technical <em>services</em>
          </h1>
          <p className="sp-lead">
            Design understanding, technical coordination and site execution under one team, for residential, commercial,
            retail and hospitality interiors across the UAE.
          </p>

          <ul className="sp-svc-grid">
            {SERVICE_PAGES.map((s) => (
              <li key={s.slug}>
                <a href={`/services/${s.slug}/`} className="sp-svc">
                  <span className="sp-svc-img">
                    <Image src={s.image.src} alt={s.image.alt} fill sizes="(max-width: 700px) 92vw, 25vw" style={{ objectFit: 'cover' }} />
                  </span>
                  <span className="sp-svc-body">
                    <span className="sp-svc-num">{s.num}</span>
                    <span className="sp-svc-name font-display">{s.name}</span>
                    <span className="sp-svc-desc">{s.lead}</span>
                    <span className="sp-proj-more">
                      Learn more <span aria-hidden="true">→</span>
                    </span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <CtaBand topic="your interior fit-out services" />
    </PageShell>
  );
}
