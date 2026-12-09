import { CardLabel } from '@/components/portfolio/card-label'
import { stats } from '@/lib/portfolio-data'

const STAT_STAGGER_MS = 100

export function StatsCard() {
  return (
    <div
      className="absolute inset-0 flex flex-col justify-between gap-4 bg-cover bg-center p-[var(--mb-pad)]"
      style={{ backgroundImage: "url('/gradient_gold.jpeg')" }}
    >
      <CardLabel>Track record</CardLabel>
      <dl className="grid grid-cols-2 [&>div]:border-border [&>div:nth-child(even)]:border-l [&>div:nth-child(n+3)]:border-t">
        {stats.map(({ label, value, icon: Icon }, index) => (
          <div
            key={label}
            className="flex flex-col gap-2 px-3 py-3 odd:pl-0 even:pl-5 motion-safe:animate-fade-up"
            style={{ animationDelay: `${index * STAT_STAGGER_MS}ms` }}
          >
            <dd className="font-display text-xl font-semibold leading-none tracking-tight text-primary tabular-nums">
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
