import { ProjectCover } from './project-cover'
import { ProjectGallery } from './project-gallery'
import type { PortfolioProject } from '@/lib/projects-data'

export function ProjectShowcase({ project, index }: { project: PortfolioProject; index: number }) {
  return (
    <article id={project.slug} className="project-showcase" aria-labelledby={`project-${project.slug}`}>
      <ProjectCover image={project.cover} priority={index === 0} />
      <header className="project-showcase__header">
        <img src={project.logo} alt="" width={112} height={112} className="project-showcase__logo" />
        <h2 id={`project-${project.slug}`} className="mt-4 font-display text-2xl font-semibold tracking-tight sm:text-3xl">{project.name}</h2>
      </header>
      <ProjectGallery project={project} />
    </article>
  )
}
