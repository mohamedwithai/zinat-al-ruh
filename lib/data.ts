// Zinat Al Ruh — shared data (ported verbatim from the static build's main.js / tweaks)

export type IconKey =
  | 'building' | 'tools' | 'window' | 'hex'
  | 'bulb' | 'gear' | 'compass' | 'crane';

export interface Service {
  num: string;
  name: string;
  icon: IconKey;
  desc: string;
  /** Featured services get a large photo card in the bento grid. */
  feature?: { image: string; alt: string; href: string; /** Project collection to open in Work in focus. */ collection?: string; cta: string; tags: string[] };
}

export const SERVICES: Service[] = [
  { num: '01', name: 'Interior Fit-Out',          icon: 'building', desc: 'Turnkey interiors built and finished to a single accountable standard.',
    feature: {
      image: '/assets/site/03-living-tv.webp',
      alt: 'Living room with custom TV joinery, completed by Zinat Al Ruh in Dubai',
      href: '#work',
      collection: 'oud-metha',
      cta: 'See completed projects',
      tags: ['Residential', 'Commercial', 'Joinery', 'MEP coordination', 'Handover'],
    } },
  { num: '02', name: 'Renovation & Finishing',    icon: 'tools',    desc: 'Refurbishment and finishing works that restore and elevate spaces.' },
  { num: '03', name: 'Glass & Aluminium',         icon: 'window',   desc: 'Façades, partitions, doors and glazing in clean modern lines.' },
  { num: '04', name: 'Flooring Works',            icon: 'hex',      desc: 'Tiling, stone, parquet and resilient floors laid level and lasting.' },
  { num: '05', name: 'Custom Interior Solutions', icon: 'bulb',     desc: 'Bespoke joinery, panelling and feature elements made to brief.' },
  { num: '06', name: 'Technical Coordination',    icon: 'gear',     desc: 'MEP, scheduling and trade coordination aligned by one team.' },
  { num: '07', name: 'Design Consultation',       icon: 'compass',  desc: 'Space planning, 3D visualisation and material direction before build.',
    feature: {
      image: '/assets/design/04-formal-living.webp',
      alt: 'Photoreal 3D render of a villa formal living and dining room',
      href: '#work',
      collection: 'villa-concept',
      cta: 'See design renders',
      tags: ['Space planning', '3D visualisation', 'Material boards'],
    } },
  { num: '08', name: 'Site Work Execution',       icon: 'crane',    desc: 'On-site delivery, supervision and final handover across the UAE.' },
];

// SVG inner markup for each icon (rendered with currentColor)
export const ICONS: Record<IconKey, string> = {
  building: `<svg viewBox="0 0 48 64" fill="none" stroke="currentColor" stroke-width="1.4"><rect x="8" y="16" width="32" height="42"/><path d="M8 16 L24 6 L40 16"/><rect x="13" y="22" width="6" height="6"/><rect x="29" y="22" width="6" height="6"/><rect x="13" y="34" width="6" height="6"/><rect x="29" y="34" width="6" height="6"/><rect x="21" y="46" width="6" height="12"/></svg>`,
  tools: `<svg viewBox="0 0 48 64" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M14 50 L8 44 L20 32 M10 46 L24 32"/><path d="M38 50 L24 36 L34 26 L42 34 Z"/><path d="M30 18 L38 26"/></svg>`,
  window: `<svg viewBox="0 0 48 64" fill="none" stroke="currentColor" stroke-width="1.4"><rect x="10" y="6" width="28" height="46"/><path d="M10 29 L38 29 M24 6 L24 52"/><rect x="15" y="11" width="6" height="13"/><rect x="27" y="11" width="6" height="13"/><rect x="15" y="34" width="6" height="13"/><rect x="27" y="34" width="6" height="13"/></svg>`,
  hex: `<svg viewBox="0 0 48 64" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M24 6 L40 16 L40 40 L24 50 L8 40 L8 16 Z"/><path d="M24 18 L32 23 L32 33 L24 38 L16 33 L16 23 Z"/><path d="M8 16 L24 28 L40 16 M24 28 L24 50"/></svg>`,
  bulb: `<svg viewBox="0 0 48 64" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M16 26 a8 8 0 1 1 16 0 c0 5 -3 7 -3 12 h-10 c0 -5 -3 -7 -3 -12 Z"/><path d="M20 46 h8 M21 50 h6 M24 54 v2"/><path d="M24 4 L24 8 M8 20 L11 21 M40 20 L37 21 M12 9 L14 12 M36 9 L34 12"/></svg>`,
  gear: `<svg viewBox="0 0 48 64" fill="none" stroke="currentColor" stroke-width="1.4"><circle cx="24" cy="32" r="6"/><path d="M24 16 L24 22 M24 42 L24 48 M8 32 L14 32 M34 32 L40 32 M13 21 L17 25 M31 39 L35 43 M13 43 L17 39 M31 25 L35 21"/></svg>`,
  compass: `<svg viewBox="0 0 48 64" fill="none" stroke="currentColor" stroke-width="1.4"><circle cx="24" cy="14" r="3"/><path d="M24 17 L13 52 M24 17 L35 52"/><path d="M19 38 a7 7 0 0 0 10 0"/><path d="M13 52 L10 56 M35 52 L38 56"/></svg>`,
  crane: `<svg viewBox="0 0 48 64" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M17 56 L17 14"/><path d="M7 14 L41 14"/><path d="M17 14 L11 22 M17 14 L25 22"/><path d="M34 14 L34 24 M30 24 L38 24"/><path d="M11 56 L23 56"/></svg>`,
};

