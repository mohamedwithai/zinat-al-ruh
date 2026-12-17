// Content for the office fit-out cost guide and the area pages.
//
// Prices are the range Zinat Al Ruh confirmed: AED 80 to 150 per sq ft for an
// office fit-out, excluding furniture. Area pages describe the areas and what
// we do there; they only claim projects that exist on the site (Oud Metha, JVT).

export const PRICE_MIN = 80;
export const PRICE_MAX = 150;
export const PRICE_RANGE = `AED ${PRICE_MIN} to ${PRICE_MAX} per sq ft`;

const aed = (n: number) => `AED ${n.toLocaleString('en-US')}`;
/** Indicative total for an office size, from the confirmed per-sq-ft range. */
export const budgetFor = (sqft: number) => `${aed(sqft * PRICE_MIN)} to ${aed(sqft * PRICE_MAX)}`;

export const EXAMPLE_SIZES = [1000, 2000, 3500, 5000];

export const COST_GUIDE = {
  slug: 'office-fit-out-cost-dubai',
  title: 'Office fit-out cost in Dubai',
  metaTitle: 'Office Fit-Out Cost in Dubai per Sq Ft (2026) | Zinat Al Ruh',
  metaDescription: `Office fit-out in Dubai typically costs ${PRICE_RANGE}, excluding furniture. See example budgets by office size and what moves the price.`,
  answer: `Most office fit-outs we quote in Dubai cost between AED ${PRICE_MIN} and AED ${PRICE_MAX} per square foot, excluding furniture. Where your office falls in that range depends on its size, the condition of the space, how many rooms and glass partitions you need, the MEP work and the finishes you choose.`,
  lower: [
    'The space already has a usable fit-out that can be partly kept',
    'An open-plan layout with few closed rooms',
    'Standard gypsum ceilings, paint and lighting',
    'Few changes to air conditioning, power and data points',
    'Practical flooring such as carpet tiles or vinyl',
  ],
  higher: [
    'A shell and core unit that starts from bare walls and slab',
    'Many private offices and meeting rooms',
    'Full-height glass partitions and glass office fronts',
    'Custom joinery: reception desk, pantry and storage',
    'Re-routing air conditioning, lighting, power and data',
    'Stone, timber or other premium flooring',
    'Feature ceilings and decorative lighting',
  ],
  included: [
    'Gypsum partitions and ceilings',
    'Glass partitions, doors and office fronts',
    'Flooring and tiling',
    'Custom joinery',
    'MEP coordination',
    'Painting and finishing',
    'Site supervision and quality checks',
    'Snagging and handover',
  ],
  excluded: ['Loose furniture such as desks, chairs and sofas', 'Anything listed as separate in your written quote'],
  faqs: [
    {
      q: 'How much does an office fit-out cost per square foot in Dubai?',
      a: `Most office fit-outs we quote cost ${PRICE_RANGE}, excluding furniture. A 2,000 sq ft office would usually be ${budgetFor(2000)}. We confirm the exact figure in a written quote after a free site visit.`,
    },
    {
      q: 'Is furniture included in the fit-out price?',
      a: 'No. The per-square-foot range covers the built works: partitions, ceilings, flooring, glass, joinery, MEP coordination, painting, finishing and handover. Loose furniture such as desks and chairs is priced separately.',
    },
    {
      q: 'Why do office fit-out quotes vary so much?',
      a: 'Because two offices of the same size can need very different work. A bare shell and core unit with many glass-fronted rooms and custom joinery costs far more per square foot than an open-plan office that only needs new ceilings, paint and flooring. Compare quotes by scope, not just by total.',
    },
    {
      q: 'Can you fit out an office to a fixed budget?',
      a: 'Yes. Tell us your budget at the site visit, and we plan the layout, materials and finishes around it, so you know what is possible before any work starts.',
    },
    {
      q: 'Is renovating an existing office cheaper than a new fit-out?',
      a: 'Not always. Keeping parts of an existing fit-out can save money, but a renovation often starts with strip-out and repairs. Our JVT office renovation, for example, began by stripping out the old fit-out before the new ceilings, partitions and MEP works.',
    },
  ],
  topic: 'an office fit-out budget',
};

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

