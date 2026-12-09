'use client'

import { useCallback, useEffect, useRef, useSyncExternalStore } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { House } from 'lucide-react'
import Dock from '@/components/ui/dock'
import { projects } from '@/lib/projects-data'

const LOCATION_EVENT = 'projects:locationchange'
const COMPACT_QUERY = '(max-width: 639px), (pointer: coarse)'

function readProjectHash() {
  try {
    const slug = decodeURIComponent(window.location.hash.slice(1))
    return projects.some((project) => project.slug === slug) ? slug : ''
  } catch {
    return ''
  }
}

function subscribeLocation(notify: () => void) {
  window.addEventListener('hashchange', notify)
  window.addEventListener('popstate', notify)
  window.addEventListener(LOCATION_EVENT, notify)
  return () => {
    window.removeEventListener('hashchange', notify)
    window.removeEventListener('popstate', notify)
    window.removeEventListener(LOCATION_EVENT, notify)
  }
}

function subscribeCompact(notify: () => void) {
  const media = window.matchMedia(COMPACT_QUERY)
  media.addEventListener('change', notify)
  return () => media.removeEventListener('change', notify)
}

function writeProjectHash(slug: string, method: 'pushState' | 'replaceState') {
  const url = new URL(window.location.href)
  if (readProjectHash() === slug) return
  url.hash = slug
  window.history[method](window.history.state, '', url)
  window.dispatchEvent(new Event(LOCATION_EVENT))
}

function projectSection(slug: string) {
  const article = document.getElementById(slug)
  // Track the stationary grid cell, rather than the card's hover transform.
  return article?.closest<HTMLElement>('.custom-bento__cell') ?? article
}

function sectionScrollTop(element: HTMLElement) {
  const max = Math.max(0, document.documentElement.scrollHeight - window.innerHeight)
  return Math.min(max, Math.max(0, element.getBoundingClientRect().top + window.scrollY - 24))
}

function mediaViewerOpen() {
  const params = new URLSearchParams(window.location.search)
  const project = projects.find((item) => item.slug === params.get('project'))
  return Boolean(project?.media.some((image) => image.id === params.get('media')))
}

export function ProjectsDock() {
  const router = useRouter()
  const activeHash = useSyncExternalStore(subscribeLocation, readProjectHash, () => '')
  const compact = useSyncExternalStore(subscribeCompact, () => window.matchMedia(COMPACT_QUERY).matches, () => false)
  const params = useSearchParams()
  const activeSlug = activeHash || projects[0]?.slug
  const pendingScroll = useRef<{ slug: string; until: number } | null>(null)
  const pendingTimer = useRef<number | undefined>(undefined)
  const scheduleRef = useRef<(() => void) | null>(null)

  const beginNavigation = useCallback((slug: string) => {
    pendingScroll.current = { slug, until: performance.now() + 2500 }
    window.clearTimeout(pendingTimer.current)
    pendingTimer.current = window.setTimeout(() => {
      pendingScroll.current = null
      scheduleRef.current?.()
    }, 2500)
  }, [])

  const navigate = useCallback((slug: string) => {
    const section = projectSection(slug)
    if (!section) return
    beginNavigation(slug)
    writeProjectHash(slug, 'pushState')
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({ top: sectionScrollTop(section), behavior: reduced ? 'instant' : 'smooth' })
    scheduleRef.current?.()
  }, [beginNavigation])

  // Next's media viewer changes query parameters without a native hash event.
  useEffect(() => {
    window.dispatchEvent(new Event(LOCATION_EVENT))
    scheduleRef.current?.()
  }, [params])

  useEffect(() => {
    let frame = 0
    let navigationTimer = 0
    const sections = projects.flatMap((project) => {
      const element = projectSection(project.slug)
      return element ? [{ slug: project.slug, element }] : []
    })

    const syncViewport = () => {
      frame = 0
      if (!sections.length || mediaViewerOpen()) return

      const pending = pendingScroll.current
      if (pending) {
        const element = projectSection(pending.slug)
        const arrived = element && Math.abs(window.scrollY - sectionScrollTop(element)) < 3
        if (!arrived && performance.now() < pending.until) return
        pendingScroll.current = null
        window.clearTimeout(pendingTimer.current)
      }

      const line = Math.min(window.innerHeight * 0.32, 260)
      let current = sections[0].slug
      for (const section of sections) {
        if (section.element.getBoundingClientRect().top <= line) current = section.slug
      }
      if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2) {
        current = sections[sections.length - 1].slug
      }
      writeProjectHash(current, 'replaceState')
    }

    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(syncViewport)
    }
    scheduleRef.current = schedule

    const restoreHash = () => {
      const slug = readProjectHash()
      const section = slug && projectSection(slug)
      if (!section || mediaViewerOpen()) {
        schedule()
        return
      }
      beginNavigation(slug)
      // Wait for the browser's own history restoration before aligning the card.
      window.clearTimeout(navigationTimer)
      navigationTimer = window.setTimeout(() => {
        window.scrollTo({ top: sectionScrollTop(section), behavior: 'instant' })
        schedule()
      }, 0)
    }

    const interrupt = () => {
      pendingScroll.current = null
      window.clearTimeout(pendingTimer.current)
      schedule()
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End', ' '].includes(event.key)) interrupt()
    }

    const shell = document.querySelector<HTMLElement>('.projects-shell')
    const measureEndSpace = () => {
      const last = sections[sections.length - 1]?.element
      if (last) shell?.style.setProperty('--last-project-height', `${last.getBoundingClientRect().height}px`)
      schedule()
    }
    const observer = new IntersectionObserver(schedule, { rootMargin: '-20% 0px -60% 0px', threshold: 0 })
    const resize = new ResizeObserver(measureEndSpace)
    sections.forEach(({ element }) => { observer.observe(element); resize.observe(element) })
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    window.addEventListener('popstate', restoreHash)
    window.addEventListener('hashchange', restoreHash)
    window.addEventListener('wheel', interrupt, { passive: true })
    window.addEventListener('touchstart', interrupt, { passive: true })
    window.addEventListener('keydown', onKeyDown)
    // Let even the last short card reach the same scroll position as other cards.
    measureEndSpace()
    restoreHash()

    return () => {
      observer.disconnect()
      resize.disconnect()
      window.cancelAnimationFrame(frame)
      window.clearTimeout(navigationTimer)
      window.clearTimeout(pendingTimer.current)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      window.removeEventListener('popstate', restoreHash)
      window.removeEventListener('hashchange', restoreHash)
      window.removeEventListener('wheel', interrupt)
      window.removeEventListener('touchstart', interrupt)
      window.removeEventListener('keydown', onKeyDown)
      shell?.style.removeProperty('--last-project-height')
      scheduleRef.current = null
    }
  }, [beginNavigation])

  return (
    <nav className="projects-dock" aria-label="Project navigation">
      <Dock
        ariaLabel="Projects"
        className="projects-dock__panel"
        position="bottom"
        theme="light"
        baseItemSize={compact ? 44 : 48}
        magnification={compact ? 44 : 68}
        panelHeight={compact ? 56 : 66}
        gap={compact ? 4 : 10}
        accentColor="#b28b00"
        showBadges={false}
        items={[
          ...projects.map((project) => ({
            label: project.name,
            icon: <img className="projects-dock__logo" src={project.logo} alt="" width={48} height={48} draggable={false} />,
            active: activeSlug === project.slug,
            onClick: () => navigate(project.slug),
          })),
          {
            label: 'Back home',
            icon: <House className="size-6" aria-hidden="true" />,
            onClick: () => router.push('/'),
          },
        ]}
      />
    </nav>
  )
}