export interface Slide {
  src: string;
  label: string;
  meta: string;
  /** Descriptive alt text for search engines and screen readers. */
  alt: string;
}

export const SITE_SLIDES: Slide[] = [
  { src: '/assets/site/05-living-handover.webp', label: 'Formal Living · Handover',     meta: 'COMPLETED SITE · DUBAI', alt: 'Formal living room at handover after a full interior fit-out in Dubai' },
  { src: '/assets/site/06-dining-handover.webp', label: 'Dining Lounge · Pre-Handover', meta: 'COMPLETED SITE · DUBAI', alt: 'Dining lounge finished and ready for handover, Dubai fit-out project' },
  { src: '/assets/site/02-master-bedroom.webp',  label: 'Master Bedroom · Furnished',   meta: 'RESIDENTIAL FIT-OUT',    alt: 'Furnished master bedroom with panelled headboard wall, residential fit-out in Dubai' },
  { src: '/assets/site/03-living-tv.webp',       label: 'Living Room · Joinery',        meta: 'RESIDENTIAL FIT-OUT',    alt: 'Living room with custom TV joinery unit, residential fit-out in Dubai' },
  { src: '/assets/site/01-bedroom-wardrobe.webp',label: 'Bedroom · Custom Wardrobe',    meta: 'RESIDENTIAL FIT-OUT',    alt: 'Bedroom with a built-in custom wardrobe, joinery by Zinat Al Ruh' },
  { src: '/assets/site/04-kitchen-units.webp',   label: 'Kitchen · Cabinetry',          meta: 'RESIDENTIAL FIT-OUT',    alt: 'Fitted kitchen cabinetry installed in a Dubai apartment' },
];

export const DESIGN_SLIDES: Slide[] = [
  { src: '/assets/design/04-formal-living.webp',  label: 'Formal Living & Dining',   meta: 'CONCEPT RENDER · VILLA', alt: '3D concept render of a villa formal living and dining room' },
  { src: '/assets/design/05-living-dining.webp',  label: 'Living & Dining Area',     meta: 'CONCEPT RENDER · VILLA', alt: '3D concept render of an open-plan villa living and dining area' },
  { src: '/assets/design/07-stair.webp',          label: 'Double-Height Stair',      meta: 'CONCEPT RENDER · VILLA', alt: '3D concept render of a double-height villa staircase' },
  { src: '/assets/design/03-entrance.webp',       label: 'Entrance Foyer',           meta: 'CONCEPT RENDER · VILLA', alt: '3D concept render of a villa entrance foyer' },
  { src: '/assets/design/06-office-library.webp', label: 'Home Office & Library',    meta: 'CONCEPT RENDER · VILLA', alt: '3D concept render of a home office and library with built-in shelving' },
  { src: '/assets/design/02-bathroom-marble.webp',label: 'Master Bathroom · Marble', meta: 'CONCEPT RENDER · VILLA', alt: '3D concept render of a marble master bathroom' },
  { src: '/assets/design/01-master-bathroom.webp',label: 'Guest Bathroom · Stone',   meta: 'CONCEPT RENDER · VILLA', alt: '3D concept render of a stone-finished guest bathroom' },
];

// ===== Projects ("Work in focus") =====
// A project groups its photos into one collection. The first three photos are
// the ones shown in the staggered layout (the first one large), so lead with
// the strongest shots. The rest open in the full-screen viewer.
export interface Project {
  id: string;
  name: string;
  /** Short type, e.g. "Commercial fit-out". */
  category: string;
  /** Where, e.g. "Oud Metha, Dubai". */
  location: string;
  summary: string;
  slides: Slide[];
  /** The client, when the work was done for another company (shown as "Client: …"). */
  client?: string;
  /** A project film, shown in place of the photos. The first slide is its cover. */
  film?: { src: string; /** ISO 8601 duration, e.g. PT43S. */ duration: string; /** Shown to visitors, e.g. 0:43. */ length: string; uploadDate: string };
}

