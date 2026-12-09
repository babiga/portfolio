import type { Metadata } from 'next'
import Link from 'next/link'
import { Suspense } from 'react'
import { ArrowLeft, ArrowUpLeft } from 'lucide-react'
import { projects } from '@/lib/projects-data'
import { ProjectShowcase } from '@/components/portfolio/projects/project-showcase'
import { ProjectLightbox } from '@/components/portfolio/projects/project-lightbox'
import './projects.css'

export const metadata: Metadata = {
  title: 'Бүтээлүүд — Baterdene Ochirbal',
  description: 'Baterdene Ochirbal-ийн бүтээлүүд, дэлгэцийн зураг болон медиа галерей.',
}

export default function ProjectsPage() {
  return (
    <main className="projects-shell" lang="mn">
      <nav className="projects-nav" aria-label="Хуудасны холбоос">
        <Link href="/" className="projects-home-link"><ArrowLeft className="size-4" aria-hidden="true" />Нүүр хуудас</Link>
        <span className="text-xs tracking-wide text-muted-foreground">babiga / portfolio</span>
      </nav>
      <header className="projects-intro">
        <p className="mb-4 text-xs font-medium tracking-[0.16em] text-muted-foreground">БҮТЭЭЛИЙН ЦУГЛУУЛГА</p>
        <h1 className="font-display text-5xl font-semibold tracking-tight sm:text-7xl">Бүтээлүүд<span className="text-foreground/25">.</span></h1>
        <p className="mt-5 max-w-md text-sm leading-7 text-muted-foreground sm:text-base">Миний бүтээсэн бүтээгдэхүүнүүдийн өнгө төрх, дэлгэцүүд, жижиг деталиуд.</p>
      </header>
      <div className="projects-list">
        {projects.map((project, index) => <ProjectShowcase key={project.slug} project={project} index={index} />)}
      </div>
      <footer className="projects-footer">
        <span className="text-sm text-muted-foreground">Baterdene Ochirbal</span>
        <Link href="/" className="projects-home-link"><ArrowUpLeft className="size-4" aria-hidden="true" />Нүүр хуудас</Link>
      </footer>
      <Suspense fallback={null}><ProjectLightbox /></Suspense>
    </main>
  )
}
