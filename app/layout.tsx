import type { Metadata, Viewport } from 'next';
import { Bodoni_Moda, Manrope } from 'next/font/google';
import Script from 'next/script';
import './globals.css';
import { SERVICES } from '@/lib/data';
import { serviceByNum } from '@/lib/pages';

const bodoni = Bodoni_Moda({
  subsets: ['latin'],
  // Bodoni Moda's lightest available weight is 400; CSS font-weight:300 falls back to it.
  weight: ['400', '500', '600'],
  style: ['normal', 'italic'],
  variable: '--font-bodoni',
  display: 'swap',
});

const manrope = Manrope({
  subsets: ['latin'],
  weight: ['200', '300', '400', '500', '600', '700'],
  variable: '--font-manrope',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://zinatalruh.com'),
  // ~60 chars so it is not cut off in search results; main keyword first.
  title: 'Interior Fit-Out & Renovation Company in Dubai | Zinat Al Ruh',
  // ~155 chars: what we do, where, and a reason to click.
  description:
    'Interior fit-out, renovation and design consultation in Dubai for homes, offices, retail and hospitality across the UAE. Book a free site visit today.',
  keywords:
    'interior fit-out Dubai, fit-out contractor UAE, luxury interior contractor Dubai, renovation Deira, glass and aluminium UAE, flooring works Dubai, design consultant Dubai, technical services LLC, site work contractor UAE, Zinat Al Ruh',
  authors: [{ name: 'Zinat Al Ruh Technical Services LLC' }],
  robots: { index: true, follow: true, 'max-image-preview': 'large' },
  // Favicon + apple-touch icons are provided by the app/icon.png and
  // app/apple-icon.png file conventions (auto-wired by Next.js).
  openGraph: {
    type: 'website',
    locale: 'en_AE',
    siteName: 'Zinat Al Ruh Technical Services',
    title: 'Zinat Al Ruh — Premium Interior Fit-Out, Dubai',
    description:
      'Design. Build. Supervise. Deliver. Turnkey interior fit-out, design consultancy and site supervision across the UAE.',
    url: 'https://zinatalruh.com/',
    images: [
      {
        url: 'https://zinatalruh.com/assets/og.jpg',
        width: 1200,
        height: 630,
        alt: 'Zinat Al Ruh — Premium Interior Fit-Out, Dubai',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Zinat Al Ruh — Premium Interior Fit-Out, Dubai UAE',
    description: 'Design. Build. Supervise. Deliver.',
    images: ['https://zinatalruh.com/assets/og.jpg'],
  },
  // Google Business Profile website verification, and the region the business serves.
  other: {
    'business-profile-verification': 'bgIRgGJbV90BiORQNG2vt-l3dJN5fnPFo3PK-2ILsLw',
    'geo.region': 'AE-DU',
    'geo.placename': 'Dubai',
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  themeColor: '#001a2b',
};

const GA_MEASUREMENT_ID = 'G-L8RYJ29T70';

const SITE = 'https://zinatalruh.com/';
const ORG_ID = `${SITE}#business`;

// Site-wide graph: the business and the website. Each page adds its own
// WebPage (and FAQPage where it shows FAQs) that points back to these ids.
// Everything here is also visible on the page (Google requires that).
const JSON_LD = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'GeneralContractor',
      '@id': ORG_ID,
      name: 'Zinat Al Ruh Technical Services LLC',
      alternateName: 'Zinat Al Ruh',
      url: SITE,
      logo: `${SITE}assets/logo-color.png`,
      image: `${SITE}assets/og.jpg`,
      telephone: '+971-58-525-8199',
      email: 'sales@zinatalruh.com',
      description:
        'Dubai-based interior fit-out and technical services company delivering residential, commercial, retail and hospitality projects across the UAE.',
      slogan: 'Design. Build. Supervise. Deliver.',
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Deira',
        addressLocality: 'Dubai',
        addressRegion: 'Dubai',
        addressCountry: 'AE',
      },
      areaServed: ['Dubai', 'Abu Dhabi', 'Sharjah', 'Ajman', 'Ras Al Khaimah', 'Fujairah', 'Umm Al Quwain'].map(
        (name) => ({ '@type': 'AdministrativeArea', name })
      ),
      priceRange: '$$$$',
      contactPoint: {
        '@type': 'ContactPoint',
        telephone: '+971-58-525-8199',
        email: 'sales@zinatalruh.com',
        contactType: 'sales',
        areaServed: 'AE',
        availableLanguage: ['English'],
      },
      // Google Business Profile listing, so Google ties the site to the Maps entry.
      // Permanent Maps link by listing ID (CID), plus the Knowledge Graph entity ID,
      // so Google and AI answer engines tie this website to the same business.
      hasMap: 'https://www.google.com/maps?cid=14530084241874175367',
      sameAs: [
        'https://www.instagram.com/zinat_alruh',
        'https://www.linkedin.com/company/zinatalruh/',
        'https://www.facebook.com/zinatalruh',
        'https://www.google.com/maps?cid=14530084241874175367',
        'https://www.google.com/search?kgmid=/g/11yrchgfjl',
      ],
      employee: {
        '@type': 'Person',
        name: 'Ameer Ali',
        jobTitle: 'Operations Manager',
        image: `${SITE}assets/team/ameer-ali.webp`,
      },
      knowsAbout: ['Interior fit-out', 'Office renovation', 'Villa and apartment renovation', 'Glass and aluminium works', 'Flooring', 'Custom joinery', 'MEP coordination', 'Interior design', '3D visualisation', 'Site supervision'],
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Interior fit-out and technical services',
        itemListElement: SERVICES.map((s) => ({
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: s.name,
            description: s.desc,
            url: `${SITE}services/${serviceByNum(s.num)?.slug}/`,
            areaServed: { '@type': 'Country', name: 'United Arab Emirates' },
            provider: { '@id': ORG_ID },
          },
        })),
      },
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE}#website`,
      url: SITE,
      name: 'Zinat Al Ruh',
      inLanguage: 'en-AE',
      publisher: { '@id': ORG_ID },
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${bodoni.variable} ${manrope.variable}`}>
      <head>
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${GA_MEASUREMENT_ID}');
          `}
        </Script>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD).replace(/</g, '\\u003c') }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
