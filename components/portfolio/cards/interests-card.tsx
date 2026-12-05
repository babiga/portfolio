import { CardLabel } from '@/components/portfolio/card-label'
import { interests } from '@/lib/portfolio-data'

const TILE_STAGGER_MS = 90

export function InterestsCard() {
  return (
    <div className="flex flex-1 flex-col justify-between gap-4">
      <CardLabel>Interests</CardLabel>
      <ul className="grid grid-cols-2 gap-2">
        {interests.map(({ label, icon: Icon }, index) => (
          <li
            key={label}
            className="motion-safe:animate-fade-up"
            style={{ animationDelay: `${index * TILE_STAGGER_MS}ms` }}
          >
            <div className="flex items-center gap-2.5 rounded-xl border border-border bg-background/40 px-3 py-2.5 text-sm leading-snug transition-colors hover:border-foreground/30">
              <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-muted">
                <Icon aria-hidden="true" className="size-4" />
              </span>
              {label}
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