export const OUD_METHA_SLIDES: Slide[] = [
  { src: '/assets/site/07-oud-metha-office-partitions.webp', label: 'Office Suite',   meta: 'OUD METHA · COMMERCIAL FIT-OUT', alt: 'Office fit-out in Oud Metha, Dubai, with black-framed glass partitions and a glass-walled meeting room' },
  { src: '/assets/site/08-oud-metha-office-glass.webp',      label: 'Private Office', meta: 'OUD METHA · COMMERCIAL FIT-OUT', alt: 'Black-framed glass office front with a glass pivot door, Oud Metha office fit-out in Dubai' },
  { src: '/assets/site/09-oud-metha-ceiling.webp',           label: 'Private Office', meta: 'OUD METHA · COMMERCIAL FIT-OUT', alt: 'Gypsum ceiling with cove lighting, a round lit feature and a linear air diffuser in the Oud Metha office' },
];

/** Residential photos, finished rooms first (the handover shots go last). */
const bySrc = (srcs: string[]) => srcs.map((s) => SITE_SLIDES.find((x) => x.src.endsWith(s))!);
export const RESIDENTIAL_SLIDES: Slide[] = bySrc([
  '02-master-bedroom.webp',
  '03-living-tv.webp',
  '01-bedroom-wardrobe.webp',
  '04-kitchen-units.webp',
  '06-dining-handover.webp',
  '05-living-handover.webp',
]);

/** Design renders, opening with the open-plan living and dining view. */
export const VILLA_SLIDES: Slide[] = [1, 2, 3, 0, 4, 5, 6].map((i) => DESIGN_SLIDES[i]);

/** Private villa, Dubai: design consultation and 3D renders. */
export const PRIVATE_VILLA_SLIDES: Slide[] = [
  { src: '/assets/design/08-villa-living.webp',        label: 'Living Room',          meta: 'PRIVATE VILLA · DUBAI', alt: '3D render of a private villa living room in Dubai with a curved sofa, marble TV wall and cove-lit ceiling' },
  { src: '/assets/design/09-villa-dining.webp',        label: 'Dining Room',          meta: 'PRIVATE VILLA · DUBAI', alt: '3D render of a villa dining room with a sculptural chandelier and dark marble fins, private villa in Dubai' },
  { src: '/assets/design/10-villa-entrance-hall.webp', label: 'Double-Height Entrance', meta: 'PRIVATE VILLA · DUBAI', alt: '3D render of a double-height villa entrance hall with a glass stair, timber slat wall and marble floor' },
  { src: '/assets/design/11-villa-majlis.webp',        label: 'Majlis & Library Wall', meta: 'PRIVATE VILLA · DUBAI', alt: '3D render of a villa majlis sitting room with a lit library shelving wall and garden views' },
  { src: '/assets/design/12-villa-kitchen.webp',       label: 'Kitchen & Island',     meta: 'PRIVATE VILLA · DUBAI', alt: '3D render of a villa kitchen with a stone island, brass shelving and glass display cabinets' },
  { src: '/assets/design/13-villa-family-living.webp',  label: 'Family Living',        meta: 'PRIVATE VILLA · DUBAI', alt: '3D render of a double-height villa family living room with ring pendant lights and a lit timber TV and shelving wall' },
  { src: '/assets/design/14-villa-family-stair.webp',   label: 'Family Living & Stair', meta: 'PRIVATE VILLA · DUBAI', alt: '3D render of a villa family living area with a glass-balustrade stair, panelled walls and a marble floor' },
];

/** Private apartment: 3D visualisation produced for 7 Elements Interiors. */
export const APARTMENT_SLIDES: Slide[] = [
  { src: '/assets/design/15-apartment-living.webp',         label: 'Living Room',       meta: '3D VISUALISATION · APARTMENT', alt: '3D render of a private apartment living room with a timber slat ceiling, curved sofa and lit niche shelving' },
  { src: '/assets/design/16-apartment-kitchen-dining.webp', label: 'Kitchen & Dining',  meta: '3D VISUALISATION · APARTMENT', alt: '3D render of an open apartment kitchen with a marble island beside a dining table under a globe pendant light' },
  { src: '/assets/design/17-apartment-entrance.webp',      label: 'Entrance Hallway',  meta: '3D VISUALISATION · APARTMENT', alt: '3D render of an apartment entrance hallway with timber panelling, a backlit round mirror and lit wall niches' },
  { src: '/assets/design/18-apartment-bathroom.webp',      label: 'Guest Bathroom',    meta: '3D VISUALISATION · APARTMENT', alt: '3D render of a guest bathroom with ribbed stone walls, a floating timber vanity and lit niches' },
];

