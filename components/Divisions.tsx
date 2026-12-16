'use client';

import type { ReactNode } from 'react';
import { Reveal, RevealLine } from './Reveal';

interface Division {
  /** Anchor id, used by the menu (#site-work, #design-consultant). */
  id: string;
  num: string;
  tag: string;
  heading: [ReactNode, ReactNode];
  tagline: string;
  detail: ReactNode;
  list: string[];
  /** Project collection opened in "Work in focus". */
  collection: string;
  cta: string;
}

const DIVISIONS: Division[] = [
  {
    id: 'site-work',
    num: '01',
    tag: 'Division 01 — Site Work',
    heading: [
      'Execution Managed',
      <>
        on Site, <em>Finished to Brief.</em>
      </>,
    ],
    tagline: 'Residential & commercial · delivered across the UAE',
    detail: (
      <>
        Real spaces, completed and handed over. Our <strong>site work</strong> covers fit-out, joinery,
        MEP coordination, gypsum, painting, flooring, glass works and final finishing for residential
        and commercial projects across the UAE.
      </>
    ),
    list: [
      'Full Residential Fit-Out',
      'Renovation & Finishing Works',
      'Joinery & Custom Carpentry',
      'MEP Coordination',
      'Gypsum, Painting & Ceiling Works',
      'Final Handover Support',
    ],
    collection: 'oud-metha',
    cta: 'See completed projects',
  },
  {
    id: 'design-consultant',
    num: '02',
    tag: 'Division 02 — Design',
    heading: [
      'Concept, Space Planning',
      <>
        &amp; <em>Visual Direction</em> Before Build.
      </>,
    ],
    tagline: 'From first sketch to issued drawings',
    detail: (
      <>
        Our <strong>design consultation</strong> supports clients with space planning, material
        direction, mood boards, photoreal 3D visualisation and practical design guidance before site
        execution begins.
      </>
    ),
    list: [
      'Concept & Space Planning',
      'Photoreal 3D Visualisation',
      'Material & Finish Boards',
      'Budget-Based Design Direction',
      'Client Presentation Support',
    ],
    collection: 'villa-concept',
    cta: 'See design renders',
  },
];

/** The two divisions, side by side on desktop and stacked on phones. */
export default function Divisions() {
  return (
    <section className="section section-tight dv-section" data-section="divisions" aria-label="Our divisions">
      <div className="max-w-[1500px] w-full mx-auto dv-grid">
        {DIVISIONS.map((d, i) => (
          <article key={d.id} id={d.id} className="div-frame dv-card">
            <div className="div-blueprint" />
            <div className="div-bg-number" aria-hidden="true">
              {d.num}
            </div>
            <div className="dv-body">
              <Reveal className="div-tag" delay={i * 0.06}>
                <span className="dot" /> {d.tag.toUpperCase()}
              </Reveal>
              <h2 className="h2-xl dv-h">
                <RevealLine>{d.heading[0]}</RevealLine>
                <br />
                <RevealLine delay={0.06}>{d.heading[1]}</RevealLine>
              </h2>
              <Reveal as="p" className="div-tagline">
                {d.tagline}
              </Reveal>
              <Reveal as="p" className="div-detail dv-detail" delay={0.05}>
                {d.detail}
              </Reveal>
              <Reveal as="ul" className="div-list dv-list" delay={0.08}>
                {d.list.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </Reveal>
              <a href="#work" data-collection={d.collection} className="bento-link dv-link">
                {d.cta} <span aria-hidden="true">→</span>
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
