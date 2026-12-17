import type { Metadata } from 'next';
import Image from 'next/image';
import PageShell from '@/components/PageShell';
import { Breadcrumbs, CtaBand, CtaButtons, FaqBlock, JsonLd, ProjectCard } from '@/components/sp';
import { AREA_PAGES, COST_GUIDE as G, EXAMPLE_SIZES, PRICE_MAX, PRICE_MIN, budgetFor } from '@/lib/guides';
import { PROCESS, projectPageBySlug } from '@/lib/pages';
import { ORG_ID, abs, breadcrumbLd, CONTENT_UPDATED, CONTENT_UPDATED_LABEL } from '@/lib/seo';

const PATH = `/guides/${G.slug}/`;
const URL = abs(PATH);
const IMAGE = { src: '/assets/video/jvt-office-renovation-poster.webp', alt: 'Completed office renovation by Zinat Al Ruh in JVT, Dubai' };

export const metadata: Metadata = {
  title: { absolute: G.metaTitle },
  description: G.metaDescription,
  alternates: { canonical: URL },
  openGraph: {
    type: 'article',
    locale: 'en_AE',
    siteName: 'Zinat Al Ruh Technical Services',
    url: URL,
    title: G.metaTitle,
    description: G.metaDescription,
    images: [{ url: abs(IMAGE.src), alt: IMAGE.alt }],
  },
  twitter: { card: 'summary_large_image', title: G.metaTitle, description: G.metaDescription, images: [abs(IMAGE.src)] },
};

