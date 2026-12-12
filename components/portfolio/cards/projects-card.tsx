import { ChevronRight } from 'lucide-react'
import { CardLabel } from '@/components/portfolio/card-label'
import { projects } from '@/lib/projects-data'

const MIN_TRACK_ITEMS = 8

type Project = (typeof projects)[number]

function ProjectList({ items, duplicate = false }: { items: Project[]; duplicate?: boolean }) {
  return (
    <ul
      aria-label={duplicate ? undefined : 'Projects'}
      aria-hidden={duplicate || undefined}
      className="flex shrink-0 gap-6 pr-6"
    >
      {items.map((project, index) => (
        <li key={`${project.name}-${index}`} className="shrink-0">
          <div className="grid size-14 place-items-center overflow-hidden rounded-xl border border-border bg-card">
            <img
              alt={duplicate || index >= projects.length ? '' : project.name}
              className="h-full w-full object-cover"
              src={project.logo}
            />
          </div>
        </li>
      ))}
    </ul>
  )
}


export function ProjectsCard() {
  const copies = Math.ceil(MIN_TRACK_ITEMS / projects.length)
  const loop = Array.from({ length: copies }, () => projects).flat()
  const reversedLoop = [...loop].reverse()

  return (
    <div className="flex flex-1 flex-col justify-between gap-4">
      <div className="flex items-center justify-between gap-3">
        <CardLabel>Projects</CardLabel>
        <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
          View
          <ChevronRight className="size-3.5" aria-hidden="true" />
        </span>
      </div>
      <div className="space-y-3 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
        <div className="flex w-max motion-safe:animate-marquee">
          <ProjectList items={loop} />
          <ProjectList items={loop} duplicate />
        </div>
        <div className="flex w-max motion-safe:animate-marquee" style={{ animationDirection: 'reverse' }} aria-hidden="true">
          <ProjectList items={reversedLoop} duplicate />
          <ProjectList items={reversedLoop} duplicate />
        </div>
      </div>
    </div>
  )
}
