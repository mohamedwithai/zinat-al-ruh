/**
 * Cloudflare Worker in front of the static site.
 *
 * Every request that matches a file in ./out is served straight from static
 * assets and never reaches this code. The Worker only runs for paths with no
 * matching file:
 *
 *   /api/instagram  the latest Instagram posts, from a Behold JSON feed
 *   anything else   handed back to the assets binding, so the 404 page still works
 *
 * The Instagram feed is cached at the edge for an hour. Behold's free plan
 * counts every feed request, so this keeps usage near 24 requests a day no
 * matter how many people visit. If the feed is not configured or is down, the
 * endpoint answers 204/503 and the website simply hides the section.
 */

const CACHE_SECONDS = 60 * 60;
const MAX_POSTS = 6;

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    if (url.pathname === '/api/instagram' || url.pathname === '/api/instagram/') {
      return instagram(request, env, ctx);
    }
    return env.ASSETS.fetch(request);
  },
};

async function instagram(request, env, ctx) {
  const feedId = (env.BEHOLD_FEED_ID || '').trim();
  if (!feedId) return new Response(null, { status: 204 });

  const cache = caches.default;
  const cacheKey = new Request(new URL('/api/instagram', request.url).toString(), { method: 'GET' });
  const cached = await cache.match(cacheKey);
  if (cached) return cached;

  let feed;
  try {
    const upstream = await fetch(`https://feeds.behold.so/${encodeURIComponent(feedId)}`, {
      headers: { Accept: 'application/json' },
    });
    if (!upstream.ok) throw new Error(`Behold answered ${upstream.status}`);
    feed = await upstream.json();
  } catch {
    return json({ posts: [] }, 503, 60);
  }

  const body = { username: feed.username || '', posts: shapePosts(feed.posts) };
  const response = json(body, 200, CACHE_SECONDS);
  ctx.waitUntil(cache.put(cacheKey, response.clone()));
  return response;
}

/** Keep only what the website renders, so the payload stays small. */
export function shapePosts(posts) {
  if (!Array.isArray(posts)) return [];
  return posts
    .map((p) => {
      const sizes = p.sizes || {};
      const image =
        (sizes.medium && sizes.medium.mediaUrl) ||
        (sizes.large && sizes.large.mediaUrl) ||
        (sizes.small && sizes.small.mediaUrl) ||
        p.thumbnailUrl ||
        (p.mediaType === 'VIDEO' ? null : p.mediaUrl) ||
        null;
      const caption = String(p.prunedCaption || p.caption || '')
        .replace(/\s+/g, ' ')
        .trim()
        .replace(/^@?zinat_alruh\s+/i, ''); // some captions start with the account name
      return {
        id: String(p.id || ''),
        // Only https images: anything else is dropped below.
        url: typeof p.permalink === 'string' && p.permalink.startsWith('https://www.instagram.com/') ? p.permalink : '',
        image: safeImage(image),
        alt: String(p.altText || caption || 'Instagram post by Zinat Al Ruh').slice(0, 180),
        caption: caption.length > 140 ? `${caption.slice(0, 137).trimEnd()}…` : caption,
        type: p.isReel ? 'REEL' : String(p.mediaType || 'IMAGE'),
        date: String(p.timestamp || ''),
      };
    })
    .filter((p) => p.id && p.url && p.image)
    .slice(0, MAX_POSTS);
}

/** Accept only https image URLs, so the feed can never point the page at an unsafe address. */
function safeImage(src) {
  try {
    const u = new URL(String(src || ''));
    return u.protocol === 'https:' ? u.toString() : null;
  } catch {
    return null;
  }
}

function json(data, status, maxAge) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': `public, max-age=${maxAge}`,
      'X-Content-Type-Options': 'nosniff',
    },
  });
}
