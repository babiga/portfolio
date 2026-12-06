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
    <div className="flex flex-1 flex-col gap-3">
      <CardLabel>Links</CardLabel>
      <ul className="grid flex-1 grid-cols-1 content-center gap-2 min-[400px]:grid-cols-2">
        {links.map(link => (
          <li key={link.label} className="min-w-0 min-[400px]:first:col-span-2">
            <a
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex h-full min-w-0 items-center gap-1.5 rounded-xl border bg-card px-2 py-2 transition-colors hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              <span className="flex size-6 shrink-0 items-center justify-center rounded-md bg-muted text-foreground">
                <LinkIcon link={link} />
              </span>
              <span className="min-w-0 flex-1 truncate text-sm font-medium">{link.label}</span>
              <ExternalLink
                aria-hidden="true"
                className="size-3.5 shrink-0 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}
