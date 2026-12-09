import type { Metadata } from 'next'
import Link from 'next/link'
import { Suspense } from 'react'
import { ArrowLeft, ArrowUpLeft } from 'lucide-react'
import { projects } from '@/lib/projects-data'
import { ProjectShowcase } from '@/components/portfolio/projects/project-showcase'
import { ProjectLightbox } from '@/components/portfolio/projects/project-lightbox'
import './projects.css'

export const metadata: Metadata = {
  title: 'Projects — Baterdene Ochirbal',
  description: 'Projects by Baterdene Ochirbal, with screenshots and media galleries.',
}

export default function ProjectsPage() {
  return (
    <main className="projects-shell mx-auto w-full max-w-3xl px-4 sm:px-6" lang="en">
      <nav className="projects-nav" aria-label="Page navigation">
        <Link href="/" className="projects-home-link"><ArrowLeft className="size-4" aria-hidden="true" />Back home</Link>
        <span className="text-xs tracking-wide text-muted-foreground">babiga / portfolio</span>
      </nav>
      <header className="projects-intro">
        <p className="mb-4 text-xs font-medium tracking-[0.16em] text-muted-foreground">SELECTED WORK</p>
        <h1 className="font-display text-5xl font-semibold tracking-tight sm:text-7xl">Projects<span className="text-foreground/25">.</span></h1>
        <p className="mt-5 max-w-md text-sm leading-7 text-muted-foreground sm:text-base">A collection of products I’ve built, and a closer look at the details.</p>
      </header>
      <div className="projects-list">
        {projects.map((project, index) => <ProjectShowcase key={project.slug} project={project} index={index} />)}
      </div>
      <footer className="projects-footer">
        <span className="text-sm text-muted-foreground">Baterdene Ochirbal</span>
        <Link href="/" className="projects-home-link"><ArrowUpLeft className="size-4" aria-hidden="true" />Back home</Link>
      </footer>
      <Suspense fallback={null}><ProjectLightbox /></Suspense>
    </main>
  )
}
