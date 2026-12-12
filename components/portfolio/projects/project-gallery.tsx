'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import useEmblaCarousel from 'embla-carousel-react'
import { DeviceFrame } from './device-frame'
import { projectMediaHref, type PortfolioProject } from '@/lib/projects-data'

export function ProjectGallery({ project }: { project: PortfolioProject }) {
  const router = useRouter()
  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: 'start',
    dragFree: true,
    containScroll: 'trimSnaps',
    loop: false,
    breakpoints: { '(prefers-reduced-motion: reduce)': { duration: 0 } },
  })

  if (!project.media.length) return <p className="project-gallery-empty">Screenshots and media coming soon.</p>

  return (
    <div className="project-gallery" aria-label={`${project.name} — media gallery`}>
      <div ref={emblaRef} className="project-gallery__viewport"
        data-draggable={project.media.length > 1 ? 'true' : undefined}
        onKeyDown={(event) => {
          if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return
          if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
            event.preventDefault()
            if (event.key === 'ArrowRight') emblaApi?.scrollNext()
            else emblaApi?.scrollPrev()
          }
        }}>
        <div className="project-gallery__container">
          {project.media.map((image) => (
            <Link key={image.id} id={`media-${project.slug}-${image.id}`}
              href={projectMediaHref(project.slug, image.id)} scroll={false}
              draggable={false}
              onKeyDown={(event) => {
                if (event.key !== 'Enter' || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return
                // A completed swipe can suppress the next native click; keyboard activation stays independent.
                event.preventDefault()
                router.push(projectMediaHref(project.slug, image.id), { scroll: false })
              }}
              className={`project-media project-media--${image.device}`}
              aria-label={`${image.alt} — enlarge image`}>
              <DeviceFrame image={image} />
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
