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
          <div className="flex flex-col items-center gap-2">
            <div className="grid size-16 place-items-center overflow-hidden rounded-2xl border border-border bg-card">
              <img
                alt=""
                className="h-full w-full object-cover"
                src={project.logo}
              />
            </div>
            <span className="text-xs text-muted-foreground">
              {project.name}
            </span>
          </div>
        </li>
      ))}
    </ul>
  )
}


export function ProjectsCard() {
  const copies = Math.ceil(MIN_TRACK_ITEMS / projects.length)
  const loop = Array.from({ length: copies }, () => projects).flat()

  return (
    <div className="flex flex-1 flex-col justify-between gap-4">
      <div className="flex items-center justify-between gap-3">
        <CardLabel>Projects</CardLabel>
        <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
          View
          <ChevronRight className="size-3.5" aria-hidden="true" />
        </span>
      </div>
      <div className="overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
        <div className="flex w-max motion-safe:animate-marquee">
          <ProjectList items={loop} />
          <ProjectList items={loop} duplicate />
        </div>
      </div>
    </div>
  )
}