const OUD_METHA_IMG = { src: '/assets/site/08-oud-metha-office-glass.webp', alt: 'Glass-fronted private offices from our office fit-out in Oud Metha, Dubai' };
const JVT_IMG = { src: '/assets/video/jvt-office-renovation-poster.webp', alt: 'Completed office renovation by Zinat Al Ruh in JVT, Dubai, with glass partitions and lounge seating' };

export const AREA_PAGES: AreaPage[] = [
  {
    slug: 'office-fit-out-business-bay',
    area: 'Business Bay',
    title: 'Office fit-out in Business Bay, Dubai',
    metaTitle: 'Office Fit-Out in Business Bay, Dubai | Zinat Al Ruh',
    metaDescription:
      'Office fit-out and renovation in Business Bay, Dubai: partitions, ceilings, glass, MEP coordination and finishing by one team. Free site visit.',
    lead: "Office fit-out and renovation for companies moving into, or refreshing, an office in Business Bay's towers, delivered by one team from site visit to handover.",
    body: [
      'Business Bay is one of the busiest office districts in Dubai, with most offices in high-rise towers along the Dubai Water Canal. Many units are leased as shell and core or with a basic fit-out, so new tenants usually need partitions, ceilings, lighting and finishes before they can move in.',
      'Working in a tower means planning around the building: delivery slots, lift access, working hours set by building management, and services that must connect to the building systems. We plan the works around these from the start and keep one site team responsible for every trade.',
      'Our office work in Dubai includes a complete office fit-out in Oud Metha and a full office renovation in JVT, filmed from strip-out to handover. Both are shown below.',
    ],
    image: OUD_METHA_IMG,
    projects: ['oud-metha-office-fit-out', 'jvt-office-renovation-dubai'],
    faq: {
      q: 'Can you fit out a shell and core office in Business Bay?',
      a: 'Yes. A shell and core unit needs the full fit-out: partitions, ceilings, flooring, glass, joinery, MEP coordination and finishing. It usually sits towards the upper end of our per-square-foot range because more is built from scratch.',
    },
    topic: 'an office fit-out in Business Bay',
  },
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
  {
    slug: 'office-fit-out-difc-downtown',
    area: 'DIFC & Downtown',
    title: 'Office fit-out in DIFC and Downtown Dubai',
    metaTitle: 'Office Fit-Out in DIFC & Downtown Dubai | Zinat Al Ruh',
    metaDescription:
      'Premium office fit-out in DIFC and Downtown Dubai: glass partitions, custom joinery, feature ceilings and careful finishing by one team. Free site visit.',
    lead: 'Office fit-outs in DIFC and Downtown Dubai, where clients expect a premium finish: glass, joinery, ceilings and lighting built with care, by one team.',
    body: [
      "The Dubai International Financial Centre (DIFC) is the city's financial district, home to banks, law firms and advisory companies. Downtown Dubai, around Burj Khalifa, has offices in mixed-use towers. In both areas, the office is often part of how a company presents itself to clients.",
      'That puts the focus on details: glass partitions with clean lines, custom joinery for reception and meeting rooms, feature ceilings, lighting and the quality of the finishing. Works in these towers usually follow strict building management schedules, so we plan deliveries and noisy work around them.',
      'Our completed office work includes a fit-out in Oud Metha with black-framed glass partitions and a glass-walled meeting room, and a full renovation in JVT. Both are shown below.',
    ],
    image: { src: '/assets/site/09-oud-metha-ceiling.webp', alt: 'Gypsum ceiling with cove lighting and a round lit feature from our Oud Metha office fit-out' },
    projects: ['oud-metha-office-fit-out', 'jvt-office-renovation-dubai'],
    faq: {
      q: 'Can you work outside office hours in DIFC and Downtown towers?',
      a: 'Yes. Many towers limit noisy work to certain hours, so we plan the programme around the building management rules and agree the working hours with you before we start.',
    },
    topic: 'an office fit-out in DIFC or Downtown Dubai',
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
