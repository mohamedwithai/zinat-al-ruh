'use client';

import Image from 'next/image';
import { Reveal, RevealLine } from './Reveal';
import { SERVICES, ICONS } from '@/lib/data';
import { serviceByNum } from '@/lib/pages';

const SECTORS = ['Residential', 'Commercial', 'Retail', 'Hospitality'];

// Featured services (with a photo) lead the grid, so on desktop they take the
// large cells: Interior Fit-Out 2x2, Design Consultation 2x1, the rest 1x1.
const ORDERED = [...SERVICES].sort((a, b) => Number(!!b.feature) - Number(!!a.feature));

/** Cursor-following light on each card (sets --mx / --my for the CSS glow). */
function trackGlow(e: React.PointerEvent<HTMLElement>) {
  const el = e.currentTarget;
  const r = el.getBoundingClientRect();
  el.style.setProperty('--mx', `${((e.clientX - r.left) / r.width) * 100}%`);
  el.style.setProperty('--my', `${((e.clientY - r.top) / r.height) * 100}%`);
}

export default function Services() {
  return (
    <section id="services" className="section" data-section="services">
      <div className="max-w-[1500px] w-full mx-auto">
        <div className="svc-head">
          <div>
            <Reveal className="eyebrow">OUR SERVICES</Reveal>
            <h2 className="svc-h2 font-display">
              <RevealLine>Interior fit-out &amp;</RevealLine>{' '}
              <RevealLine>technical services</RevealLine>{' '}
              <RevealLine>
                in <em>Dubai</em>
              </RevealLine>
            </h2>
          </div>
          <div className="svc-head-side">
            <Reveal as="p" className="sec-lead" delay={0.08}>
              Zinat Al Ruh brings design understanding, technical coordination and site execution
              together, delivering residential, commercial, retail and hospitality interiors with
              clean finishing and reliable supervision.
            </Reveal>
            <Reveal as="ul" className="svc-sectors" delay={0.12}>
              {SECTORS.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </Reveal>
          </div>
        </div>

        <ul className="bento">
          {ORDERED.map((s, i) => {
            const f = s.feature;
            return (
              <Reveal
                as="li"
                key={s.num}
                delay={Math.min(i, 6) * 0.05}
                className={`bento-card${f ? ' is-feature' : ''}${i === 0 ? ' is-hero' : ''}`}
              >
                <article className="bento-inner" onPointerMove={trackGlow}>
                  {f && (
                    <div className="bento-media">
                      <Image
                        src={f.image}
                        alt={f.alt}
                        fill
                        sizes="(max-width: 700px) 92vw, (max-width: 1100px) 92vw, 50vw"
                        style={{ objectFit: 'cover' }}
                      />
                    </div>
                  )}
                  <span className="bento-glow" aria-hidden="true" />

                  <div className="bento-top">
                    <span className="bento-num">{s.num}</span>
                    {!f && (
                      <span
                        className="bento-icon"
                        aria-hidden="true"
                        dangerouslySetInnerHTML={{ __html: ICONS[s.icon] }}
                      />
                    )}
                  </div>

                  <div className="bento-body">
                    <h3 className="bento-title">{s.name}</h3>
                    <p className="bento-desc">{s.desc}</p>
                    {f && (
                      <>
                        <ul className="bento-tags">
                          {f.tags.map((t) => (
                            <li key={t}>{t}</li>
                          ))}
                        </ul>
                        <a href={f.href} data-collection={f.collection} className="bento-link">
                          {f.cta} <span aria-hidden="true">→</span>
                        </a>
                        {serviceByNum(s.num) && (
                          <a href={`/services/${serviceByNum(s.num)!.slug}/`} className="bento-link bento-more">
                            Service details <span aria-hidden="true">→</span>
                          </a>
                        )}
                      </>
                    )}
                    {!f && serviceByNum(s.num) && (
                      <a href={`/services/${serviceByNum(s.num)!.slug}/`} className="bento-link bento-more">
                        Learn more <span aria-hidden="true">→</span>
                      </a>
                    )}
                  </div>
                </article>
              </Reveal>
            );
          })}
        </ul>

        <Reveal className="svc-cta">
          <p>
            Not sure which service you need? <span>We&apos;ll assess the space with you on site.</span>
          </p>
          <div className="cta-row">
            <a href="/services/" className="cta-btn">
              All services <span className="arrow" />
            </a>
            <a href="#enquiry" className="cta-btn solid">
              Book a free site visit <span className="arrow" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
