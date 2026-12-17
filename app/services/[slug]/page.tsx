import type { Metadata } from 'next';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import PageShell from '@/components/PageShell';
import { Breadcrumbs, CtaBand, CtaButtons, FaqBlock, JsonLd, ProjectCard, Facts } from '@/components/sp';
import { PROCESS, SERVICE_PAGES, projectPageBySlug, serviceBySlug } from '@/lib/pages';
import { AREA_PAGES, COST_GUIDE } from '@/lib/guides';
import { ORG_ID, abs, breadcrumbLd, BUSINESS_NAME, CONTENT_UPDATED, CONTENT_UPDATED_LABEL, EMIRATES, OFFICE } from '@/lib/seo';

type Params = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return SERVICE_PAGES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const s = serviceBySlug((await params).slug);
  if (!s) return {};
  const url = abs(`/services/${s.slug}/`);
  return {
    title: { absolute: s.metaTitle },
    description: s.metaDescription,
    alternates: { canonical: url },
    openGraph: {
      type: 'website',
      locale: 'en_AE',
      siteName: 'Zinat Al Ruh Technical Services',
      url,
      title: s.metaTitle,
      description: s.metaDescription,
      images: [{ url: abs(s.image.src), alt: s.image.alt }],
    },
    twitter: { card: 'summary_large_image', title: s.metaTitle, description: s.metaDescription, images: [abs(s.image.src)] },
  };
}

export default async function ServicePageRoute({ params }: Params) {
  const s = serviceBySlug((await params).slug);
  if (!s) notFound();

  const url = abs(`/services/${s.slug}/`);
  const projects = s.projects.map(projectPageBySlug).filter((p) => !!p);
  const others = SERVICE_PAGES.filter((o) => o.slug !== s.slug);

  const ld = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        '@id': `${url}#service`,
        name: s.name,
        serviceType: s.name,
        description: s.metaDescription,
        url,
        image: abs(s.image.src),
        provider: { '@id': ORG_ID },
        areaServed: EMIRATES.map((name) => ({ '@type': 'City', name })),
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: `${s.name}: what's included`,
          itemListElement: s.includes.map((name) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name } })),
        },
      },
      {
        '@type': 'WebPage',
        '@id': `${url}#webpage`,
        url,
        name: s.metaTitle,
        description: s.metaDescription,
        isPartOf: { '@id': abs('/#website') },
        about: { '@id': `${url}#service` },
        dateModified: CONTENT_UPDATED,
        breadcrumb: breadcrumbLd([
          { name: 'Home', path: '/' },
          { name: 'Services', path: '/services/' },
          { name: s.name, path: `/services/${s.slug}/` },
        ]),
        inLanguage: 'en-AE',
      },
      {
        '@type': 'FAQPage',
        '@id': `${url}#faq`,
        mainEntity: s.faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
      },
    ],
  };

  return (
    <PageShell topic={s.topic}>
      <JsonLd data={ld} />

      <section className="section sp-hero" data-section="service">
        <div className="max-w-[1500px] w-full mx-auto sp-hero-grid">
          <div className="sp-hero-text">
            <Breadcrumbs trail={[{ name: 'Home', href: '/' }, { name: 'Services', href: '/services/' }, { name: s.name }]} />
            <div className="wk-kicker">
              <span className="wk-dot" /> {`Service ${s.num} · Dubai & UAE`}
            </div>
            <h1 className="sp-h1 font-display">{s.title}</h1>
            <p className="sp-lead">{s.lead}</p>
            <CtaButtons topic={s.topic} />
          </div>
          <div className="sp-hero-img">
            <Image src={s.image.src} alt={s.image.alt} fill priority sizes="(max-width: 1023px) 92vw, 46vw" style={{ objectFit: 'cover' }} />
          </div>
        </div>
      </section>

      <Facts
        title="At a glance"
        items={[
          { k: 'Service', v: s.name },
          { k: 'Provided by', v: `${BUSINESS_NAME}, ${OFFICE}` },
          { k: 'Where', v: `All seven emirates: ${EMIRATES.join(', ')}` },
          { k: 'Projects', v: 'Residential, commercial, retail and hospitality interiors' },
          { k: 'First step', v: 'A free site visit, an indicative budget and a clear delivery plan, with no obligation' },
          {
            k: 'See it in our work',
            v: projects.length ? (
              <>
                {projects.map((p, i) => (
                  <span key={p!.slug}>
                    {i > 0 && ', '}
                    <a href={`/projects/${p!.slug}/`}>{p!.title}</a>
                  </span>
                ))}
              </>
            ) : (
              <a href="/#work">Our projects</a>
            ),
          },
          { k: 'Last updated', v: <time dateTime={CONTENT_UPDATED}>{CONTENT_UPDATED_LABEL}</time> },
        ]}
      />

      <section className="section section-tight" aria-label={`About ${s.name}`}>
        <div className="max-w-[1500px] w-full mx-auto sp-split">
          <div className="sp-prose">
            <div className="eyebrow">THE SERVICE</div>
            {s.body.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </div>
          <div className="sp-includes">
            <h2 className="sp-h2 font-display">What&apos;s included</h2>
            <ul>
              {s.includes.map((i) => (
                <li key={i}>{i}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section section-tight" aria-label="How we work">
        <div className="max-w-[1500px] w-full mx-auto">
          <div className="eyebrow">HOW WE WORK</div>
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

      {projects.length > 0 && (
        <section className="section section-tight" aria-label="Related projects">
          <div className="max-w-[1500px] w-full mx-auto">
            <div className="eyebrow">OUR WORK</div>
            <h2 className="sp-h2 font-display mt-4">
              Related <em>projects</em>
            </h2>
            <div className="sp-proj-grid">
              {projects.map((p) => (
                <ProjectCard key={p!.slug} page={p!} />
              ))}
            </div>
          </div>
        </section>
      )}

      {['interior-fit-out-dubai', 'renovation-finishing-dubai'].includes(s.slug) && (
        <section className="section section-tight" aria-label="Office fit-out by area">
          <div className="max-w-[1500px] w-full mx-auto">
            <div className="eyebrow">OFFICE FIT-OUT IN DUBAI</div>
            <h2 className="sp-h2 font-display mt-4">
              By area, and what it <em>costs</em>
            </h2>
            <ul className="sp-chips">
              <li>
                <a href={`/guides/${COST_GUIDE.slug}/`}>Office fit-out cost guide</a>
              </li>
              {AREA_PAGES.map((a) => (
                <li key={a.slug}>
                  <a href={`/areas/${a.slug}/`}>Office fit-out in {a.area}</a>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <FaqBlock faqs={s.faqs} title={`${s.name}: common questions`} />

      <CtaBand topic={s.topic} />

      <section className="section section-tight" aria-label="Other services">
        <div className="max-w-[1500px] w-full mx-auto">
          <div className="eyebrow">MORE SERVICES</div>
          <ul className="sp-chips">
            {others.map((o) => (
              <li key={o.slug}>
                <a href={`/services/${o.slug}/`}>{o.name}</a>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </PageShell>
  );
}
