'use client'

import Link from 'next/link'
import { Expand } from 'lucide-react'
import { useSyncExternalStore } from 'react'
import Carousel from '@/components/ui/carousel'
import { DeviceFrame } from './device-frame'
import type { PortfolioProject } from '@/lib/projects-data'

const galleryEvent = 'projects:gallerychange'
function subscribe(callback: () => void) {
  window.addEventListener('popstate', callback)
  window.addEventListener(galleryEvent, callback)
  return () => {
    window.removeEventListener('popstate', callback)
    window.removeEventListener(galleryEvent, callback)
  }
}
const getSearch = () => window.location.search
const getServerSearch = () => ''

export function ProjectGallery({ project }: { project: PortfolioProject }) {
  const search = useSyncExternalStore(subscribe, getSearch, getServerSearch)
  if (!project.media.length) return <p className="project-gallery-empty">Screenshots and media coming soon.</p>
  const params = new URLSearchParams(search)
  const selectionKey = `gallery-${project.slug}`
  const index = Math.max(0, project.media.findIndex(image => image.id === params.get(selectionKey)))

  return (
    <div className="project-gallery">
      <Carousel baseWidth={project.media[0].device === 'mobile' ? 420 : '100%'}
        aspectRatio={project.media[0].width / project.media[0].height} peek={72} gap={20}
        frame={false} effect="scale" indicator="dots" arrows theme="light"
        ariaLabel={`${project.name} — media gallery`} index={index}
        onChange={(nextIndex) => {
          const next = new URLSearchParams(window.location.search)
          if (nextIndex === 0) next.delete(selectionKey)
          else next.set(selectionKey, project.media[nextIndex].id)
          const query = next.toString()
          window.history.replaceState(null, '', `${window.location.pathname}${query ? `?${query}` : ''}${window.location.hash}`)
          window.dispatchEvent(new Event(galleryEvent))
        }}
        items={project.media.map((image, itemIndex) => {
          const target = new URLSearchParams(search)
          target.set('project', project.slug)
          target.set('media', image.id)
          return (
            <Link key={image.id} id={`media-${project.slug}-${image.id}`}
              href={`/projects?${target.toString()}#${project.slug}`} scroll={false}
              draggable={false}
              tabIndex={itemIndex === index ? 0 : -1}
              className="project-media"
              aria-label={`${image.alt} — enlarge image`}>
              <div className="project-media__visual"><DeviceFrame image={image} expanded /></div>
              <div className="project-media__caption"><span>{image.alt}</span><Expand className="size-3.5 shrink-0" aria-hidden="true" /></div>
            </Link>
          )
        })} />
    </div>
  )
}
