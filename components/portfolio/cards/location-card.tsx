import { CardLabel } from '@/components/portfolio/card-label'
import { profile } from '@/lib/portfolio-data'

export function LocationCard() {
  return (
    <div className="flex flex-1 flex-col justify-between gap-4">
      <CardLabel>Based in</CardLabel>
      <div className="flex flex-col gap-1">
        <p className="font-display text-3xl font-semibold text-balance">Ulaanbaatar</p>
        <p className="text-sm text-muted-foreground">
          Mongolia · {profile.timeZone}
        </p>
      </div>
    </div>
  )
}
