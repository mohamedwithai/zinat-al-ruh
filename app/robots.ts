export const dynamic = 'force-static';

import type { MetadataRoute } from 'next';

const SITE_URL = 'https://zinatalruh.com';

// AI search and answer engines are welcome: they can only cite or recommend
// the business if they can read the site. Listed by name to make that explicit.
const AI_SEARCH_BOTS = [
  'OAI-SearchBot', // ChatGPT search
  'ChatGPT-User', // ChatGPT browsing on a user's behalf
  'GPTBot', // OpenAI
  'PerplexityBot', // Perplexity
  'Perplexity-User',
  'ClaudeBot', // Anthropic Claude
  'Claude-SearchBot',
  'Claude-User',
  'Google-Extended', // Gemini
  'Applebot-Extended', // Apple Intelligence
  'Bingbot', // Bing and Microsoft Copilot
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: '*', allow: '/' },
      { userAgent: AI_SEARCH_BOTS, allow: '/' },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
