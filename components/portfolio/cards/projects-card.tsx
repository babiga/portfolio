import type { CSSProperties } from 'react'
import { CardLabel } from '@/components/portfolio/card-label'
import { projects } from '@/lib/portfolio-data'

const MIN_TRACK_ITEMS = 8

type Project = (typeof projects)[number]

const logoMask = (src: string): CSSProperties => ({
  maskImage: `url(${src})`,
  WebkitMaskImage: `url(${src})`,
  maskSize: 'contain',
  WebkitMaskSize: 'contain',
  maskRepeat: 'no-repeat',
  WebkitMaskRepeat: 'no-repeat',
  maskPosition: 'center',
  WebkitMaskPosition: 'center',
})

function ProjectList({ items, duplicate = false }: { items: Project[]; duplicate?: boolean }) {
  return (
    <ul
      aria-label={duplicate ? undefined : 'Projects'}
      aria-hidden={duplicate || undefined}
      className="flex shrink-0 gap-6 pr-6"
    >
      {items.map((project, index) => (
        <li key={`${project.name}-${index}`} className="flex shrink-0 flex-col items-center gap-2">
          <span className="grid size-16 place-items-center rounded-2xl border border-border bg-card transition-[border-color,transform] duration-300 ease-out group-hover:border-foreground/30 motion-safe:hover:scale-110">
            <span
              role="img"
              aria-label={project.name}
              className="size-8 bg-primary"
              style={logoMask(project.logo)}
            />
          </span>
          <span className="text-xs text-muted-foreground">{project.name}</span>
        </li>
      ))}
    </ul>
  )
}

export function ProjectsCard() {
  const copies = Math.ceil(MIN_TRACK_ITEMS / projects.length)
  const loop = Array.from({ length: copies }, () => projects).flat()

  return (
    <div className="group flex flex-1 flex-col justify-between gap-4">
      <CardLabel>Projects</CardLabel>
      <div className="overflow-hidden motion-reduce:overflow-x-auto [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
        <div className="flex w-max motion-safe:animate-marquee group-hover:[animation-play-state:paused]">
          <ProjectList items={loop} />
          <ProjectList items={loop} duplicate />
        </div>
      </div>
    </div>
  )
}
