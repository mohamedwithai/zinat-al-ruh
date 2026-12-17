import type { Metadata } from 'next';
import HomePage from '@/components/HomePage';
import { JsonLd } from '@/components/sp';
import { FAQS } from '@/lib/data';
import { ORG_ID, abs } from '@/lib/seo';

export const metadata: Metadata = {
  alternates: { canonical: abs('/') },
};

// The home page's own entries in the structured-data graph. The business and
// website nodes they point to are defined once in app/layout.tsx.
const LD = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      '@id': abs('/#webpage'),
      url: abs('/'),
      name: 'Interior Fit-Out & Renovation Company in Dubai | Zinat Al Ruh',
      isPartOf: { '@id': abs('/#website') },
      about: { '@id': ORG_ID },
      primaryImageOfPage: abs('/assets/og.jpg'),
      inLanguage: 'en-AE',
    },
    {
      '@type': 'FAQPage',
      '@id': abs('/#faq'),
      mainEntity: FAQS.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    },
  ],
};

export default function Page() {
  return (
    <>
      <JsonLd data={LD} />
      <HomePage />
    </>
  );
}