export default function CostGuide() {
  const projects = ['jvt-office-renovation-dubai', 'oud-metha-office-fit-out'].map(projectPageBySlug).filter((p) => !!p);

  const ld = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        '@id': `${URL}#article`,
        headline: G.title,
        description: G.metaDescription,
        image: abs(IMAGE.src),
        datePublished: CONTENT_UPDATED,
        dateModified: CONTENT_UPDATED,
        author: { '@id': ORG_ID },
        publisher: { '@id': ORG_ID },
        mainEntityOfPage: { '@id': `${URL}#webpage` },
        about: { '@id': `${URL}#service` },
        inLanguage: 'en-AE',
      },
      {
        '@type': 'Service',
        '@id': `${URL}#service`,
        name: 'Office fit-out in Dubai',
        serviceType: 'Office fit-out',
        provider: { '@id': ORG_ID },
        areaServed: { '@type': 'City', name: 'Dubai' },
        offers: {
          '@type': 'Offer',
          priceCurrency: 'AED',
          priceSpecification: {
            '@type': 'UnitPriceSpecification',
            minPrice: PRICE_MIN,
            maxPrice: PRICE_MAX,
            priceCurrency: 'AED',
            unitText: 'square foot',
          },
          description: 'Indicative range for an office fit-out, excluding furniture. Confirmed in a written quote after a free site visit.',
        },
      },
      {
        '@type': 'WebPage',
        '@id': `${URL}#webpage`,
        url: URL,
        name: G.metaTitle,
        description: G.metaDescription,
        isPartOf: { '@id': abs('/#website') },
        dateModified: CONTENT_UPDATED,
        breadcrumb: breadcrumbLd([
          { name: 'Home', path: '/' },
          { name: 'Office fit-out cost guide', path: PATH },
        ]),
        inLanguage: 'en-AE',
      },
      {
        '@type': 'FAQPage',
        '@id': `${URL}#faq`,
        mainEntity: G.faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
      },
    ],
  };

  return (
    <PageShell topic={G.topic}>
      <JsonLd data={ld} />

      <section className="section sp-hero" data-section="guide">
        <div className="max-w-[1500px] w-full mx-auto sp-hero-grid">
          <div className="sp-hero-text">
            <Breadcrumbs trail={[{ name: 'Home', href: '/' }, { name: 'Office fit-out cost guide' }]} />
            <div className="wk-kicker">
              <span className="wk-dot" /> Cost guide · Updated <time dateTime={CONTENT_UPDATED}>{CONTENT_UPDATED_LABEL}</time>
            </div>
            <h1 className="sp-h1 font-display">
              Office fit-out cost in <em>Dubai</em>
            </h1>
            <p className="sp-lead">{G.answer}</p>
            <CtaButtons topic={G.topic} />
          </div>
          <div className="sp-hero-img">
            <Image src={IMAGE.src} alt={IMAGE.alt} fill priority sizes="(max-width: 1023px) 92vw, 46vw" style={{ objectFit: 'cover' }} />
          </div>
        </div>
      </section>

      <section className="section section-tight" aria-label="Example budgets">
        <div className="max-w-[1500px] w-full mx-auto">
          <div className="eyebrow">EXAMPLE BUDGETS</div>
          <h2 className="sp-h2 font-display mt-4">
            What an office fit-out costs, <em>by size</em>
          </h2>
          <div className="sp-table-wrap">
            <table className="sp-table">
              <caption>
                Indicative office fit-out budgets in Dubai at AED {PRICE_MIN} to {PRICE_MAX} per sq ft, excluding furniture
              </caption>
              <thead>
                <tr>
                  <th scope="col">Office size</th>
                  <th scope="col">Indicative budget</th>
                </tr>
              </thead>
              <tbody>
                {EXAMPLE_SIZES.map((s) => (
                  <tr key={s}>
                    <th scope="row">{s.toLocaleString('en-US')} sq ft</th>
                    <td>{budgetFor(s)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="sp-note">
            These are indicative figures for planning. Your actual price is confirmed in a written quote after a free site visit.
          </p>
        </div>
      </section>

      <section className="section section-tight" aria-label="What changes the price">
        <div className="max-w-[1500px] w-full mx-auto">
          <div className="eyebrow">WHAT CHANGES THE PRICE</div>
          <h2 className="sp-h2 font-display mt-4">
            Lower end or upper end <em>of the range</em>
          </h2>
          <div className="sp-compare">
            <div className="sp-includes">
              <h3 className="sp-h3 font-display">Closer to AED {PRICE_MIN} per sq ft</h3>
              <ul>
                {G.lower.map((i) => (
                  <li key={i}>{i}</li>
                ))}
              </ul>
            </div>
            <div className="sp-includes">
              <h3 className="sp-h3 font-display">Closer to AED {PRICE_MAX} per sq ft</h3>
              <ul>
                {G.higher.map((i) => (
                  <li key={i}>{i}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-tight" aria-label="What the price includes">
        <div className="max-w-[1500px] w-full mx-auto sp-split">
          <div className="sp-prose">
            <div className="eyebrow">WHAT&apos;S INCLUDED</div>
            <p>
              The per-square-foot range covers the built works of the office, managed by one team from start to finish.
              Loose furniture is not included, and anything else priced separately is listed clearly in your quote.
            </p>
            <p>
              Not included: {G.excluded.map((e) => e.charAt(0).toLowerCase() + e.slice(1)).join('; ')}.
            </p>
          </div>
          <div className="sp-includes">
            <h2 className="sp-h2 font-display">Included in the range</h2>
            <ul>
              {G.included.map((i) => (
                <li key={i}>{i}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section section-tight" aria-label="How to get an accurate budget">
        <div className="max-w-[1500px] w-full mx-auto">
          <div className="eyebrow">GET AN ACCURATE BUDGET</div>
          <h2 className="sp-h2 font-display mt-4">
            From site visit to <em>handover.</em>
          </h2>
          <ol className="sp-steps">
            {PROCESS.map((p, i) => (
              <li key={p.t}>
                <span className="sp-step-n">{String(i + 1).padStart(2, '0')}</span>
                <h3>{p.t}</h3>
                <p>{p.d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section section-tight" aria-label="Our office projects">
        <div className="max-w-[1500px] w-full mx-auto">
          <div className="eyebrow">OUR OFFICE WORK</div>
          <h2 className="sp-h2 font-display mt-4">
            Office projects we have <em>delivered</em>
          </h2>
          <div className="sp-proj-grid">
            {projects.map((p) => (
              <ProjectCard key={p!.slug} page={p!} />
            ))}
          </div>
        </div>
      </section>

      <FaqBlock faqs={G.faqs} title="Office fit-out cost: common questions" />

      <CtaBand topic={G.topic} title={<>Get a budget for <em>your office.</em></>} />

      <section className="section section-tight" aria-label="Office fit-out by area">
        <div className="max-w-[1500px] w-full mx-auto">
          <div className="eyebrow">OFFICE FIT-OUT BY AREA</div>
          <ul className="sp-chips">
            {AREA_PAGES.map((a) => (
              <li key={a.slug}>
                <a href={`/areas/${a.slug}/`}>Office fit-out in {a.area}</a>
              </li>
            ))}
            <li>
              <a href="/services/interior-fit-out-dubai/">Interior fit-out service</a>
            </li>
          </ul>
        </div>
      </section>
    </PageShell>
  );
}
