import { profile } from '@/lib/portfolio-data'

export function SiteHeader() {
  return (
    <header className="flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
      <div className="flex max-w-2xl flex-col gap-4">
        <p className="text-sm font-medium text-primary">@{profile.handle} · Portfolio</p>
        <h1 className="font-display text-4xl leading-[1.05] font-semibold tracking-tight text-balance sm:text-6xl">
          {profile.name}
        </h1>
        <p className="text-lg leading-relaxed text-pretty text-muted-foreground">
          Full-stack developer in Ulaanbaatar, Mongolia. I build web and mobile products with React,
          Next.js, Express, and Flutter.
        </p>
      </div>
      <nav aria-label="Quick links" className="flex flex-wrap gap-2">
        <a
          href={profile.cvUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
        >
          CV
        </a>
        <a
          href={`mailto:${profile.email}`}
          className="rounded-full border border-border px-5 py-2.5 text-sm font-medium transition-colors hover:border-primary hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
        >
          Email me
        </a>
      </nav>
    </header>
  )
}
