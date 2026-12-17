import { ExternalLink } from 'lucide-react'
import { ProjectCover } from './project-cover'
import { ProjectGallery } from './project-gallery'
import type { PortfolioProject } from '@/lib/projects-data'

export function ProjectShowcase({ project, index }: { project: PortfolioProject; index: number }) {
  const description = project.description?.trim()
  const url = project.url?.trim()
  return (
    <article id={project.slug} className="project-showcase" aria-labelledby={`project-${project.slug}`}>
      <ProjectCover image={project.cover} priority={index === 0} />
      <header className="project-showcase__header">
        <img src={project.logo} alt="" width={128} height={128} className="project-showcase__logo" />
        <div className="project-showcase__details">
          <h2 id={`project-${project.slug}`} className="min-w-0 font-display text-lg mt-3 font-semibold tracking-tight wrap-break-word sm:text-xl sm:mt-1">
            {url ? (
              <a href={url} target="_blank" rel="noopener noreferrer"
                className="project-showcase__name-link"
                aria-label={`${project.name} (opens in a new tab)`}>
                {project.name}{'\u00a0'}<ExternalLink className="inline-block size-4 align-baseline sm:size-5" aria-hidden="true" />
              </a>
            ) : project.name}
          </h2>
          {description && <p className="project-showcase__description text-sm sm:text-base">{description}</p>}
        </div>
      </header>
      <ProjectGallery project={project} />
    </article>
  )
}
