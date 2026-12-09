import { CardLabel } from '@/components/portfolio/card-label'
import { LocationMap } from '@/components/portfolio/location-map'
import { profile } from '@/lib/portfolio-data'

export function LocationCard() {
  return (
    <div id="location" className="absolute inset-0 isolate flex scroll-mt-6 flex-col justify-between p-[var(--mb-pad)]">
      <LocationMap />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-[1] bg-[linear-gradient(to_top,rgba(255,255,255,0.94),transparent_40%)]" />
      <div className="pointer-events-none relative z-[2] w-fit">
        <CardLabel>Based in</CardLabel>
      </div>
      <div className="pointer-events-none relative z-[2] flex flex-col gap-1">
        <p className="font-display text-3xl font-semibold text-balance">Ulaanbaatar</p>
        <p className="text-sm text-muted-foreground">
          Mongolia · {profile.timeZone}
        </p>
      </div>
    </div>
  )
}
