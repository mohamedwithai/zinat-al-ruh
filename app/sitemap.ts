export const dynamic = 'force-static';

import type { MetadataRoute } from 'next';
import { SITE_PROJECTS, DESIGN_PROJECTS } from '@/lib/data';

const SITE_URL = 'https://zinatalruh.com';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${SITE_URL}/`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 1,
      // Project photos, so they can be found in Google Images.
      images: [
        `${SITE_URL}/assets/og.jpg`,
        ...[...SITE_PROJECTS, ...DESIGN_PROJECTS].flatMap((p) => p.slides).map((s) => `${SITE_URL}${s.src}`),
        `${SITE_URL}/assets/team/ameer-ali.jpg`,
      ],
    },
  ];
}
