export const dynamic = 'force-static';

import type { MetadataRoute } from 'next';
import { PROJECTS } from '@/lib/data';
import { PROJECT_PAGES, SERVICE_PAGES, projectFor } from '@/lib/pages';
import { abs } from '@/lib/seo';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    {
      url: abs('/'),
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 1,
      // Project photos, so they can be found in Google Images.
      images: [
        abs('/assets/og.jpg'),
        ...PROJECTS.flatMap((p) => p.slides).map((s) => abs(s.src)),
        abs('/assets/team/ameer-ali.webp'),
      ],
    },
    {
      url: abs('/services/'),
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    ...SERVICE_PAGES.map((s) => ({
      url: abs(`/services/${s.slug}/`),
      lastModified: now,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
      images: [abs(s.image.src)],
    })),
    ...PROJECT_PAGES.map((p) => ({
      url: abs(`/projects/${p.slug}/`),
      lastModified: now,
      changeFrequency: 'monthly' as const,
      priority: 0.7,
      images: projectFor(p).slides.map((s) => abs(s.src)),
    })),
  ];
}
