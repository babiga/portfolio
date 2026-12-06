import { CardLabel } from '@/components/portfolio/card-label'
import { stats } from '@/lib/portfolio-data'

const STAT_STAGGER_MS = 100

export function StatsCard() {
  return (
    <div className="flex flex-1 flex-col justify-between gap-4">
      <CardLabel>Track record</CardLabel>
      <dl className="grid grid-cols-2 divide-x divide-border [&>div:nth-child(n+3)]:border-t [&>div:nth-child(n+3)]:border-border">
        {stats.map(({ label, value, icon: Icon }, index) => (
          <div
            key={label}
            className="flex flex-col gap-2 px-3 py-3 odd:pl-0 even:pl-5 motion-safe:animate-fade-up"
            style={{ animationDelay: `${index * STAT_STAGGER_MS}ms` }}
          >
            <dd className="font-display text-3xl font-semibold leading-none tracking-tight text-primary tabular-nums">
              {value}
            </dd>
            <dt className="flex items-center gap-1.5 text-sm leading-snug text-muted-foreground">
              <Icon aria-hidden="true" className="size-3.5 shrink-0" />
              {label}
            </dt>
          </div>
        ))}
      </dl>
    </div>
  )
}
