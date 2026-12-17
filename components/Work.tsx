'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { Reveal, RevealLine } from './Reveal';
import PhotoViewer from './PhotoViewer';
import ProjectFilm from './ProjectFilm';
import { projectPageById } from '@/lib/pages';
import { PROJECTS, isRenderProject, projectPlace } from '@/lib/data';

const pad = (n: number) => String(n).padStart(2, '0');

const Arrow = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
    <path d="M7 17L17 7M9 7h8v8" />
  </svg>
);

/**
 * "Work in focus": project collections.
 * Left: the list of projects. Right: the selected project with three photos in
 * a staggered layout; any photo, or "Open photo collection", opens the
 * full-screen viewer with every photo of that project.
 *
 * Links elsewhere on the page can pick a collection with
 * <a href="#work" data-collection="oud-metha">.
 */
export default function Work() {
  const [pi, setPi] = useState(0);
  const [viewer, setViewer] = useState<number | null>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const project = PROJECTS[pi];
  const shown = project.slides.slice(0, 3);
  const more = project.slides.length - shown.length;

  // Deep links from other sections (e.g. the Services cards).
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement | null)?.closest?.('a[data-collection]');
      const id = a?.getAttribute('data-collection');
      const i = PROJECTS.findIndex((p) => p.id === id);
      if (i >= 0) setPi(i);
    };
    document.addEventListener('click', onClick, true);
    return () => document.removeEventListener('click', onClick, true);
  }, []);

  // Arrow keys move between collections (standard tab-list behaviour).
  const onTabKey = (e: React.KeyboardEvent, i: number) => {
    const d = e.key === 'ArrowDown' || e.key === 'ArrowRight' ? 1 : e.key === 'ArrowUp' || e.key === 'ArrowLeft' ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    const n = (i + d + PROJECTS.length) % PROJECTS.length;
    setPi(n);
    tabRefs.current[n]?.focus();
  };

  return (
    <section id="work" className="section" data-section="work">
      <div className="max-w-[1500px] w-full mx-auto">
        <header className="wk-head">
          <div>
            <Reveal className="wk-kicker">
              <span className="wk-dot" /> Selected works · Project atlas
            </Reveal>
            <h2 className="wk-h2 font-display">
              <RevealLine>Work in</RevealLine>{' '}
              <RevealLine delay={0.08}>
                <em>focus.</em>
              </RevealLine>
            </h2>
          </div>
          <Reveal as="p" className="wk-intro" delay={0.1}>
            Explore our work through the spaces, craftsmanship and details that define each project.
          </Reveal>
        </header>

        <div className="wk-rule">
          <span>
            <b>01 — {pad(PROJECTS.length)}</b> / Collections
          </span>
          <span className="wk-rule-hint">Select a collection to explore ↘</span>
        </div>

        <div className="wk-grid">
          <aside className="wk-side">
            <div className="wk-list" role="tablist" aria-label="Project collections" aria-orientation="vertical">
              {PROJECTS.map((p, i) => (
                <button
                  key={p.id}
                  ref={(el) => {
                    tabRefs.current[i] = el;
                  }}
                  type="button"
                  role="tab"
                  id={`wk-tab-${p.id}`}
                  aria-selected={i === pi}
                  aria-controls="wk-panel"
                  tabIndex={i === pi ? 0 : -1}
                  className={`wk-item${i === pi ? ' is-on' : ''}`}
                  onClick={() => setPi(i)}
                  onKeyDown={(e) => onTabKey(e, i)}
                >
                  <span className="wk-item-n">{pad(i + 1)}</span>
                  <span className="wk-item-text">
                    <span className="wk-item-name">{p.name}</span>
                    <span className="wk-item-cat">{p.category}</span>
                  </span>
                  <span className="wk-item-arrow">
                    <Arrow />
                  </span>
                </button>
              ))}
            </div>

            <div className="wk-note">
              <div className="wk-kicker">
                <span className="wk-dot" /> The details matter
              </div>
              <p>From the first concept to the final finishing touches. Explore each photograph at full size.</p>
            </div>
          </aside>

          <div
            className="wk-stage"
            id="wk-panel"
            role="tabpanel"
            aria-labelledby={`wk-tab-${project.id}`}
            key={project.id}
          >
            <div className="wk-stage-head">
              <div>
                <div className="wk-kicker">
                  <span className="wk-dot" /> {project.category} / {project.film ? 'Project film' : isRenderProject(project) ? '3D renders' : 'Project photographs'}
                </div>
                <h3 className="wk-title font-display">{project.name}</h3>
              </div>
              <div className="wk-loc">
                {projectPlace(project)} · {project.film ? `${project.film.length} ${isRenderProject(project) ? 'walkthrough' : 'film'}` : `${project.slides.length} views`}
              </div>
            </div>

            {project.film ? (
              <ProjectFilm project={project} className="wk-film" />
            ) : (
            <div className="wk-photos">
              {shown.map((s, i) => (
                <button
                  key={s.src}
                  type="button"
                  className={`wk-photo wk-photo-${i + 1}`}
                  style={{ ['--d' as string]: `${i * 0.08}s` }}
                  onClick={() => setViewer(i)}
                  aria-label={`${s.label}. View full screen`}
                >
                  <Image
                    src={s.src}
                    alt={s.alt}
                    fill
                    sizes={i === 0 ? '(max-width: 899px) 92vw, 42vw' : '(max-width: 899px) 46vw, 20vw'}
                    style={{ objectFit: 'cover' }}
                  />
                  <span className="wk-photo-shade" aria-hidden="true" />
                  <span className="wk-badge">{pad(i + 1)}</span>
                  {i === shown.length - 1 && more > 0 && <span className="wk-more">+{more} photos</span>}
                  <span className="wk-cap">{s.label}</span>
                  <span className="wk-open" aria-hidden="true">
                    <Arrow />
                  </span>
                </button>
              ))}
            </div>
            )}

            <div className="wk-foot">
              <p>{project.summary}</p>
              <div className="wk-links">
                {!project.film && (
                  <button type="button" className="wk-link" onClick={() => setViewer(0)}>
                    Open photo collection <Arrow />
                  </button>
                )}
                {projectPageById(project.id) && (
                  <a className="wk-link" href={`/projects/${projectPageById(project.id)!.slug}/`}>
                    Project details <Arrow />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {viewer !== null && (
        <PhotoViewer
          slides={project.slides}
          index={viewer}
          title={project.name}
          onIndex={setViewer}
          onClose={() => setViewer(null)}
        />
      )}
    </section>
  );
}
