// Content for the service and project pages.
//
// Every statement here restates what Zinat Al Ruh already says on the site
// (services, sectors, process, coverage) or what the project photos show.
// No prices, timelines, warranties or certifications: add those only when the
// company confirms them.

import { PROJECTS, type Project, type Slide } from './data';

export interface ServicePage {
  slug: string;
  /** Matches SERVICES[].num on the home page. */
  num: string;
  name: string;
  /** H1. */
  title: string;
  /** <title>, about 60 characters. */
  metaTitle: string;
  /** Meta description, about 150 characters. */
  metaDescription: string;
  lead: string;
  body: string[];
  includes: string[];
  image: { src: string; alt: string };
  /** Project page slugs that show this service. */
  projects: string[];
  faqs: { q: string; a: string }[];
  /** Prefilled WhatsApp topic. */
  topic: string;
}

export interface ProjectPage {
  slug: string;
  /** Project id in PROJECTS (data.ts). */
  projectId: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  lead: string;
  body: string[];
  scope: string[];
  /** Service page slugs used on this project. */
  services: string[];
  topic: string;
}

/** Steps every project follows (as described on the home page). */
export const PROCESS = [
  {
    t: 'Site visit',
    d: 'We visit the space anywhere in the UAE, at no cost, and look at what is there and what you want it to become.',
  },
  {
    t: 'Budget & plan',
    d: 'You receive an indicative budget and a clear delivery plan, with no obligation to go ahead.',
  },
  {
    t: 'Execution',
    d: 'One team coordinates every trade on site, with close supervision and quality checks at each stage.',
  },
  {
    t: 'Handover',
    d: 'Final finishing, snagging and a clean handover of a space that is ready to use.',
  },
];

