import { profile } from '@/lib/portfolio-data'

export function SiteFooter() {
  return (
    <footer className="flex flex-col gap-2 border-t border-border pt-6 text-sm text-muted-foreground sm:flex-row sm:justify-between">
      <p>
        © {new Date().getFullYear()} {profile.name}
      </p>
      <p>Built with Next.js and shadcn/ui</p>
    </footer>
  )
}
