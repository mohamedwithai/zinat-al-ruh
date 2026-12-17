// Shared constants for metadata and structured data.
export const SITE_URL = 'https://zinatalruh.com';
export const ORG_ID = `${SITE_URL}/#business`; // matches the business node in app/layout.tsx
export const PHONE = '+971585258199';
export const PHONE_DISPLAY = '+971 58 525 8199';
export const EMAIL = 'sales@zinatalruh.com';
export const MAPS_URL = 'https://maps.app.goo.gl/nC7gLs5XKru1xE8u5';

/** Absolute URL for a site path such as "/services/" or "/assets/og.jpg". */
export const abs = (path: string) => `${SITE_URL}${path.startsWith('/') ? path : `/${path}`}`;

/** BreadcrumbList structured data for a page trail. */
export function breadcrumbLd(trail: { name: string; path: string }[]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: trail.map((t, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: t.name,
      item: abs(t.path),
    })),
  };
}