export const SERVICE_PAGES: ServicePage[] = [
  {
    slug: 'interior-fit-out-dubai',
    num: '01',
    name: 'Interior Fit-Out',
    title: 'Interior fit-out in Dubai',
    metaTitle: 'Interior Fit-Out Company in Dubai | Zinat Al Ruh',
    metaDescription:
      'Turnkey interior fit-out in Dubai for homes, offices, shops and hospitality spaces. One accountable team from site visit to handover. Free site visit.',
    lead: 'Turnkey interiors built and finished to a single accountable standard, for homes, offices, retail and hospitality spaces across the UAE.',
    body: [
      'A fit-out brings many trades into one space: partitions, ceilings, joinery, flooring, glass, MEP and finishing. When each of them is managed separately, details slip between them. We take the whole fit-out as one team, so planning, coordination and quality sit with one partner.',
      'We work on residential, commercial, retail and hospitality interiors, from a single floor to a complete space. Our site team supervises every stage and checks the work before anything is closed up, so the finished space matches what was agreed.',
    ],
    includes: [
      'Gypsum partitions and ceilings',
      'Custom joinery and built-in furniture',
      'Glass partitions, doors and glazing',
      'Flooring, tiling and stone works',
      'MEP coordination with your consultants',
      'Painting and final finishing',
      'Site supervision and quality control',
      'Snagging and handover',
    ],
    image: { src: '/assets/site/03-living-tv.webp', alt: 'Living room with custom TV joinery, interior fit-out by Zinat Al Ruh in Dubai' },
    projects: ['oud-metha-office-fit-out', 'jvt-office-renovation-dubai', 'residential-interiors-dubai'],
    faqs: [
      {
        q: 'What is included in an interior fit-out?',
        a: 'It depends on the space, but a fit-out usually covers partitions, ceilings, joinery, flooring, glass works, MEP coordination, painting and finishing. We agree the scope with you after the site visit.',
      },
      {
        q: 'Do you fit out both homes and commercial spaces?',
        a: 'Yes. We take on residential, commercial, retail and hospitality interiors across the UAE.',
      },
      {
        q: 'Can you handle the design as well as the fit-out?',
        a: 'Yes. Our design consultation covers space planning, material direction and 3D visualisation, and our site team then builds it, so you have one partner from the first visit to handover.',
      },
    ],
    topic: 'an interior fit-out',
  },
  {
    slug: 'renovation-finishing-dubai',
    num: '02',
    name: 'Renovation & Finishing',
    title: 'Renovation and finishing works in Dubai',
    metaTitle: 'Renovation & Finishing Works in Dubai | Zinat Al Ruh',
    metaDescription:
      'Villa, apartment and office renovation in Dubai: refurbishment and finishing works that restore and elevate a space. Book a free site visit.',
    lead: 'Refurbishment and finishing works that restore and elevate a space, whether it is one room or a complete property.',
    body: [
      'Renovation is about working with what is already there. We start by looking at the space on site, agree what stays and what changes, and then plan the works so they are carried out in a clear order with as little disruption as possible.',
      'Finishing is where a space is judged. Paint lines, joints, levels and edges all show, so our team supervises the final stages closely and checks the details before handover.',
    ],
    includes: [
      'Villa and apartment renovation',
      'Office and shop refurbishment',
      'Gypsum, ceiling and wall works',
      'Painting and decorative finishes',
      'Flooring replacement and repairs',
      'Joinery updates and new built-ins',
      'Coordination of MEP changes',
      'Final finishing and snagging',
    ],
    image: { src: '/assets/site/05-living-handover.webp', alt: 'Formal living room at handover after renovation and finishing works in Dubai' },
    projects: ['jvt-office-renovation-dubai', 'residential-interiors-dubai'],
    faqs: [
      {
        q: 'Can you renovate a property while we still use it?',
        a: 'Often, yes. We plan the order of works around how the space is used, and agree the arrangements with you during the site visit.',
      },
      {
        q: 'Do you renovate single rooms as well as full properties?',
        a: 'Yes. We take on everything from finishing works in one room to the renovation of a complete villa, apartment or office.',
      },
      {
        q: 'How do I get a price for a renovation?',
        a: 'Book a free site visit. We assess the space and give you an indicative budget and a clear plan, with no obligation.',
      },
    ],
    topic: 'a renovation or finishing works',
  },
  {
    slug: 'glass-aluminium-works-dubai',
    num: '03',
    name: 'Glass & Aluminium',
    title: 'Glass and aluminium works in Dubai',
    metaTitle: 'Glass Partitions & Aluminium Works in Dubai | Zinat Al Ruh',
    metaDescription:
      'Glass partitions, office fronts, doors and aluminium works in Dubai, installed in clean modern lines as part of your fit-out. Free site visit.',
    lead: 'Façades, partitions, doors and glazing in clean modern lines, built into the fit-out rather than added at the end.',
    body: [
      'Glass partitions let light through a space while still dividing it, which is why they work so well in offices. In our Oud Metha office project, black-framed glass partitions and glass-walled meeting rooms keep the whole floor open and bright.',
      'Because we also carry out the ceilings, flooring and joinery, the glass is planned with everything around it: levels, ceiling details and door positions are agreed before installation, so the lines stay clean.',
    ],
    includes: [
      'Office glass partitions',
      'Framed and frameless glass fronts',
      'Glass doors, including pivot doors',
      'Glass-walled meeting rooms',
      'Aluminium framing and profiles',
      'Interior glazing',
    ],
    image: { src: '/assets/site/08-oud-metha-office-glass.webp', alt: 'Black-framed glass office front with a glass pivot door, Oud Metha office in Dubai' },
    projects: ['oud-metha-office-fit-out', 'jvt-office-renovation-dubai'],
    faqs: [
      {
        q: 'Do you install glass partitions for offices?',
        a: 'Yes. Office glass partitions, glass fronts and glass-walled meeting rooms are a regular part of our commercial fit-outs, as in our Oud Metha office project.',
      },
      {
        q: 'Can glass works be done on their own, without a full fit-out?',
        a: 'Tell us what you need and we will advise after the site visit. Glass works can be part of a full fit-out or a smaller scope.',
      },
      {
        q: 'Which areas do you cover?',
        a: 'Our office is in Deira, Dubai, and we work across all seven emirates.',
      },
    ],
    topic: 'glass partitions or aluminium works',
  },
  {
    slug: 'flooring-works-dubai',
    num: '04',
    name: 'Flooring Works',
    title: 'Flooring works in Dubai',
    metaTitle: 'Flooring Works in Dubai: Tiling, Stone, Parquet | Zinat Al Ruh',
    metaDescription:
      'Tiling, stone, parquet and resilient flooring in Dubai, laid level and built to last for homes, offices and shops. Book a free site visit.',
    lead: 'Tiling, stone, parquet and resilient floors, laid level and lasting.',
    body: [
      'A floor carries the whole space, so preparation matters as much as the finish. We check the base and the levels before anything is laid, and plan the flooring around doors, joinery and transitions between rooms.',
      'We lay flooring for homes, offices, shops and hospitality spaces, either as part of a full fit-out or as a renovation of an existing floor.',
    ],
    includes: [
      'Porcelain and ceramic tiling',
      'Marble and natural stone',
      'Parquet and wooden flooring',
      'Vinyl and resilient flooring',
      'Floor preparation and levelling',
      'Skirting and transition details',
    ],
    image: { src: '/assets/site/06-dining-handover.webp', alt: 'Dining lounge with finished flooring, ready for handover in Dubai' },
    projects: ['residential-interiors-dubai', 'oud-metha-office-fit-out'],
    faqs: [
      {
        q: 'Which types of flooring do you install?',
        a: 'Tiling, marble and natural stone, parquet and wooden floors, and vinyl or other resilient flooring.',
      },
      {
        q: 'Can you replace an existing floor?',
        a: 'Yes. Flooring replacement is often part of our renovation work. We assess the existing floor and base during the site visit.',
      },
      {
        q: 'Do you help choose the flooring material?',
        a: 'Yes. Through our design consultation we can advise on materials and finishes that suit the space and your budget.',
      },
    ],
    topic: 'flooring works',
  },
  {
    slug: 'custom-joinery-dubai',
    num: '05',
    name: 'Custom Interior Solutions',
    title: 'Custom joinery and interior solutions in Dubai',
    metaTitle: 'Custom Joinery & Built-In Furniture in Dubai | Zinat Al Ruh',
    metaDescription:
      'Bespoke joinery in Dubai: wardrobes, TV units, kitchen cabinets, wall panelling and feature elements made to brief. Book a free site visit.',
    lead: 'Bespoke joinery, panelling and feature elements made to brief and fitted to the space.',
    body: [
      'Built-in joinery is what makes a room feel finished. Wardrobes, TV units, kitchen cabinets and wall panelling are made to fit the exact space, so they look like part of the architecture rather than furniture placed in it.',
      'Our residential projects in Dubai include custom wardrobes, TV joinery, panelled headboard walls and fitted kitchen cabinetry. Each piece is planned with the electrical points, lighting and finishes around it.',
    ],
    includes: [
      'Built-in wardrobes',
      'TV units and media walls',
      'Kitchen cabinetry',
      'Wall panelling and headboards',
      'Feature walls and shelving',
    ],
    image: { src: '/assets/site/01-bedroom-wardrobe.webp', alt: 'Bedroom with a built-in custom wardrobe, joinery by Zinat Al Ruh in Dubai' },
    projects: ['residential-interiors-dubai'],
    faqs: [
      {
        q: 'What kind of joinery do you make?',
        a: 'Built-in wardrobes, TV units, kitchen cabinets, wall panelling, feature walls and shelving, all made to brief.',
      },
      {
        q: 'Can joinery be designed to match the rest of the interior?',
        a: 'Yes. We plan joinery with the finishes, lighting and electrical points around it, and our design consultation can show it in 3D before it is made.',
      },
      {
        q: 'Do you make joinery for offices and shops too?',
        a: 'Yes. Joinery is part of our commercial and retail fit-outs as well as our residential work. Tell us what you need and we will advise after the site visit.',
      },
    ],
    topic: 'custom joinery',
  },
  {
    slug: 'mep-technical-coordination-dubai',
    num: '06',
    name: 'Technical Coordination',
    title: 'MEP and technical coordination in Dubai',
    metaTitle: 'MEP & Technical Coordination in Dubai | Zinat Al Ruh',
    metaDescription:
      'MEP, scheduling and trade coordination for interior fit-outs in Dubai, aligned by one team so services and finishes fit together. Free site visit.',
    lead: 'MEP, scheduling and trade coordination, aligned by one team.',
    body: [
      'In a fit-out, the work you cannot see matters most. HVAC duct routes, electrical and plumbing services and ceiling details all have to be coordinated before ceilings and walls are closed. We check them on site at each stage, so nothing has to be opened up again later.',
      'We coordinate MEP works with the other trades and with your consultants, and keep the schedule in one place, so each trade arrives when the space is ready for it.',
    ],
    includes: [
      'HVAC and duct route coordination',
      'Electrical and lighting coordination',
      'Plumbing and drainage coordination',
      'Ceiling services: diffusers, lights, access',
      'Trade scheduling and sequencing',
      'Site checks before works are closed up',
    ],
    image: { src: '/assets/site/09-oud-metha-ceiling.webp', alt: 'Gypsum ceiling with cove lighting and a linear air diffuser, Oud Metha office in Dubai' },
    projects: ['oud-metha-office-fit-out', 'jvt-office-renovation-dubai'],
    faqs: [
      {
        q: 'What does technical coordination mean in a fit-out?',
        a: 'It means planning how the MEP services, ceilings, walls and finishes fit together, scheduling the trades in the right order, and checking the work on site before it is closed up.',
      },
      {
        q: 'Do you work with our existing consultants?',
        a: 'Yes. We coordinate with your consultants and the other parties involved in the project.',
      },
      {
        q: 'Why does coordination matter so much?',
        a: 'Problems found after ceilings and walls are closed are costly to fix. Coordinating services early keeps the finished space clean and avoids rework.',
      },
    ],
    topic: 'MEP and technical coordination',
  },
  {
    slug: 'interior-design-consultation-dubai',
    num: '07',
    name: 'Design Consultation',
    title: 'Interior design consultation and 3D visualisation in Dubai',
    metaTitle: 'Interior Design & 3D Visualisation in Dubai | Zinat Al Ruh',
    metaDescription:
      'Space planning, material direction, mood boards and photoreal 3D visualisation in Dubai, so you can see your interior before it is built.',
    lead: 'Space planning, 3D visualisation and material direction before build, so you see the result before work starts.',
    body: [
      'Decisions are easier when you can see them. Our design consultation turns your ideas into a plan you can review: how the space is laid out, which materials and finishes are used, and how it will look, shown in photoreal 3D.',
      'Because the same company builds it, the design is practical from the start. It is planned around budget, services and how the space will be built, which keeps the finished interior close to the renders.',
    ],
    includes: [
      'Concept and space planning',
      'Photoreal 3D visualisation',
      '3D walkthrough animation',
      'Material and finish boards',
      'Mood boards and design direction',
      'Budget-based design guidance',
      'Client presentation support',
    ],
    image: { src: '/assets/design/04-formal-living.webp', alt: 'Photoreal 3D render of a villa formal living and dining room by Zinat Al Ruh' },
    projects: ['palm-jumeirah-villa-3d-walkthrough', 'private-villa-dubai-3d-visualisation', 'villa-design-3d-visualisation', 'private-apartment-3d-visualisation'],
    faqs: [
      {
        q: 'What do I get from a design consultation?',
        a: 'Space planning, material and finish direction, mood boards and photoreal 3D visualisation, presented so you can review and decide before work starts.',
      },
      {
        q: 'Can you build the design afterwards?',
        a: 'Yes. Our site team carries out the work, so you have one partner from design to handover.',
      },
      {
        q: 'Can the design work to a budget?',
        a: 'Yes. Budget-based design direction is part of the consultation, so the materials and details are chosen with the budget in mind.',
      },
    ],
    topic: 'design consultation and 3D visualisation',
  },
  {
    slug: 'site-work-execution-dubai',
    num: '08',
    name: 'Site Work Execution',
    title: 'Site work execution and supervision in Dubai',
    metaTitle: 'Site Work Execution & Supervision in Dubai | Zinat Al Ruh',
    metaDescription:
      'On-site delivery, supervision and final handover for interior projects across the UAE. One accountable team on site. Book a free site visit.',
    lead: 'On-site delivery, supervision and final handover across the UAE.',
    body: [
      'Good drawings only become a good space with strong site management. Our team runs the work on site day to day: sequencing the trades, checking quality at each stage and keeping you updated.',
      'We deliver residential and commercial projects across the UAE, from the first site visit to snagging and the final handover of a finished, ready-to-use space.',
    ],
    includes: [
      'Full residential fit-out',
      'Renovation and finishing works',
      'Joinery and custom carpentry',
      'MEP coordination',
      'Gypsum, painting and ceiling works',
      'Site supervision and quality control',
      'Final handover support',
    ],
    image: { src: '/assets/site/07-oud-metha-office-partitions.webp', alt: 'Office fit-out on site in Oud Metha, Dubai, with glass partitions and a meeting room' },
    projects: ['jvt-office-renovation-dubai', 'oud-metha-office-fit-out', 'residential-interiors-dubai'],
    faqs: [
      {
        q: 'Do you supervise the work yourselves?',
        a: 'Yes. Our own team supervises the site and checks the work at each stage through to handover.',
      },
      {
        q: 'Where do you work?',
        a: 'Our office is in Deira, Dubai, and we deliver projects across all seven emirates.',
      },
      {
        q: 'How do we start?',
        a: 'Book a free site visit. We assess the space and give you an indicative budget and a clear plan, with no obligation.',
      },
    ],
    topic: 'site work and supervision',
  },
];

