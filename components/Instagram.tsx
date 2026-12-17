'use client';

import { useEffect, useRef, useState } from 'react';

const PROFILE_URL = 'https://www.instagram.com/zinat_alruh';

type Post = {
  id: string;
  url: string;
  image: string;
  alt: string;
  caption: string;
  type: string;
  date: string;
};

/**
 * Latest Instagram posts, served by the Worker at /api/instagram (a cached
 * Behold feed). Loads only when the visitor scrolls near it, and renders
 * nothing at all if the feed is not connected or cannot be reached, so the
 * page never shows an empty or broken block.
 */
export default function Instagram() {
  const ref = useRef<HTMLElement>(null);
  const [posts, setPosts] = useState<Post[] | null>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    let cancelled = false;
    const load = () =>
      fetch('/api/instagram', { headers: { Accept: 'application/json' } })
        .then((r) => (r.ok && r.status !== 204 ? r.json() : { posts: [] }))
        .then((d: { posts?: Post[] }) => {
          if (!cancelled) setPosts(Array.isArray(d.posts) ? d.posts : []);
        })
        .catch(() => {
          if (!cancelled) setPosts([]);
        });
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          obs.disconnect();
          load();
        }
      },
      { rootMargin: '800px 0px' }
    );
    obs.observe(node);
    return () => {
      cancelled = true;
      obs.disconnect();
    };
  }, []);

  const ready = posts !== null && posts.length > 0;

  return (
    <section
      ref={ref}
      id="instagram"
      className={`section section-tight ig-section${ready ? ' is-ready' : ''}`}
      data-section="instagram"
      aria-label="Latest from Instagram"
      hidden={posts !== null && posts.length === 0}
    >
      {ready && (
        <div className="max-w-[1500px] w-full mx-auto">
          <div className="ig-head">
            <div>
              <div className="wk-kicker">
                <span className="wk-dot" /> On Instagram · @zinat_alruh
              </div>
              <h2 className="ig-h2 font-display">
                Fresh from <em>site.</em>
              </h2>
            </div>
            <a href={PROFILE_URL} target="_blank" rel="noopener" className="cta-btn ig-follow">
              <svg className="btn-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                <rect x="2" y="2" width="20" height="20" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" />
              </svg>
              Follow us <span className="arrow" />
            </a>
          </div>

          <ul className="ig-grid">
            {posts!.map((p, i) => (
              <li key={p.id} style={{ ['--d' as string]: `${i * 0.06}s` }}>
                <a href={p.url} target="_blank" rel="noopener" className="ig-post" aria-label={`Open on Instagram: ${p.alt}`}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={p.image} alt={p.alt} loading="lazy" decoding="async" />
                  {p.type !== 'IMAGE' && (
                    <span className="ig-type" aria-hidden="true">
                      {p.type === 'REEL' || p.type === 'VIDEO' ? (
                        <svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5v13l11-6.5z" /></svg>
                      ) : (
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="7" y="7" width="13" height="13" rx="2" /><path d="M4 16V5a1 1 0 0 1 1-1h11" /></svg>
                      )}
                    </span>
                  )}
                  {p.caption && <span className="ig-cap">{p.caption}</span>}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}
