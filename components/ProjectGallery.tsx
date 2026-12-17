'use client';

import { useState } from 'react';
import Image from 'next/image';
import PhotoViewer from './PhotoViewer';
import type { Slide } from '@/lib/data';

/** Every photo of a project in a grid; a tap opens the full-screen viewer. */
export default function ProjectGallery({ slides, title }: { slides: Slide[]; title: string }) {
  const [index, setIndex] = useState<number | null>(null);

  return (
    <>
      <ul className="sp-gallery">
        {slides.map((s, i) => (
          <li key={s.src} className={i === 0 ? 'is-lead' : undefined}>
            <button type="button" className="sp-shot" onClick={() => setIndex(i)} aria-label={`Open photo: ${s.label}`}>
              <Image
                src={s.src}
                alt={s.alt}
                fill
                sizes={i === 0 ? '(max-width: 700px) 92vw, 66vw' : '(max-width: 700px) 46vw, 33vw'}
                style={{ objectFit: 'cover' }}
                priority={i === 0}
              />
              <span className="sp-shot-cap">{s.label}</span>
            </button>
          </li>
        ))}
      </ul>
      {index !== null && (
        <PhotoViewer slides={slides} index={index} title={title} onIndex={setIndex} onClose={() => setIndex(null)} />
      )}
    </>
  );
}
