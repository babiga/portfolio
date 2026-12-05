import { CardLabel } from '@/components/portfolio/card-label'
import { stats } from '@/lib/portfolio-data'

export function StatsCard() {
  return (
    <div className="flex flex-1 flex-col justify-between gap-4">
      <CardLabel>Track record</CardLabel>
      <dl className="grid grid-cols-2 gap-x-4 gap-y-3">
        {stats.map(stat => (
          <div key={stat.label} className="flex flex-col gap-0.5">
            <dt className="text-sm leading-snug text-muted-foreground">{stat.label}</dt>
            <dd className="font-display text-2xl font-semibold text-primary tabular-nums">
              {stat.value}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  )
}
