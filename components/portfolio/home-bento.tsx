import type { MagicBentoItem } from '@/components/magic-bento/magic-bento'
import { BentoGrid } from '@/components/portfolio/bento-grid'
import { AboutCard } from '@/components/portfolio/cards/about-card'
import { ContactCard } from '@/components/portfolio/cards/contact-card'
import { InterestsCard } from '@/components/portfolio/cards/interests-card'
import { LocationCard } from '@/components/portfolio/cards/location-card'
import { ProjectsCard } from '@/components/portfolio/cards/projects-card'
import { LinksCard } from '@/components/portfolio/cards/links-card'
import { SkillsCard } from '@/components/portfolio/cards/skills-card'
import { StatsCard } from '@/components/portfolio/cards/stats-card'
import { profile } from '@/lib/portfolio-data'

export function HomeBento() {
  const items: MagicBentoItem[] = [
    { id: 'about', colSpan: 2, rowSpan: 2, image: profile.photoUrl, content: <AboutCard /> },
    { id: 'projects', colSpan: 2, content: <ProjectsCard /> },
    { id: 'stats', colSpan: 2, content: <StatsCard /> },
    { id: 'skills', colSpan: 2, rowSpan: 3, content: <SkillsCard /> },
    { id: 'interests', colSpan: 2, content: <InterestsCard /> },
    { id: 'contact', colSpan: 2, content: <ContactCard /> },
    { id: 'location', colSpan: 2, content: <LocationCard /> },
    { id: 'artist', colSpan: 2, content: <LocationCard /> },
    { id: 'links', colSpan: 2, content: <LinksCard /> },
  ]

  return (
    <section aria-label="Portfolio overview">
      <BentoGrid items={items} />
    </section>
  )
}
