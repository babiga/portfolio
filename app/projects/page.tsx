import type { Metadata } from 'next'
import Link from 'next/link'
import { Suspense } from 'react'
import { ChevronLeft } from 'lucide-react'
import { projects } from '@/lib/projects-data'
import { profile } from '@/lib/portfolio-data'
import { ProjectShowcase } from '@/components/portfolio/projects/project-showcase'
import { ProjectLightbox } from '@/components/portfolio/projects/project-lightbox'
import CustomBento from '@/components/custom-bento/custom-bento'
import { ProjectsDock } from '@/components/portfolio/projects/projects-dock'
import './projects.css'

const pageName = "Babiga's projects"
const pageTitle = `${pageName} — ${profile.name}`
const pageDescription =
  "Explore Babiga's projects: web and mobile products by Baterdene Ochirbal, a full-stack product engineer based in Ulaanbaatar, Mongolia."

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  authors: [{ name: profile.name }],
  keywords: ["Babiga's projects", 'Babiga portfolio', profile.name, 'web development', 'mobile development', ...projects.map((project) => project.name)],
  openGraph: {
    title: pageTitle,
    description: pageDescription,
    type: 'website',
    locale: 'en_US',
    siteName: `${profile.name} (babiga)`,
  },
  twitter: {
    card: 'summary',
    title: pageTitle,
    description: pageDescription,
  },
}

const structuredData = {
  '@context': 'https://schema.org',
  '@type': 'CollectionPage',
  name: pageName,
  description: pageDescription,
  inLanguage: 'en',
  author: {
    '@type': 'Person',
    name: profile.name,
    alternateName: profile.handle,
    jobTitle: profile.role,
  },
  mainEntity: {
    '@type': 'ItemList',
    itemListElement: projects.map((project, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: project.name,
      url: `/projects#${project.slug}`,
    })),
  },
}

export default function ProjectsPage() {
  return (
    <main className="projects-shell mx-auto w-full max-w-3xl px-4 sm:px-6" lang="en">
      <link rel="canonical" href="/projects" />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, '\\u003c') }}
      />
      <header className="projects-intro">
        <Link href="/" className="projects-home-link mb-4"><ChevronLeft className="size-4" aria-hidden="true" />Back home</Link>
        <h1 className="font-display text-4xl font-semibold tracking-tight sm:text-6xl">{pageName}</h1>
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
