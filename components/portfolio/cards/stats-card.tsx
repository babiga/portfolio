import { CardLabel } from '@/components/portfolio/card-label'
import { stats } from '@/lib/portfolio-data'

const STAT_STAGGER_MS = 100

export function StatsCard() {
  return (
    <div
      className="absolute inset-0 flex flex-col gap-3 bg-cover bg-center p-[var(--mb-pad)]"
      style={{ backgroundImage: "url('/gradient-gold.jpeg')" }}
    >
      <CardLabel>Track record</CardLabel>
      <dl className="grid flex-1 grid-cols-2 grid-rows-2 [&>div]:border-foreground/5 [&>div:nth-child(even)]:border-l [&>div:nth-child(n+3)]:border-t">
        {stats.map(({ label, value, icon: Icon }, index) => (
          <div
            key={label}
            className="flex min-w-0 flex-col justify-center gap-1.5 px-4 py-2 odd:pl-0 even:pr-0 motion-safe:animate-fade-up"
            style={{ animationDelay: `${index * STAT_STAGGER_MS}ms` }}
          >
            <dd className="font-display text-[28px] font-semibold leading-none tracking-tight text-primary tabular-nums">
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
