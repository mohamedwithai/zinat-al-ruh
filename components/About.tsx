'use client';

import Image from 'next/image';
import { Reveal, RevealLine } from './Reveal';
import StatCounter from './StatCounter';

// Line icons, drawn in the gold accent via currentColor.
const ic = (d: string) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={d} />
  </svg>
);
const ICON = {
  handshake: ic('m11 17 2 2a1 1 0 1 0 3-3M14 14l2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4M21 3l1 11h-2M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3M3 4h8'),
  pin: ic('M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21zM12 12.2a2.7 2.7 0 1 0 0-5.4 2.7 2.7 0 0 0 0 5.4z'),
  layers: ic('M12 3l9 5-9 5-9-5 9-5zM3 12.5l9 5 9-5M3 16.5l9 5 9-5'),
  helmet: ic('M10 10V5a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v5M14 6a6 6 0 0 1 6 6v3M4 15v-3a6 6 0 0 1 6-6M2 15h20v2a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1z'),
  people: ic('M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM3 20a6 6 0 0 1 12 0M16 11a2.5 2.5 0 1 0 0-5M18 20a5 5 0 0 0-3-4.6M6.5 8a2.5 2.5 0 1 1 0-5'),
  target: ic('M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 3v4M12 17v4M3 12h4M17 12h4M12 13.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3z'),
  shield: ic('M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6l8-3zM8.5 12l2.5 2.5 4.5-5'),
};

const VALUES = [
  { icon: ICON.people, title: 'Client First', text: 'Built around your vision.' },
  { icon: ICON.target, title: 'Precision', text: 'Excellence in every detail.' },
  { icon: ICON.shield, title: 'Accountability', text: 'Reliable delivery from start to finish.' },
];

export default function About() {
  return (
    <section id="about" className="section" data-section="about">
      <div className="max-w-[1500px] w-full mx-auto">
        {/* Intro: who we are (kept for search engines and first-time visitors) */}
        <div className="ab-intro">
          <Reveal as="h2" className="eyebrow">ABOUT ZINAT AL RUH</Reveal>
          <div className="ab-intro-cols">
            <Reveal as="p">
              Zinat Al Ruh Technical Services LLC is a Dubai-based interior fit-out and technical
              services company delivering residential, commercial, retail and hospitality projects
              across the UAE.
            </Reveal>
            <Reveal as="p" delay={0.05}>
              We support clients from initial site assessment to final execution, offering practical
              solutions for interior works, fit-out coordination, finishing, maintenance and technical
              installations, with a focus on precision, reliable site supervision and quality materials.
            </Reveal>
          </div>
        </div>

        {/* Stats strip */}
        <Reveal as="ul" className="ab-stats">
          <li className="ab-stat">
            <span className="ab-stat-num">
              <StatCounter value={100} suffix="%" />
            </span>
            <span className="ab-stat-ic">{ICON.handshake}</span>
            <span className="ab-stat-label">In-house{' '}<br />Coordination</span>
          </li>
          <li className="ab-stat">
            <span className="ab-stat-num">
              <StatCounter value={7} digits={2} />
            </span>
            <span className="ab-stat-ic">{ICON.pin}</span>
            <span className="ab-stat-label">Emirates{' '}<br />Served</span>
          </li>
          <li className="ab-stat">
            <span className="ab-stat-num">
              <StatCounter value={4} digits={2} />
            </span>
            <span className="ab-stat-ic">{ICON.layers}</span>
            <span className="ab-stat-label">Industry{' '}<br />Sectors</span>
          </li>
          <li className="ab-stat ab-stat-wide">
            <span className="ab-stat-ic">{ICON.helmet}</span>
            <span className="ab-stat-text">
              <span className="ab-stat-big font-display">End-to-End</span>
              <span className="ab-stat-sub">Project Delivery</span>
            </span>
          </li>
        </Reveal>

        <div className="ab-split">
          {/* Philosophy */}
          <div className="ab-philo">
            <Reveal className="eyebrow">OUR PHILOSOPHY</Reveal>
            <h3 className="ab-philo-h font-display">
              <RevealLine>Every detail matters.</RevealLine>
              <br />
              <RevealLine delay={0.08}>
                Every space has a <em>purpose.</em>
              </RevealLine>
            </h3>
            <ul className="ab-values">
              {VALUES.map((v, i) => (
                <Reveal as="li" key={v.title} className="ab-value" delay={0.06 * i}>
                  <span className="ab-value-ic">{v.icon}</span>
                  <span className="ab-value-t">{v.title}</span>
                  <span className="ab-value-p">{v.text}</span>
                </Reveal>
              ))}
            </ul>
          </div>

          {/* Leadership */}
          <div className="ab-lead">
            <Reveal className="eyebrow">OUR LEADERSHIP</Reveal>
            <Reveal as="article" className="ab-person" delay={0.05}>
              <div className="ab-photo">
                <Image
                  src="/assets/team/ameer-ali.webp"
                  alt="Ameer Ali, Operations Manager at Zinat Al Ruh Technical Services"
                  fill
                  sizes="(max-width: 600px) 60vw, 220px"
                  style={{ objectFit: 'cover', objectPosition: 'center top' }}
                />
              </div>
              <div className="ab-person-info">
                <h3 className="ab-name font-display">
                  Ameer <em>Ali</em>
                </h3>
                <div className="ab-role">Operations Manager</div>
                <p className="ab-bio">
                  Leading project execution with a strong focus on operational excellence, client
                  coordination and quality delivery across fit-out projects.
                </p>
                <ul className="ab-tags">
                  <li>Planning</li>
                  <li>Execution</li>
                  <li>Quality Control</li>
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
