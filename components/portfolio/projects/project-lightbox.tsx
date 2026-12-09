'use client'

import { Dialog } from '@base-ui/react/dialog'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { usePathname, useRouter, useSearchParams } from 'next/navigation'
import { useCallback, useEffect, useRef } from 'react'
import { Button } from '@/components/ui/button'
import { projects } from '@/lib/projects-data'
import { DeviceFrame } from './device-frame'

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
  const swipeStart = useRef<{ pointerId: number; x: number; y: number; imageId: string } | null>(null)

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

  const navigate = useCallback((direction: -1 | 1) => {
    if (!project || index < 0 || project.media.length < 2) return
    const nextIndex = index + direction
    if (nextIndex < 0 || nextIndex >= project.media.length) return
    const next = new URLSearchParams(params.toString())
    next.set('media', project.media[nextIndex].id)
    router.replace(`${pathname}?${next.toString()}${window.location.hash}`, { scroll: false })
  }, [project, index, params, pathname, router])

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
              <div className="project-lightbox__image"
                onPointerDown={(event) => {
                  if (!event.isPrimary) {
                    swipeStart.current = null
                    return
                  }
                  if (event.button !== 0) return
                  swipeStart.current = { pointerId: event.pointerId, x: event.clientX, y: event.clientY, imageId: `${project.slug}/${image.id}` }
                  event.currentTarget.setPointerCapture(event.pointerId)
                }}
                onPointerUp={(event) => {
                  const start = swipeStart.current
                  swipeStart.current = null
                  if (!start || start.pointerId !== event.pointerId || start.imageId !== `${project.slug}/${image.id}`) return
                  const dx = event.clientX - start.x
                  const dy = event.clientY - start.y
                  if (Math.abs(dx) >= 48 && Math.abs(dx) > Math.abs(dy) * 1.25) navigate(dx < 0 ? 1 : -1)
                }}
                onPointerCancel={() => { swipeStart.current = null }}
                onLostPointerCapture={() => { swipeStart.current = null }}>
                <DeviceFrame key={`${project.slug}-${image.id}`} image={image} expanded />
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
