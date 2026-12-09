import type { Metadata } from 'next'
import Link from 'next/link'
import { Suspense } from 'react'
import { ChevronLeft } from 'lucide-react'
import { projects } from '@/lib/projects-data'
import { ProjectShowcase } from '@/components/portfolio/projects/project-showcase'
import { ProjectLightbox } from '@/components/portfolio/projects/project-lightbox'
import CustomBento from '@/components/custom-bento/custom-bento'
import { ProjectsDock } from '@/components/portfolio/projects/projects-dock'
import './projects.css'

export const metadata: Metadata = {
  title: 'Projects — Baterdene Ochirbal',
  description: 'Projects by Baterdene Ochirbal, with screenshots and media galleries.',
}

export default function ProjectsPage() {
  return (
    <main className="projects-shell mx-auto w-full max-w-3xl px-4 sm:px-6" lang="en">
      <header className="projects-intro">
        <Link href="/" className="projects-home-link mb-4"><ChevronLeft className="size-4" aria-hidden="true" />Back home</Link>
        <h1 className="font-display text-5xl font-semibold tracking-tight sm:text-7xl">Projects</h1>
      </header>
      <CustomBento
        className="projects-list"
        columns={1}
        rowHeight={0}
        theme="light"
        glowColor="239, 191, 5"
        enableBorderGlow
        enableSpotlight
        enableStars
        particleCount={33}
        enableTilt
        clickEffect
        items={projects.map((project, index) => ({
          id: project.slug,
          colSpan: 1,
          rowSpan: 1,
          content: <ProjectShowcase project={project} index={index} />,
        }))}
      />
      <Suspense fallback={null}>
        <ProjectLightbox />
        <ProjectsDock />
      </Suspense>
    </main>
  )
}
