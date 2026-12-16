'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import { createPortal } from 'react-dom';
import type { Slide } from '@/lib/data';
import { useScroll } from './ScrollProvider';

interface PhotoViewerProps {
  slides: Slide[];
  /** Index of the photo shown. */
  index: number;
  /** Project name, for the dialog's accessible label. */
  title: string;
  onIndex: (i: number) => void;
  onClose: () => void;
}

const pad = (n: number) => String(n).padStart(2, '0');

/**
 * Full-screen photo viewer: arrows, keyboard (left/right, Esc) and swipe.
 * Rendered on <body> so it sits above the fixed header.
 */
export default function PhotoViewer({ slides, index, title, onIndex, onClose }: PhotoViewerProps) {
  const count = slides.length;
  const shown = slides[index];
  const closeRef = useRef<HTMLButtonElement>(null);
  const touchX = useRef<number | null>(null);
  const { lenis } = useScroll();

  // Keep the latest handlers in a ref so the key listener is attached once.
  const nav = useRef({ index, onIndex, onClose, count });
  nav.current = { index, onIndex, onClose, count };
  const step = (d: number) => {
    const n = nav.current;
    n.onIndex((n.index + d + n.count) % n.count);
  };

  useEffect(() => {
    lenis.current?.stop();
    const prevFocus = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') nav.current.onClose();
      else if (e.key === 'ArrowRight') step(1);
      else if (e.key === 'ArrowLeft') step(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      lenis.current?.start();
      prevFocus?.focus?.({ preventScroll: true });
    };
    // Runs once per opening.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (!shown) return null;

  const btn = (cls: string, label: string, path: string, onClick: () => void, ref?: React.Ref<HTMLButtonElement>) => (
    <button
      ref={ref}
      type="button"
      className={`sc-btn ${cls}`}
      aria-label={label}
      onClick={(e) => {
        e.stopPropagation();
        onClick();
      }}
    >
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
        <path d={path} />
      </svg>
    </button>
  );

  return createPortal(
    <div
      className="sc-viewer"
      role="dialog"
      aria-modal="true"
      aria-label={`${title}: ${shown.label}`}
      data-lenis-prevent
      onClick={onClose}
      onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touchX.current === null) return;
        const dx = e.changedTouches[0].clientX - touchX.current;
        touchX.current = null;
        if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
      }}
    >
      <div className="sc-viewer-img" onClick={(e) => e.stopPropagation()}>
        <Image key={shown.src} src={shown.src} alt={shown.alt} fill sizes="100vw" style={{ objectFit: 'contain' }} />
      </div>
      <div className="sc-viewer-cap" onClick={(e) => e.stopPropagation()}>
        <div>
          <div className="sc-meta">{title}</div>
          <div className="sc-label">{shown.label}</div>
        </div>
        <div className="sc-viewer-count">
          {pad(index + 1)} <span>/ {pad(count)}</span>
        </div>
      </div>
      {btn('sc-close', 'Close', 'M6 6l12 12M18 6L6 18', onClose, closeRef)}
      {count > 1 && btn('sc-prev', 'Previous photo', 'M15 5l-7 7 7 7', () => step(-1))}
      {count > 1 && btn('sc-next', 'Next photo', 'M9 5l7 7-7 7', () => step(1))}
    </div>,
    document.body
  );
}
