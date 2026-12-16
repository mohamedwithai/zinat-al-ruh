'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { createPortal } from 'react-dom';
import type { Project } from '@/lib/data';
import { useScroll } from './ScrollProvider';

interface GalleryProps {
  /** One or more projects. With several, tabs above the photos switch between them. */
  projects: Project[];
  autoAdvanceMs: number;
  /** Short name for the set, e.g. "Completed sites" (toolbar + dialog label). */
  title: string;
}

const pad = (n: number) => String(n).padStart(2, '0');
const isNarrow = () => typeof window !== 'undefined' && window.matchMedia('(max-width: 899px)').matches;

/**
 * Project showcase.
 * Desktop: expanding panels. Hovering or focusing a panel opens it; clicking
 * the open panel shows the photo full screen.
 * Mobile: a swipeable strip of tall cards; tapping one opens it full screen.
 */
export default function Gallery({ projects, autoAdvanceMs, title }: GalleryProps) {
  const [pi, setPi] = useState(0);
  const project = projects[pi];
  const slides = project.slides;
  const count = slides.length;
  const [active, setActive] = useState(0);
  const [viewer, setViewer] = useState<number | null>(null);
  const [stripIdx, setStripIdx] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);
  const stripRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const hovering = useRef(false);
  const inView = useRef(false);
  const touchX = useRef<number | null>(null);
  const { lenis } = useScroll();
  // Phone layout flag, set after mount so the prerendered HTML always matches.
  const [narrow, setNarrow] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 899px)');
    const on = () => setNarrow(mq.matches);
    on();
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);

  // Auto-advance the open panel while the gallery is on screen and not being
  // used. Off for visitors who prefer reduced motion and on phones.
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const io = new IntersectionObserver(([e]) => (inView.current = e.isIntersecting), { threshold: 0.35 });
    io.observe(root);
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const id = setInterval(() => {
      if (reduce || isNarrow() || hovering.current || !inView.current || viewer !== null) return;
      setActive((a) => (a + 1) % count);
    }, autoAdvanceMs);
    return () => {
      io.disconnect();
      clearInterval(id);
    };
  }, [autoAdvanceMs, count, viewer]);

  // Mobile strip: keep the counter in step with the swipe position.
  const onStripScroll = () => {
    const s = stripRef.current;
    if (!s || !s.firstElementChild) return;
    const w = (s.firstElementChild as HTMLElement).offsetWidth + 12;
    setStripIdx(Math.max(0, Math.min(count - 1, Math.round(s.scrollLeft / w))));
  };

  const showProject = (i: number) => {
    if (i === pi) return;
    setPi(i);
    setActive(0);
    setStripIdx(0);
    stripRef.current?.scrollTo({ left: 0 });
  };

  // ----- full-screen viewer -----
  const open = (i: number) => setViewer(i);
  const close = useCallback(() => setViewer(null), []);
  const step = useCallback((d: number) => setViewer((v) => (v === null ? v : (v + d + count) % count)), [count]);

  useEffect(() => {
    if (viewer === null) return;
    lenis.current?.stop();
    const prevFocus = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
      else if (e.key === 'ArrowRight') step(1);
      else if (e.key === 'ArrowLeft') step(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      lenis.current?.start();
      prevFocus?.focus?.({ preventScroll: true });
    };
    // Only re-run when the viewer opens or closes, not on every photo change.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [viewer === null]);

  const shown = viewer === null ? null : slides[viewer];

  return (
    <div className="showcase" ref={rootRef}>
      {projects.length > 1 && (
        <div className="sc-tabs" role="tablist" aria-label={title}>
          {projects.map((pr, i) => (
            <button
              key={pr.id}
              type="button"
              role="tab"
              aria-selected={i === pi}
              className={`sc-tab${i === pi ? ' is-on' : ''}`}
              onClick={() => showProject(i)}
            >
              {pr.name} <span>{pad(pr.slides.length)}</span>
            </button>
          ))}
        </div>
      )}

      <div className="sc-project" key={`head-${project.id}`}>
        <div>
          <div className="sc-meta">{project.meta}</div>
          <h3 className="sc-project-name">{project.name}</h3>
        </div>
        {project.summary && <p className="sc-project-sum">{project.summary}</p>}
      </div>

      <div className="sc-bar">
        <span className="sc-count">
          {projects.length > 1 ? 'Photos' : title} <b>{pad(count)}</b>
        </span>
        <span className="sc-hint sc-hint-desk">Hover to explore · click to enlarge</span>
        <span className="sc-hint sc-hint-mob">
          Swipe <b>{pad(stripIdx + 1)}</b> / {pad(count)}
        </span>
      </div>

      <div
        className="sc-panels"
        key={`panels-${project.id}`}
        ref={stripRef}
        onScroll={onStripScroll}
        onMouseEnter={() => (hovering.current = true)}
        onMouseLeave={() => (hovering.current = false)}
      >
        {slides.map((s, i) => (
          <button
            type="button"
            key={s.src}
            className={`sc-panel${i === active ? ' is-active' : ''}`}
            onMouseEnter={() => setActive(i)}
            onFocus={() => setActive(i)}
            onClick={() => (i === active || isNarrow() ? open(i) : setActive(i))}
            aria-label={`${s.label}. View full screen`}
          >
            <Image
              src={s.src}
              alt={s.alt}
              fill
              sizes="(max-width: 899px) 82vw, 60vw"
              loading={i < 2 ? 'eager' : 'lazy'}
              style={{ objectFit: 'cover' }}
            />
            <span className="sc-shade" aria-hidden="true" />
            <span className="sc-vlabel" aria-hidden="true">
              <i>{pad(i + 1)}</i> {s.label}
            </span>
            <span className="sc-cap">
              <span className="sc-meta">{s.meta}</span>
              <span className="sc-label">{s.label}</span>
              <span className="sc-open" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                  <path d="M4 10V4h6M20 14v6h-6M4 4l7 7M20 20l-7-7" />
                </svg>
              </span>
            </span>
          </button>
        ))}
      </div>

      <div className="sc-progress" aria-hidden="true">
        {slides.map((s, i) => (
          <span key={s.src} className={i === (narrow ? stripIdx : active) ? 'is-on' : ''} />
        ))}
      </div>

      {/* Rendered on <body> so it sits above the fixed header. */}
      {shown && viewer !== null && createPortal(
        <div
          className="sc-viewer"
          role="dialog"
          aria-modal="true"
          aria-label={`${project.name}: ${shown.label}`}
          data-lenis-prevent
          onClick={close}
          onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
          onTouchEnd={(e) => {
            if (touchX.current === null) return;
            const dx = e.changedTouches[0].clientX - touchX.current;
            touchX.current = null;
            if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
          }}
        >
          <div className="sc-viewer-img" onClick={(e) => e.stopPropagation()}>
            <Image
              key={shown.src}
              src={shown.src}
              alt={shown.alt}
              fill
              sizes="100vw"
              style={{ objectFit: 'contain' }}
            />
          </div>
          <div className="sc-viewer-cap" onClick={(e) => e.stopPropagation()}>
            <div>
              <div className="sc-meta">{shown.meta}</div>
              <div className="sc-label">{shown.label}</div>
            </div>
            <div className="sc-viewer-count">
              {pad(viewer + 1)} <span>/ {pad(count)}</span>
            </div>
          </div>
          <button
            ref={closeRef}
            type="button"
            className="sc-btn sc-close"
            aria-label="Close"
            onClick={(e) => {
              e.stopPropagation();
              close();
            }}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
          <button
            type="button"
            className="sc-btn sc-prev"
            aria-label="Previous photo"
            onClick={(e) => {
              e.stopPropagation();
              step(-1);
            }}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
              <path d="M15 5l-7 7 7 7" />
            </svg>
          </button>
          <button
            type="button"
            className="sc-btn sc-next"
            aria-label="Next photo"
            onClick={(e) => {
              e.stopPropagation();
              step(1);
            }}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
              <path d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>,
        document.body
      )}
    </div>
  );
}
