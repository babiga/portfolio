import Link from 'next/link'
import { Expand } from 'lucide-react'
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
          <div className="project-media__stage"><DeviceFrame image={image} /></div>
          <div className="project-media__caption"><span>{image.alt}</span><Expand className="size-3.5 shrink-0" aria-hidden="true" /></div>
        </Link>
      ))}
    </div>
  )
}
