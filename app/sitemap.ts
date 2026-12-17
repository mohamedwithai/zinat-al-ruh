export const dynamic = 'force-static';

import type { MetadataRoute } from 'next';
import { PROJECTS } from '@/lib/data';
import { PROJECT_PAGES, SERVICE_PAGES, projectFor } from '@/lib/pages';
import { CONTENT_UPDATED, abs } from '@/lib/seo';
import { AREA_PAGES, COST_GUIDE } from '@/lib/guides';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date(CONTENT_UPDATED);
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
    {
      url: abs(`/guides/${COST_GUIDE.slug}/`),
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.8,
      images: [abs('/assets/video/jvt-office-renovation-poster.webp')],
    },
    ...AREA_PAGES.map((a) => ({
      url: abs(`/areas/${a.slug}/`),
      lastModified: now,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
      images: [abs(a.image.src)],
    })),
    ...PROJECT_PAGES.map((p) => ({
      url: abs(`/projects/${p.slug}/`),
      lastModified: now,
      changeFrequency: 'monthly' as const,
      priority: 0.7,
      images: projectFor(p).slides.map((s) => abs(s.src)),
      // The project film, so it can appear in Google video results.
      ...(projectFor(p).film && {
        videos: [
          {
            title: projectFor(p).name,
            description: p.lead,
            thumbnail_loc: abs(projectFor(p).slides[0].src),
            content_loc: abs(projectFor(p).film!.src),
            duration: Number(projectFor(p).film!.duration.replace(/\D/g, '')),
            publication_date: projectFor(p).film!.uploadDate,
          },
        ],
      }),
    })),
  ];
}
