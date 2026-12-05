import { CardLabel } from '@/components/portfolio/card-label'
import { stats } from '@/lib/portfolio-data'

const STAT_STAGGER_MS = 100

export function StatsCard() {
  return (
    <div className="flex flex-1 flex-col justify-between gap-4">
      <CardLabel>Track record</CardLabel>
      <dl className="grid grid-cols-2 gap-x-6 gap-y-3">
        {stats.map(({ label, value, icon: Icon }, index) => (
          <div
            key={label}
            className="flex flex-col gap-1 motion-safe:animate-fade-up"
            style={{ animationDelay: `${index * STAT_STAGGER_MS}ms` }}
          >
            <dt className="flex items-center gap-2 text-sm leading-snug text-muted-foreground">
              <span className="grid size-7 shrink-0 place-items-center rounded-lg bg-muted">
                <Icon aria-hidden="true" className="size-3.5 text-foreground" />
              </span>
              {label}
            </dt>
            <dd className="font-display text-2xl font-semibold text-primary tabular-nums">
              {value}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  )
}
