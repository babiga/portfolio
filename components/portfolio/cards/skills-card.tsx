import { CardLabel } from '@/components/portfolio/card-label'
import { skillGroups, type SkillTone } from '@/lib/portfolio-data'

const GROUP_STAGGER_MS = 120

const TONE_CLASSNAMES: Record<SkillTone, string> = {
  frontend: 'bg-skill-frontend',
  backend: 'bg-skill-backend',
  data: 'bg-skill-data',
  product: 'bg-skill-product',
}

export function SkillsCard() {
  return (
    <div className="flex flex-1 flex-col gap-4">
      <CardLabel>Skills</CardLabel>
      <div className="flex flex-1 flex-col justify-center gap-5">
        {skillGroups.map((group, groupIndex) => {
          const Icon = group.icon

          return (
            <section
              key={group.title}
              className="flex flex-col gap-2.5 motion-safe:animate-fade-up"
              style={{ animationDelay: `${groupIndex * GROUP_STAGGER_MS}ms` }}
            >
              <h3 className="flex items-center gap-2 text-sm font-medium">
                <span
                  className={`grid size-7 shrink-0 place-items-center rounded-md text-white ${TONE_CLASSNAMES[group.tone]}`}
                >
                  <Icon aria-hidden="true" className="size-3.5" />
                </span>
                {group.title}
              </h3>
              <ul className="flex flex-wrap gap-1.5">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-md border bg-background px-2 py-1 text-xs leading-snug text-foreground/80"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </section>
          )
        })}
      </div>
    </div>
  )
}
