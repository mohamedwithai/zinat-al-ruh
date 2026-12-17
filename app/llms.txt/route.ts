// /llms.txt: a plain-text summary of the business for AI assistants and answer
// engines (see llmstxt.org). Built from the same data as the pages, so it can
// never say something the website does not.
import { FAQS } from '@/lib/data';
import { PROJECT_PAGES, SERVICE_PAGES, projectFor } from '@/lib/pages';
import { AREA_PAGES, COST_GUIDE, PRICE_RANGE } from '@/lib/guides';
import { BUSINESS_NAME, CONTENT_UPDATED, EMAIL, EMIRATES, MAPS_URL, OFFICE, PHONE_DISPLAY, abs } from '@/lib/seo';

export const dynamic = 'force-static';

export function GET() {
  const lines = [
    `# ${BUSINESS_NAME}`,
    '',
    `> Interior fit-out, renovation and technical services company based in ${OFFICE}. One team handles design consultation and 3D visualisation, fit-out and site execution for residential, commercial, retail and hospitality projects across all seven emirates of the UAE.`,
    '',
    `- Office: ${OFFICE}`,
    `- Areas served: ${EMIRATES.join(', ')}`,
    `- Phone and WhatsApp: ${PHONE_DISPLAY}`,
    `- Email: ${EMAIL}`,
    `- First step: a free site visit anywhere in the UAE, with an indicative budget and a delivery plan`,
    `- Google Maps: ${MAPS_URL}`,
    `- Website: ${abs('/')}`,
    `- Last updated: ${CONTENT_UPDATED}`,
    '',
    '## Services',
    '',
    ...SERVICE_PAGES.map((s) => `- [${s.name}](${abs(`/services/${s.slug}/`)}): ${s.lead}`),
    '',
    '## Office fit-out cost',
    '',
    `- Typical office fit-out cost in Dubai: ${PRICE_RANGE}, excluding furniture. Confirmed in a written quote after a free site visit.`,
    `- [Office fit-out cost in Dubai: guide](${abs(`/guides/${COST_GUIDE.slug}/`)})`,
    '',
    '## Office fit-out by area',
    '',
    ...AREA_PAGES.map((a) => `- [${a.title}](${abs(`/areas/${a.slug}/`)}): ${a.lead}`),
    '',
    '## Projects',
    '',
    ...PROJECT_PAGES.map((p) => {
      const pr = projectFor(p);
      return `- [${pr.name}](${abs(`/projects/${p.slug}/`)}) (${pr.category}, ${pr.client ? `client: ${pr.client}` : pr.location}): ${p.lead}`;
    }),
    '',
    '## Frequently asked questions',
    '',
    ...FAQS.flatMap((f) => [`### ${f.q}`, '', f.a, '']),
    '## Contact',
    '',
    `- [Send an enquiry](${abs('/#enquiry')})`,
    `- [All services](${abs('/services/')})`,
    `- [Projects](${abs('/#work')})`,
    '',
  ];
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
