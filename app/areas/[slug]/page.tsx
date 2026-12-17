import type { Metadata } from 'next';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import PageShell from '@/components/PageShell';
import { Breadcrumbs, CtaBand, CtaButtons, FaqBlock, Facts, JsonLd, ProjectCard } from '@/components/sp';
import { AREA_PAGES, COST_GUIDE, PRICE_RANGE, areaBySlug, areaFaqs } from '@/lib/guides';
import { projectPageBySlug, serviceBySlug } from '@/lib/pages';
import { ORG_ID, abs, breadcrumbLd, BUSINESS_NAME, CONTENT_UPDATED, CONTENT_UPDATED_LABEL, OFFICE } from '@/lib/seo';

type Params = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return AREA_PAGES.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const a = areaBySlug((await params).slug);
  if (!a) return {};
  const url = abs(`/areas/${a.slug}/`);
  return {
    title: { absolute: a.metaTitle },
    description: a.metaDescription,
    alternates: { canonical: url },
    openGraph: {
      type: 'website',
      locale: 'en_AE',
      siteName: 'Zinat Al Ruh Technical Services',
      url,
      title: a.metaTitle,
      description: a.metaDescription,
      images: [{ url: abs(a.image.src), alt: a.image.alt }],
    },
    twitter: { card: 'summary_large_image', title: a.metaTitle, description: a.metaDescription, images: [abs(a.image.src)] },
  };
}

const FIT_OUT = 'interior-fit-out-dubai';
const SERVICES = [FIT_OUT, 'renovation-finishing-dubai', 'glass-aluminium-works-dubai', 'mep-technical-coordination-dubai', 'custom-joinery-dubai'];

export default async function AreaPageRoute({ params }: Params) {
  const a = areaBySlug((await params).slug);
  if (!a) notFound();

  const path = `/areas/${a.slug}/`;
  const url = abs(path);
  const faqs = areaFaqs(a);
  const projects = a.projects.map(projectPageBySlug).filter((p) => !!p);
  const services = SERVICES.map(serviceBySlug).filter((s) => !!s);
  const fitOut = serviceBySlug(FIT_OUT)!;
  const others = AREA_PAGES.filter((o) => o.slug !== a.slug);

  const ld = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        '@id': `${url}#service`,
        name: a.title,
        serviceType: 'Office fit-out',
        description: a.metaDescription,
        url,
        image: abs(a.image.src),
        provider: { '@id': ORG_ID },
        areaServed: { '@type': 'Place', name: `${a.area}, Dubai` },
      },
      {
        '@type': 'WebPage',
        '@id': `${url}#webpage`,
        url,
        name: a.metaTitle,
        description: a.metaDescription,
        isPartOf: { '@id': abs('/#website') },
        about: { '@id': `${url}#service` },
        dateModified: CONTENT_UPDATED,
        breadcrumb: breadcrumbLd([
          { name: 'Home', path: '/' },
          { name: fitOut.name, path: `/services/${FIT_OUT}/` },
          { name: a.area, path },
        ]),
        inLanguage: 'en-AE',
      },
      {
        '@type': 'FAQPage',
        '@id': `${url}#faq`,
        mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
      },
    ],
  };

  return (
    <PageShell topic={a.topic}>
      <JsonLd data={ld} />

      <section className="section sp-hero" data-section="area">
        <div className="max-w-[1500px] w-full mx-auto sp-hero-grid">
          <div className="sp-hero-text">
            <Breadcrumbs trail={[{ name: 'Home', href: '/' }, { name: fitOut.name, href: `/services/${FIT_OUT}/` }, { name: a.area }]} />
            <div className="wk-kicker">
              <span className="wk-dot" /> Office fit-out · {a.area}
            </div>
            <h1 className="sp-h1 font-display">{a.title}</h1>
            <p className="sp-lead">{a.lead}</p>
            <CtaButtons topic={a.topic} />
          </div>
          <div className="sp-hero-img">
            <Image src={a.image.src} alt={a.image.alt} fill priority sizes="(max-width: 1023px) 92vw, 46vw" style={{ objectFit: 'cover' }} />
          </div>
        </div>
      </section>

      <Facts
        title="At a glance"
        items={[
          { k: 'Service', v: `Office fit-out and renovation in ${a.area}, Dubai` },
          { k: 'Provided by', v: `${BUSINESS_NAME}, ${OFFICE}` },
          {
            k: 'Typical cost',
            v: (
              <>
                {PRICE_RANGE}, excluding furniture. <a href={`/guides/${COST_GUIDE.slug}/`}>See the cost guide</a>
              </>
            ),
          },
          { k: 'First step', v: 'A free site visit, an indicative budget and a clear delivery plan, with no obligation' },
          {
            k: 'See it in our work',
            v: (
              <>
                {projects.map((p, i) => (
                  <span key={p!.slug}>
                    {i > 0 && ', '}
                    <a href={`/projects/${p!.slug}/`}>{p!.title}</a>
                  </span>
                ))}
              </>
            ),
          },
          { k: 'Last updated', v: <time dateTime={CONTENT_UPDATED}>{CONTENT_UPDATED_LABEL}</time> },
        ]}
      />

      <section className="section section-tight" aria-label={`Office fit-out in ${a.area}`}>
        <div className="max-w-[1500px] w-full mx-auto sp-split">
          <div className="sp-prose">
            <div className="eyebrow">OFFICES IN {a.area.toUpperCase()}</div>
            {a.body.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </div>
          <div className="sp-includes">
            <h2 className="sp-h2 font-display">What we do</h2>
            <ul>
              {services.map((s) => (
                <li key={s!.slug}>
                  <a href={`/services/${s!.slug}/`}>{s!.name}</a>
                </li>
              ))}
              <li>Site supervision, snagging and handover</li>
            </ul>
          </div>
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

      <FaqBlock faqs={faqs} title={`Office fit-out in ${a.area}: common questions`} />

      <CtaBand topic={a.topic} title={<>Plan your office in <em>{a.area}.</em></>} />

      <section className="section section-tight" aria-label="More areas">
        <div className="max-w-[1500px] w-full mx-auto">
          <div className="eyebrow">MORE AREAS AND GUIDES</div>
          <ul className="sp-chips">
            {others.map((o) => (
              <li key={o.slug}>
                <a href={`/areas/${o.slug}/`}>Office fit-out in {o.area}</a>
              </li>
            ))}
            <li>
              <a href={`/guides/${COST_GUIDE.slug}/`}>Office fit-out cost in Dubai</a>
            </li>
          </ul>
        </div>
      </section>
    </PageShell>
  );
}
