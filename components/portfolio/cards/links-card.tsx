import { ExternalLink } from 'lucide-react'
import Image from 'next/image'
import { CardLabel } from '@/components/portfolio/card-label'
import { links, type PortfolioLink } from '@/lib/portfolio-data'

function LinkIcon({ link }: { link: PortfolioLink }) {
  if (link.logo) {
    return <Image src={link.logo} alt="" width={16} height={16} className="size-4" />
  }
  const Icon = link.icon
  return Icon ? <Icon aria-hidden="true" className="size-4" /> : null
}

export function LinksCard() {
  return (
    <div className="flex flex-1 flex-col gap-4">
      <CardLabel>Links</CardLabel>
      <ul className="flex flex-col gap-2">
        {links.map(link => (
          <li key={link.label}>
            <a
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex min-w-0 items-center gap-3 rounded-xl border bg-card px-3 py-2.5 transition-colors hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-muted text-foreground">
                <LinkIcon link={link} />
              </span>
              <span className="flex-1 truncate text-sm font-medium">{link.label}</span>
              <ExternalLink
                aria-hidden="true"
                className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}
