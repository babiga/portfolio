import { Globe } from 'lucide-react'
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
          <h2 id={`project-${project.slug}`} className="min-w-0 font-display text-2xl font-semibold tracking-tight wrap-break-word sm:text-3xl">{project.name}</h2>
          {description && <p className="project-showcase__description">{description}</p>}
        </div>
        {url && (
          <a href={url} target="_blank" rel="noopener noreferrer"
            className="project-showcase__website"
            aria-label={`Visit ${project.name} website (opens in a new tab)`}>
            <Globe className="size-5" aria-hidden="true" />
          </a>
        )}
      </header>
      <ProjectGallery project={project} />
    </article>
  )
}
