import { CardLabel } from '@/components/portfolio/card-label'
import { profile } from '@/lib/portfolio-data'

export function AboutCard() {
  return (
    <div className="mt-auto flex flex-col gap-2">
      <CardLabel>About</CardLabel>
      <h2 className="font-display text-3xl leading-tight font-semibold text-balance sm:text-4xl">
        {profile.name}
      </h2>
      <p className="text-base text-foreground/80">
        {profile.role} · {profile.location}
      </p>
    </div>
  )
}
