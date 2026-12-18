// Content for the office fit-out area pages (JLT & JVT, Deira & Oud Metha).
//
// Prices are the range Zinat Al Ruh confirmed: AED 100 to 200 per sq ft for an
// office fit-out, excluding furniture. Pages only claim projects that exist on
// the site (Oud Metha, JVT).

export const PRICE_MIN = 100;
export const PRICE_MAX = 200;
export const PRICE_RANGE = `AED ${PRICE_MIN} to ${PRICE_MAX} per sq ft`;

const aed = (n: number) => `AED ${n.toLocaleString('en-US')}`;
/** Indicative total for an office size, from the confirmed per-sq-ft range. */
export const budgetFor = (sqft: number) => `${aed(sqft * PRICE_MIN)} to ${aed(sqft * PRICE_MAX)}`;

export interface AreaPage {
  slug: string;
  /** Short area name, used in headings and links. */
  area: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  lead: string;
  body: string[];
  image: { src: string; alt: string };
  /** Project page slugs to show as examples of our office work. */
  projects: string[];
  /** One question specific to the area; the shared questions are added in areaFaqs(). */
  faq: { q: string; a: string };
  topic: string;
}

const JVT_IMG = { src: '/assets/video/jvt-office-renovation-poster.webp', alt: 'Completed office renovation by Zinat Al Ruh in JVT, Dubai, with glass partitions and lounge seating' };

export const AREA_PAGES: AreaPage[] = [
  {
    slug: 'office-fit-out-jlt-jvt',
    area: 'JLT & JVT',
    title: 'Office fit-out in JLT and JVT, Dubai',
    metaTitle: 'Office Fit-Out in JLT & JVT, Dubai | Zinat Al Ruh',
    metaDescription:
      'Office fit-out and renovation in Jumeirah Lake Towers and Jumeirah Village Triangle, Dubai. See our JVT office renovation film. Free site visit.',
    lead: 'Office fit-out and renovation in Jumeirah Lake Towers and Jumeirah Village Triangle, including a JVT office we renovated from strip-out to handover.',
    body: [
      'Jumeirah Lake Towers (JLT) is a district of office and residential towers set around man-made lakes, and home to many companies registered in the DMCC free zone. Jumeirah Village Triangle (JVT) is a growing community nearby, with low-rise commercial buildings alongside its villas and apartments.',
      'In JVT we renovated an office completely. We stripped out the old fit-out, built new ceilings and partitions, re-routed the MEP services and finished the space with glass-partitioned rooms, a boardroom, a lounge and open-plan workstations. The film on the project page follows every stage.',
      'Whether your office is in a JLT tower or a JVT building, the approach is the same: a free site visit, an indicative budget and a clear plan, and then one team on site until handover.',
    ],
    image: JVT_IMG,
    projects: ['jvt-office-renovation-dubai', 'oud-metha-office-fit-out'],
    faq: {
      q: 'Have you worked on offices in JVT?',
      a: 'Yes. We renovated an office in JVT from strip-out to handover, with new ceilings and partitions, re-routed MEP services, glass-partitioned rooms, a boardroom and a new washroom. You can watch the film of the project on our website.',
    },
    topic: 'an office fit-out in JLT or JVT',
  },
  {
    slug: 'office-fit-out-deira-oud-metha',
    area: 'Deira & Oud Metha',
    title: 'Office fit-out in Deira and Oud Metha, Dubai',
    metaTitle: 'Office Fit-Out in Deira & Oud Metha, Dubai | Zinat Al Ruh',
    metaDescription:
      'Office fit-out and renovation in Deira and Oud Metha from a Deira-based team. See our completed Oud Metha office fit-out. Free site visit in Dubai.',
    lead: 'Office fit-out and renovation in Deira and Oud Metha, from a team based in Deira, with a completed Oud Metha office fit-out to show for it.',
    body: [
      'Deira is one of the oldest commercial districts in Dubai, full of established offices, showrooms and trading companies. Oud Metha sits close by in Bur Dubai, near Dubai Healthcare City, with a mix of office buildings and clinics.',
      'Older buildings often need more than new finishes. Ceilings, lighting and air conditioning may need updating, and layouts planned years ago rarely suit how a team works today. We assess this at the site visit, so the budget reflects the real condition of the space.',
      'In Oud Metha we completed a full office fit-out: black-framed glass partitions, private offices with glass fronts and pivot doors, a glass-walled meeting room, and gypsum ceilings with cove lighting coordinated with the air diffusers. Because our office is in Deira, sites in this part of Dubai are close at hand.',
    ],
    image: { src: '/assets/site/07-oud-metha-office-partitions.webp', alt: 'Black-framed glass partitions from our office fit-out in Oud Metha, Dubai' },
    projects: ['oud-metha-office-fit-out', 'jvt-office-renovation-dubai'],
    faq: {
      q: 'Where is your office?',
      a: 'Our office is in Deira, Dubai. We visit sites anywhere in the UAE, and sites in Deira, Oud Metha and Bur Dubai are close to us.',
    },
    topic: 'an office fit-out in Deira or Oud Metha',
  },
];

export const areaBySlug = (slug: string) => AREA_PAGES.find((a) => a.slug === slug);

/** Questions for an area page: its own question plus the shared ones. */
export function areaFaqs(a: AreaPage) {
  return [
    {
      q: `How much does an office fit-out in ${a.area} cost?`,
      a: `Most office fit-outs we quote cost ${PRICE_RANGE}, excluding furniture, so a 1,500 sq ft office would usually be ${budgetFor(1500)}. The exact figure depends on the scope, the finishes and the condition of the unit, and we confirm it after a free site visit.`,
    },
    a.faq,
    {
      q: `Do you offer free site visits in ${a.area}?`,
      a: `Yes. We visit your office in ${a.area} at no cost, look at the space and what you need, and then send an indicative budget and a delivery plan, with no obligation.`,
    },
    {
      q: 'Can you renovate an office we already occupy?',
      a: 'Often, yes. We plan the order of works around how the space is used and agree the arrangements with you at the site visit, so your team can keep working where possible.',
    },
  ];
}
