import { CardLabel } from '@/components/portfolio/card-label'
import { LocationMap } from '@/components/portfolio/location-map'
import { profile } from '@/lib/portfolio-data'

export function LocationCard() {
  return (
    <div id="location" className="flex min-h-0 flex-1 scroll-mt-6 flex-col gap-4">
      <CardLabel>Based in</CardLabel>
      <LocationMap />
      <div className="flex shrink-0 flex-col gap-1">
        <p className="font-display text-3xl font-semibold text-balance">Ulaanbaatar</p>
        <p className="text-sm text-muted-foreground">
          Mongolia · {profile.timeZone}
        </p>
      </div>
    </div>
  )
}
