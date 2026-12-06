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

ffunction ProjectList({ items, duplicate = false }: { items: Project[]; duplicate?: boolean }) {
  return (
    <ul
      aria-label={duplicate ? undefined : 'Projects'}
      aria-hidden={duplicate || undefined}
      className="flex shrink-0 gap-6 pr-6"
    >
      {items.map((project, index) => (
        <li key={`${project.name}-${index}`} className="shrink-0">
          <a
            href={project.href} // Swap for your link property or remove if not a link
            tabIndex={duplicate ? -1 : undefined}
            className="group/item flex flex-col items-center gap-2 focus-visible:outline-none"
          >
            <div className="grid size-16 place-items-center overflow-hidden rounded-2xl border border-border bg-card transition-[border-color] duration-300 ease-out group-hover/item:border-foreground/30 group-focus-visible/item:border-foreground/30">
              <img
                alt={project.name}
                className="h-full w-full object-cover"
                src={project.logo}
              />
            </div>
            <span className="text-xs text-muted-foreground underline-offset-4 group-hover/item:underline group-focus-visible/item:underline">
              {project.name}
            </span>
          </a>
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
