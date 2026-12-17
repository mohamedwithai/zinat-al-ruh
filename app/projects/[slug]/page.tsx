import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import PageShell from '@/components/PageShell';
import ProjectGallery from '@/components/ProjectGallery';
import ProjectFilm from '@/components/ProjectFilm';
import { isRenderProject, projectPlace } from '@/lib/data';
import { Breadcrumbs, CtaBand, CtaButtons, JsonLd, ProjectCard, Facts } from '@/components/sp';
import { PROJECT_PAGES, coverOf, projectFor, projectPageBySlug, serviceBySlug } from '@/lib/pages';
import { ORG_ID, abs, breadcrumbLd, BUSINESS_NAME, CONTENT_UPDATED, CONTENT_UPDATED_LABEL } from '@/lib/seo';

type Params = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return PROJECT_PAGES.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const page = projectPageBySlug((await params).slug);
  if (!page) return {};
  const url = abs(`/projects/${page.slug}/`);
  const cover = coverOf(page);
  return {
    title: { absolute: page.metaTitle },
    description: page.metaDescription,
    alternates: { canonical: url },
    openGraph: {
      type: 'article',
      locale: 'en_AE',
      siteName: 'Zinat Al Ruh Technical Services',
      url,
      title: page.metaTitle,
      description: page.metaDescription,
      images: [{ url: abs(cover.src), alt: cover.alt }],
    },
    twitter: { card: 'summary_large_image', title: page.metaTitle, description: page.metaDescription, images: [abs(cover.src)] },
  };
}

export default async function ProjectPageRoute({ params }: Params) {
  const page = projectPageBySlug((await params).slug);
  if (!page) notFound();

  const project = projectFor(page);
  const url = abs(`/projects/${page.slug}/`);
  const services = page.services.map(serviceBySlug).filter((s) => !!s);
  const others = PROJECT_PAGES.filter((p) => p.slug !== page.slug);

  const ld = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${url}#webpage`,
        url,
        name: page.metaTitle,
        description: page.metaDescription,
        isPartOf: { '@id': abs('/#website') },
        primaryImageOfPage: abs(coverOf(page).src),
        dateModified: CONTENT_UPDATED,
        breadcrumb: breadcrumbLd([
          { name: 'Home', path: '/' },
          { name: 'Projects', path: '/#work' },
          { name: project.name, path: `/projects/${page.slug}/` },
        ]),
        inLanguage: 'en-AE',
      },
      project.film
        ? {
            '@type': 'VideoObject',
            '@id': `${url}#video`,
            name: `${project.name}: ${project.category}`,
            description: page.lead,
            thumbnailUrl: abs(project.slides[0].src),
            contentUrl: abs(project.film.src),
            uploadDate: project.film.uploadDate,
            duration: project.film.duration,
            creator: { '@id': ORG_ID },
          }
        : {
        '@type': 'ImageGallery',
        '@id': `${url}#gallery`,
        name: project.name,
        description: page.lead,
        creator: { '@id': ORG_ID },
        image: project.slides.map((s) => ({ '@type': 'ImageObject', contentUrl: abs(s.src), name: s.label, description: s.alt })),
      },
    ],
  };

  return (
    <PageShell topic={page.topic}>
      <JsonLd data={ld} />

      <section className="section sp-hero sp-hero-project" data-section="project">
        <div className="max-w-[1500px] w-full mx-auto">
          <Breadcrumbs trail={[{ name: 'Home', href: '/' }, { name: 'Projects', href: '/#work' }, { name: project.name }]} />
          <div className="sp-proj-head">
            <div>
              <div className="wk-kicker">
                <span className="wk-dot" /> {project.category} · {projectPlace(project)}
              </div>
              <h1 className="sp-h1 font-display">{page.title}</h1>
              <p className="sp-lead">{page.lead}</p>
            </div>
            <CtaButtons topic={page.topic} />
          </div>
          {project.film ? (
            <ProjectFilm project={project} className="sp-film" />
          ) : (
            <ProjectGallery slides={project.slides} title={project.name} />
          )}
        </div>
      </section>

      <section className="section section-tight" aria-label="About the project">
        <div className="max-w-[1500px] w-full mx-auto sp-split">
          <div className="sp-prose">
            <div className="eyebrow">THE PROJECT</div>
            {page.body.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </div>
          <div className="sp-includes">
            <h2 className="sp-h2 font-display">Scope</h2>
            <ul>
              {page.scope.map((i) => (
                <li key={i}>{i}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <Facts
        title="Project facts"
        items={[
          { k: 'Project', v: project.name },
          { k: 'Type', v: project.category },
          project.client ? { k: 'Client', v: project.client } : { k: 'Location', v: project.location },
          { k: 'Delivered by', v: BUSINESS_NAME },
          {
            k: 'Services',
            v: (
              <>
                {services.map((sv, i) => (
                  <span key={sv!.slug}>
                    {i > 0 && ', '}
                    <a href={`/services/${sv!.slug}/`}>{sv!.name}</a>
                  </span>
                ))}
              </>
            ),
          },
          { k: 'Shown here', v: project.film ? `${isRenderProject(project) ? '3D walkthrough film' : 'Project film'}, ${project.film.length}` : isRenderProject(project) ? `${project.slides.length} photoreal 3D renders` : `${project.slides.length} project photographs` },
          { k: 'Last updated', v: <time dateTime={CONTENT_UPDATED}>{CONTENT_UPDATED_LABEL}</time> },
        ]}
      />

      <section className="section section-tight" aria-label="Services on this project">
        <div className="max-w-[1500px] w-full mx-auto">
          <div className="eyebrow">SERVICES ON THIS PROJECT</div>
          <ul className="sp-chips">
            {services.map((s) => (
              <li key={s!.slug}>
                <a href={`/services/${s!.slug}/`}>{s!.name}</a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand
        topic={page.topic}
        title={
          <>
            Planning something <em>similar?</em>
          </>
        }
      />

      <section className="section section-tight" aria-label="More projects">
        <div className="max-w-[1500px] w-full mx-auto">
          <div className="eyebrow">MORE PROJECTS</div>
          <div className="sp-proj-grid">
            {others.map((p) => (
              <ProjectCard key={p.slug} page={p} />
            ))}
          </div>
        </div>
      </section>
    </PageShell>
  );
}
