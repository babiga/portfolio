import { DeviceFrame } from './device-frame'
import { ProjectGallery } from './project-gallery'
import type { PortfolioProject } from '@/lib/projects-data'

export function ProjectShowcase({ project, index }: { project: PortfolioProject; index: number }) {
  return (
    <article id={project.slug} className="project-showcase" aria-labelledby={`project-${project.slug}`}>
      <header className="project-showcase__header">
        <div className="project-showcase__identity">
          <img src={project.logo} alt="" width={48} height={48} className="project-showcase__logo" />
          <h2 id={`project-${project.slug}`} className="font-display text-2xl font-semibold tracking-tight sm:text-3xl">{project.name}</h2>
        </div>
        <span aria-hidden="true" className="project-showcase__number">{String(index + 1).padStart(2, '0')}</span>
      </header>
      <div className="project-showcase__cover">
        <DeviceFrame image={project.cover} priority={index === 0} placeholder={(
          <div className="project-cover-empty">
            <img src={project.logo} alt="" width={80} height={80} />
            <span className="text-xs text-muted-foreground">Нүүр зураг нэмэгдэнэ</span>
          </div>
        )} />
      </div>
      <ProjectGallery project={project} />
    </article>
  )
}