export const PROJECT_PAGES: ProjectPage[] = [
  {
    slug: 'oud-metha-office-fit-out',
    projectId: 'oud-metha',
    title: 'Oud Metha office fit-out',
    metaTitle: 'Oud Metha Office Fit-Out, Dubai | Zinat Al Ruh Projects',
    metaDescription:
      'A complete office fit-out in Oud Metha, Dubai: an office suite, private offices with glass fronts and a glass-walled meeting room.',
    lead: 'A complete office fit-out in Oud Metha, Dubai, with an office suite, private offices and a meeting room.',
    body: [
      'The office is divided with black-framed glass partitions, so the floor stays open and bright while every room keeps its own space. Private offices have glass fronts with pivot doors, and the meeting room is fully glass-walled.',
      'Overhead, gypsum ceilings with cove lighting and a round lit feature are coordinated with linear air diffusers, so the services sit cleanly within the ceiling design.',
    ],
    scope: [
      'Commercial office fit-out',
      'Black-framed glass partitions',
      'Glass office fronts and pivot doors',
      'Glass-walled meeting room',
      'Gypsum ceilings with cove lighting',
      'HVAC and lighting coordination',
    ],
    services: ['interior-fit-out-dubai', 'glass-aluminium-works-dubai', 'mep-technical-coordination-dubai', 'site-work-execution-dubai'],
    topic: 'an office fit-out like Oud Metha',
  },
  {
    slug: 'residential-interiors-dubai',
    projectId: 'residential',
    title: 'Residential interiors in Dubai',
    metaTitle: 'Residential Interior Fit-Out in Dubai | Zinat Al Ruh Projects',
    metaDescription:
      'Bedrooms, living rooms and kitchens completed and handed over in Dubai, with custom wardrobes, TV joinery and fitted kitchen cabinetry.',
    lead: 'Bedrooms, living rooms and kitchens completed and handed over, with custom joinery throughout.',
    body: [
      'This residential work covers the rooms people use most. The master bedroom has a panelled headboard wall, the bedrooms have built-in wardrobes, and the living room is built around a custom TV joinery unit.',
      'The kitchen has fitted cabinetry, and the formal living and dining areas were finished and prepared for handover.',
    ],
    scope: [
      'Residential fit-out',
      'Built-in wardrobes',
      'Custom TV joinery',
      'Panelled headboard wall',
      'Fitted kitchen cabinetry',
      'Finishing and handover',
    ],
    services: ['interior-fit-out-dubai', 'custom-joinery-dubai', 'renovation-finishing-dubai', 'site-work-execution-dubai'],
    topic: 'a home interior like your residential projects',
  },
  {
    slug: 'jvt-office-renovation-dubai',
    projectId: 'jvt-office',
    title: 'JVT office renovation, from strip-out to handover',
    metaTitle: 'JVT Office Renovation, Dubai | Zinat Al Ruh Projects',
    metaDescription:
      'Watch an office renovation in JVT, Dubai, from strip-out to handover: ceilings, glass partitions, MEP, finishing and the completed office.',
    lead: 'An office renovation in JVT, Dubai, filmed from the first day of strip-out to the finished, handed-over office.',
    body: [
      'The office started with bare walls and bare floors. We stripped out the old fit-out, then built new ceilings and partitions, re-routed the MEP services, and completed the finishing works before handover.',
      'The finished office has glass-partitioned rooms, a boardroom, a lounge, open-plan workstations and a new washroom. The film follows the work through all five stages, from site to suite.',
    ],
    scope: [
      'Strip-out of the existing office',
      'New ceilings and partitions',
      'Glass partitions and boardroom',
      'MEP services re-routed',
      'Finishing works and washroom',
      'Lounge and open-plan workstations',
      'Handover',
    ],
    services: ['renovation-finishing-dubai', 'interior-fit-out-dubai', 'glass-aluminium-works-dubai', 'mep-technical-coordination-dubai', 'site-work-execution-dubai'],
    topic: 'an office renovation like your JVT project',
  },
  {
    slug: 'villa-design-3d-visualisation',
    projectId: 'villa-concept',
    title: 'Villa interior design and 3D visualisation',
    metaTitle: 'Villa Interior Design & 3D Renders, Dubai | Zinat Al Ruh',
    metaDescription:
      'Photoreal 3D concept renders of a full villa interior: entrance foyer, living and dining, double-height stair, home office and bathrooms.',
    lead: 'Photoreal concept renders of a full villa interior, from the entrance foyer to the bathrooms.',
    body: [
      'This design consultation shows a complete villa interior before any work starts on site. Each space was planned and rendered, so the client could review the layout, materials and lighting together.',
      'The renders cover the entrance foyer, the formal living and dining room, the open-plan living and dining area, a double-height staircase, a home office and library, and marble and stone bathrooms.',
    ],
    scope: [
      'Concept and space planning',
      'Photoreal 3D visualisation',
      'Material and finish direction',
      'Entrance, living and dining',
      'Home office and library',
      'Bathrooms in marble and stone',
    ],
    services: ['interior-design-consultation-dubai', 'custom-joinery-dubai', 'interior-fit-out-dubai'],
    topic: 'villa interior design and 3D visualisation',
  },

  {
    slug: 'private-villa-dubai-3d-visualisation',
    projectId: 'private-villa',
    title: 'Private villa in Dubai: design and 3D visualisation',
    metaTitle: 'Private Villa Design & 3D Renders, Dubai | Zinat Al Ruh',
    metaDescription:
      'Design consultation and photoreal 3D renders for a private villa in Dubai: living, dining, double-height entrance, majlis, kitchen and family room.',
    lead: 'Interior design and photoreal 3D renders for a private villa in Dubai, from the double-height entrance to the kitchen.',
    body: [
      'For this private villa in Dubai, we planned and rendered the main living spaces so the client could see the finished interior before any work began on site.',
      'The renders show a living room with a curved sofa and a dark marble TV wall, a dining room under a sculptural chandelier, a double-height entrance hall with a glass stair and timber slat wall, a majlis with a lit library wall, a kitchen with a stone island and brass shelving, and a double-height family living room with ring pendant lights and a lit timber TV and shelving wall.',
    ],
    scope: [
      'Design consultation',
      'Photoreal 3D visualisation',
      'Material and finish direction',
      'Ceiling and lighting design',
      'Living, dining and majlis',
      'Entrance hall and kitchen',
      'Family living and TV joinery wall',
    ],
    services: ['interior-design-consultation-dubai', 'custom-joinery-dubai', 'interior-fit-out-dubai'],
    topic: 'a villa design like your private villa project',
  },

  {
    slug: 'palm-jumeirah-villa-3d-walkthrough',
    projectId: 'palm-villa',
    title: 'Palm Jumeirah villa: 3D walkthrough animation',
    metaTitle: 'Palm Jumeirah Villa 3D Walkthrough, Dubai | Zinat Al Ruh',
    metaDescription:
      'Watch a cinematic 3D walkthrough of a private villa on Palm Jumeirah, Dubai: living, kitchen, wine room, bedrooms, bathroom, study, lounge and bar.',
    lead: 'A cinematic 3D walkthrough animation of a private villa on Palm Jumeirah, moving room by room through the finished design.',
    body: [
      'A walkthrough animation shows a design the way you would experience it: moving through the villa, room by room, with the light, materials and views as they will be. For this private villa on Palm Jumeirah, we produced a full 3D walkthrough so the design could be reviewed and presented before work began.',
      'The film moves from the entrance through the living and dining space with its pool and sea views, the kitchen, a glass-fronted wine room and the open staircase, then on to the bedrooms, a marble bathroom, the study, the lounge and the bar.',
    ],
    scope: [
      '3D walkthrough animation',
      'Photoreal rendering and lighting',
      'Entrance, living and dining',
      'Kitchen and wine room',
      'Staircase and bedrooms',
      'Bathroom, study, lounge and bar',
    ],
    services: ['interior-design-consultation-dubai'],
    topic: 'a 3D walkthrough like your Palm Jumeirah villa',
  },
  {
    slug: 'private-apartment-3d-visualisation',
    projectId: 'apartment-3d',
    title: 'Private apartment: 3D visualisation',
    metaTitle: 'Apartment 3D Visualisation, Dubai | Zinat Al Ruh',
    metaDescription:
      'Photoreal 3D renders of a private apartment, produced for 7 Elements Interiors: living room, kitchen and dining, entrance hallway and bathroom.',
    lead: 'Photoreal 3D renders of a private apartment, produced for the interior design studio 7 Elements Interiors.',
    body: [
      'We provide 3D visualisation as a service for designers and studios as well as for our own clients. For this private apartment, we produced photoreal renders for 7 Elements Interiors, so the design could be reviewed and presented before work began.',
      'The renders show a living room under a timber slat ceiling with lit niche shelving, an open kitchen with a marble island beside the dining table, an entrance hallway with timber panelling and a backlit round mirror, and a guest bathroom with ribbed stone walls and a floating timber vanity.',
    ],
    scope: [
      'Photoreal 3D visualisation',
      'Rendering for a design studio',
      'Living room and kitchen',
      'Dining and entrance hallway',
      'Guest bathroom',
      'Materials, lighting and styling',
    ],
    services: ['interior-design-consultation-dubai'],
    topic: 'a 3D visualisation like your private apartment renders',
  },
];

export const serviceBySlug = (slug: string) => SERVICE_PAGES.find((s) => s.slug === slug);
export const serviceByNum = (num: string) => SERVICE_PAGES.find((s) => s.num === num);
export const projectPageBySlug = (slug: string) => PROJECT_PAGES.find((p) => p.slug === slug);
export const projectPageById = (id: string) => PROJECT_PAGES.find((p) => p.projectId === id);

export function projectFor(page: ProjectPage): Project {
  const p = PROJECTS.find((x) => x.id === page.projectId);
  if (!p) throw new Error(`Unknown project ${page.projectId}`);
  return p;
}

export function coverOf(page: ProjectPage): Slide {
  return projectFor(page).slides[0];
}
