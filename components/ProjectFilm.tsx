'use client';

import { track } from '@/lib/track';
import type { Project } from '@/lib/data';

/**
 * A project's film, shown in place of its photos. Nothing downloads until the
 * visitor presses play (preload="none"); the cover is the project's first slide.
 */
export default function ProjectFilm({ project, className = '' }: { project: Project; className?: string }) {
  if (!project.film) return null;
  const cover = project.slides[0];
  return (
    <div className={`pf ${className}`}>
      <video
        className="pf-video"
        src={project.film.src}
        poster={cover?.src}
        controls
        playsInline
        preload="none"
        aria-label={`${project.name}: project film, ${project.film.length}`}
        onPlay={() => track('video_play', { video_title: project.name })}
      />
    </div>
  );
}