export const PROJECTS: Project[] = [
  {
    id: 'oud-metha',
    name: 'Oud Metha Office',
    category: 'Commercial fit-out',
    location: 'Oud Metha, Dubai',
    summary: 'A complete office fit-out with an office suite, private offices and a meeting room.',
    slides: OUD_METHA_SLIDES,
  },
  {
    id: 'residential',
    name: 'Residential Interiors',
    category: 'Site execution',
    location: 'Dubai',
    summary: 'Bedrooms, living rooms and kitchens completed and handed over, with custom joinery throughout.',
    slides: RESIDENTIAL_SLIDES,
  },
  {
    id: 'jvt-office',
    name: 'JVT Office Renovation',
    category: 'Office renovation',
    location: 'JVT, Dubai',
    summary: 'An office renovation in JVT, filmed from strip-out to handover: ceilings and glass partitions, MEP, finishing and the completed office.',
    slides: [
      { src: '/assets/video/jvt-office-renovation-poster.webp', label: 'Completed Office', meta: 'JVT · OFFICE RENOVATION', alt: 'Completed office renovation in JVT, Dubai, with a reception desk, glass partitions and lounge seating' },
    ],
    film: { src: '/assets/video/jvt-office-renovation.mp4', duration: 'PT43S', length: '0:43', uploadDate: '2026-12-17' },
  },
  {
    id: 'villa-concept',
    name: 'Design Consultation & 3D Visuals',
    category: 'Villa interior concept',
    location: '3D visualisation',
    summary: 'Photoreal concept renders of a full villa interior, from the entrance foyer to the bathrooms.',
    slides: VILLA_SLIDES,
  },
  {
    id: 'private-villa',
    name: 'Private Villa, Dubai',
    category: 'Design consultation & 3D visuals',
    location: 'Dubai',
    summary: 'Interior design and photoreal 3D renders for a private villa: living, dining, entrance, majlis, kitchen and family living.',
    slides: PRIVATE_VILLA_SLIDES,
  },
  {
    id: 'palm-villa',
    name: 'Palm Jumeirah Villa',
    category: '3D walkthrough animation',
    location: 'Palm Jumeirah, Dubai',
    summary: 'A cinematic 3D walkthrough of a private villa on Palm Jumeirah: entrance, living, kitchen, wine room, stair, bedrooms, bathroom, study, lounge and bar.',
    slides: [
      { src: '/assets/video/palm-jumeirah-villa-walkthrough-poster.webp', label: 'Living Room', meta: 'PALM JUMEIRAH · 3D WALKTHROUGH', alt: '3D walkthrough still of a Palm Jumeirah villa living room with floor-to-ceiling glass, pool and sea views' },
    ],
    film: { src: '/assets/video/palm-jumeirah-villa-walkthrough.mp4', duration: 'PT57S', length: '0:57', uploadDate: '2026-12-18' },
  },
  {
    id: 'apartment-3d',
    name: 'Private Apartment',
    category: '3D visualisation service',
    location: '3D visualisation',
    client: '7 Elements Interiors',
    summary: 'Photoreal 3D renders of a private apartment, produced for 7 Elements Interiors: living, kitchen and dining, entrance and bathroom.',
    slides: APARTMENT_SLIDES,
  },
];

/** Projects shown as 3D renders rather than site photographs. */
const RENDER_PROJECTS = ['villa-concept', 'private-villa', 'palm-villa', 'apartment-3d'];
export const isRenderProject = (p: Project) => RENDER_PROJECTS.includes(p.id);
/** The short line under a project name: the client if there is one, else the location. */
export const projectPlace = (p: Project) => (p.client ? `Client: ${p.client}` : p.location);

// ===== FAQ =====
// Shown on the page and reused for the FAQPage structured data, so the two always match.
// Answers only restate what the site already says (no prices or timelines).
export interface Faq { q: string; a: string }

