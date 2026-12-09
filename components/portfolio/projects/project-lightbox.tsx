'use client'

import { Dialog } from '@base-ui/react/dialog'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { usePathname, useRouter, useSearchParams } from 'next/navigation'
import { useCallback, useEffect, useRef } from 'react'
import { Button } from '@/components/ui/button'
import { projects } from '@/lib/projects-data'
import { DeviceFrame } from './device-frame'
import Carousel from '@/components/ui/carousel'

export function ProjectLightbox() {
  const params = useSearchParams()
  const pathname = usePathname()
  const router = useRouter()
  const project = projects.find((item) => item.slug === params.get('project'))
  const index = project?.media.findIndex((item) => item.id === params.get('media')) ?? -1
  const image = project?.media[index]
  const open = Boolean(image)
  const previousOpen = useRef(open)
  const openedFromPage = useRef(false)
  const returnFocusId = useRef<string | null>(project && image ? `media-${project.slug}-${image.id}` : null)
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (open && !previousOpen.current) openedFromPage.current = true
    if (open && project && image && !previousOpen.current) returnFocusId.current = `media-${project.slug}-${image.id}`
    previousOpen.current = open
  }, [open, project, image])

  const close = useCallback(() => {
    if (openedFromPage.current) {
      openedFromPage.current = false
      router.back()
    } else {
      const next = new URLSearchParams(params.toString())
      next.delete('project')
      next.delete('media')
      const query = next.toString()
      router.replace(`${pathname}${query ? `?${query}` : ''}${window.location.hash}`, { scroll: false })
    }
  }, [params, pathname, router])

  const selectImage = useCallback((nextIndex: number) => {
    if (!project || nextIndex === index || nextIndex < 0 || nextIndex >= project.media.length) return
    const next = new URLSearchParams(params.toString())
    next.set('media', project.media[nextIndex].id)
    router.replace(`${pathname}?${next.toString()}${window.location.hash}`, { scroll: false })
  }, [project, index, params, pathname, router])

  const navigate = (direction: -1 | 1) => selectImage(index + direction)

  return (
    <Dialog.Root open={open} onOpenChange={(nextOpen) => { if (!nextOpen) close() }}>
      <Dialog.Portal>
        <Dialog.Backdrop className="project-lightbox__backdrop" />
        <Dialog.Popup className="project-lightbox" lang="en" initialFocus={closeRef}
          onKeyDownCapture={(event) => {
            if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return
            if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
              event.preventDefault()
              navigate(event.key === 'ArrowLeft' ? -1 : 1)
            }
          }}
          finalFocus={() => returnFocusId.current ? document.getElementById(returnFocusId.current) : true}>
          {project && image && <>
            <header className="project-lightbox__header">
              <div className="min-w-0">
                <Dialog.Title className="truncate font-display text-lg font-semibold">{project.name}</Dialog.Title>
                <Dialog.Description className="mt-1 truncate text-xs text-muted-foreground">{image.alt}</Dialog.Description>
              </div>
              <Dialog.Close render={<Button ref={closeRef} variant="outline" size="sm" />}><X aria-hidden="true" />Close</Dialog.Close>
            </header>
            <div className="project-lightbox__stage">
              <Button className="project-lightbox__nav" variant="outline" size="icon" disabled={index === 0} onClick={() => navigate(-1)} aria-label="Previous image"><ChevronLeft className="size-5" aria-hidden="true" /></Button>
              <div className="project-lightbox__image">
                <Carousel key={project.slug} className="project-lightbox__carousel" baseWidth="100%"
                  height="100%" contained frame={false} effect="slide" indicator="none"
                  theme="light" index={index} onChange={selectImage}
                  ariaLabel={`${project.name} — enlarged media`}
                  items={project.media.map((media) => (
                    <div className="project-lightbox__slide" key={media.id}>
                      <DeviceFrame image={media} expanded />
                    </div>
                  ))} />
              </div>
              <Button className="project-lightbox__nav" variant="outline" size="icon" disabled={index === project.media.length - 1} onClick={() => navigate(1)} aria-label="Next image"><ChevronRight className="size-5" aria-hidden="true" /></Button>
            </div>
            <footer className="project-lightbox__footer">
              <span className="text-xs tabular-nums text-muted-foreground" aria-live="polite" aria-atomic="true">{index + 1} / {project.media.length}</span>
            </footer>
          </>}
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
