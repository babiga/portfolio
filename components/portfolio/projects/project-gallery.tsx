import Link from 'next/link'
import { DeviceFrame } from './device-frame'
import { projectMediaHref, type PortfolioProject } from '@/lib/projects-data'

export function ProjectGallery({ project }: { project: PortfolioProject }) {
  if (!project.media.length) return <p className="project-gallery-empty">Screenshots and media coming soon.</p>

  return (
    <div className="project-gallery" aria-label={`${project.name} — media gallery`}>
      {project.media.map((image) => (
        <Link key={image.id} id={`media-${project.slug}-${image.id}`}
          href={projectMediaHref(project.slug, image.id)} scroll={false}
          className={`project-media project-media--${image.device}`}
          aria-label={`${image.alt} — enlarge image`}>
          <DeviceFrame image={image} />
        </Link>
      ))}
    </div>
  )
}
