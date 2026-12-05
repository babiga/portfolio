import type { CSSProperties } from 'react'
import { CardLabel } from '@/components/portfolio/card-label'
import { projects } from '@/lib/portfolio-data'

const TILTS = [
  'motion-safe:group-hover:-rotate-6',
  'motion-safe:group-hover:rotate-3',
  'motion-safe:group-hover:rotate-6',
]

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

export function ProjectsCard() {
  return (
    <div className="group flex flex-1 flex-col justify-between gap-4">
      <CardLabel>Projects</CardLabel>
      <ul className="flex flex-1 items-center justify-around gap-2">
        {projects.map((project, index) => (
          <li key={project.name} className="flex flex-col items-center gap-3">
            <span
              className={`grid size-16 place-items-center rounded-2xl border border-border bg-card transition-all duration-500 ease-out group-hover:border-foreground/30 motion-safe:group-hover:-translate-y-2 motion-safe:group-hover:scale-110 ${TILTS[index % TILTS.length]}`}
              style={{ transitionDelay: `${index * 80}ms` }}
            >
              <span
                role="img"
                aria-label={project.name}
                className="size-8 bg-primary transition-colors duration-500 group-hover:bg-muted-foreground"
                style={logoMask(project.logo)}
              />
            </span>
            <span className="text-sm text-muted-foreground transition-colors group-hover:text-foreground">
              {project.name}
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}
