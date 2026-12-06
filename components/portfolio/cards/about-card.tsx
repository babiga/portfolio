import { profile } from '@/lib/portfolio-data'

export function AboutCard() {
  return (
    <div className="mt-auto flex flex-col gap-2 text-background">
      <p className="text-sm font-medium tracking-wide text-background/80 uppercase">About</p>
      <h1 className="font-display text-3xl leading-tight font-semibold text-balance sm:text-4xl">
        {profile.name}
      </h1>
      <p className="text-base text-background/85">
        {profile.role} · {profile.location}
      </p>
    </div>
  )
}