export const FAQS: Faq[] = [
  {
    q: 'What services does Zinat Al Ruh offer?',
    a: 'We provide interior fit-out, renovation and finishing, glass and aluminium works, flooring, custom joinery and interior solutions, technical and MEP coordination, design consultation and site work execution, all managed by one team.',
  },
  {
    q: 'Which areas of the UAE do you cover?',
    a: 'Our office is in Deira, Dubai, and we take on projects across all seven emirates: Dubai, Abu Dhabi, Sharjah, Ajman, Ras Al Khaimah, Fujairah and Umm Al Quwain.',
  },
  {
    q: 'Do you offer a free site visit?',
    a: 'Yes. We offer a complimentary site visit anywhere in the UAE. We assess the space, prepare an indicative budget and give you a clear delivery plan, with no obligation.',
  },
  {
    q: 'What types of projects do you take on?',
    a: 'Residential, commercial, retail and hospitality interiors, from renovation and finishing works to full turnkey fit-outs.',
  },
  {
    q: 'Can you handle both the design and the build?',
    a: 'Yes. Our design consultation covers space planning, material direction, mood boards and photoreal 3D visualisation. Our site team then carries out the work, so you have one accountable partner from the first site visit to final handover.',
  },
  {
    q: 'Do you renovate offices in Dubai?',
    a: 'Yes. We renovate and fit out offices in Dubai, from strip-out, new ceilings and glass partitions to MEP coordination, finishing and handover. Recent office projects include an office renovation in JVT and an office fit-out in Oud Metha.',
  },
  {
    q: 'How much does an office fit-out cost in Dubai?',
    a: 'Most office fit-outs we quote cost AED 80 to 150 per sq ft, excluding furniture, so a 2,000 sq ft office would usually be AED 160,000 to 300,000. The exact price depends on the condition of the space, the layout, glass, joinery, MEP work and finishes, and we confirm it in a written quote after a free site visit.',
  },
  {
    q: 'Do you provide 3D visualisation for interior designers?',
    a: 'Yes. We produce photoreal 3D renders and 3D walkthrough animations for our own clients and as a service for interior design studios, so a design can be reviewed, approved and presented before any work starts on site.',
  },
  {
    q: 'Can I see examples of your work?',
    a: 'Yes. Our project pages show completed fit-outs and renovations in Dubai, with photos and a before-and-after project film, as well as our villa and apartment 3D renders and a 3D villa walkthrough.',
  },
  {
    q: 'How do I start a project with you?',
    a: 'Send an enquiry through the form on this page, message us on WhatsApp, call +971 58 525 8199 or email sales@zinatalruh.com. We will arrange a site visit and take it from there.',
  },
];

// ===== Tweaks (accent / atmosphere / finish) =====
export interface Accent {
  label: string;
  gold: string;
  warm: string;
  bright: string;
  deep: string;
  line: string;
}

export const ACCENTS: Record<string, Accent> = {
  champagne: { label: 'Champagne',   gold: '#c39a4a', warm: '#d4b07a', bright: '#e4c294', deep: '#775a19', line: 'rgba(195,154,74,0.22)' },
  bronze:    { label: 'Rose Bronze', gold: '#b27a52', warm: '#d3a079', bright: '#e7bd99', deep: '#6e4322', line: 'rgba(178,122,82,0.24)' },
  platinum:  { label: 'Platinum',    gold: '#9aa6ad', warm: '#c2ccd2', bright: '#dfe6ea', deep: '#5d666b', line: 'rgba(154,166,173,0.22)' },
  emerald:   { label: 'Emerald',     gold: '#3f8f73', warm: '#6fb497', bright: '#a8d8c2', deep: '#245040', line: 'rgba(63,143,115,0.24)' },
};

export const ATMOS: [string, string][] = [
  ['midnight', 'Midnight'],
  ['warm', 'Warm'],
  ['cool', 'Cool'],
];

export const FINISH: Record<string, number> = { matte: 0.45, satin: 1, luminous: 1.8 };
export const FINISHES: [string, string][] = [
  ['matte', 'Matte'],
  ['satin', 'Satin'],
  ['luminous', 'Luminous'],
];

export const HERO_ROLES = ['Residential', 'Commercial', 'Retail', 'Hospitality'];

export const NAV_LINKS: { href: string; label: string; num: string }[] = [
  { href: '#hero', label: 'Home', num: '01' },
  { href: '#services', label: 'Services', num: '02' },
  { href: '#site-work', label: 'Site Work', num: '03' },
  { href: '#design-consultant', label: 'Design', num: '04' },
  { href: '#work', label: 'Projects', num: '05' },
  { href: '#about', label: 'About', num: '06' },
  { href: '#contact', label: 'Contact', num: '07' },
];

export const WHATSAPP_HREF =
  "https://wa.me/971585258199?text=Hi%20Zinat%20Al%20Ruh%2C%20I'd%20like%20to%20discuss%20an%20interior%20project.";
