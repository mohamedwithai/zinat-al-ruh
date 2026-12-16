'use client';

import { Reveal } from './Reveal';
import { FAQS } from '@/lib/data';

/**
 * Frequently asked questions. Uses native <details> so every answer is in the
 * HTML (readable by search engines and AI answer tools) and works without JS.
 * The same FAQS data feeds the FAQPage structured data in app/layout.tsx.
 */
export default function Faq() {
  return (
    <section id="faq" className="section section-tight" data-section="faq">
      <div className="max-w-[1500px] w-full mx-auto faq-wrap">
        <div className="faq-head">
          <Reveal className="eyebrow">QUESTIONS</Reveal>
          <Reveal as="h2" className="faq-h2 font-display" delay={0.05}>
            Frequently asked <em>questions</em>
          </Reveal>
          <Reveal as="p" className="sec-lead mt-6" delay={0.1}>
            Can&apos;t find your answer? Call{' '}
            <a href="tel:+971585258199" className="faq-inline">+971 58 525 8199</a> or{' '}
            <a href="#enquiry" className="faq-inline">send an enquiry</a>.
          </Reveal>
        </div>

        <div className="faq-list">
          {FAQS.map((f, i) => (
            <Reveal key={f.q} delay={Math.min(i, 5) * 0.04}>
              <details className="faq-item" open={i === 0}>
                <summary>
                  <span className="faq-n">{String(i + 1).padStart(2, '0')}</span>
                  <h3 className="faq-q">{f.q}</h3>
                  <span className="faq-plus" aria-hidden="true" />
                </summary>
                <p className="faq-a">{f.a}</p>
              </details>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
