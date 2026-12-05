import { Mail, MapPin, Phone } from 'lucide-react'
import { CardLabel } from '@/components/portfolio/card-label'
import { profile } from '@/lib/portfolio-data'

const linkClass =
  'inline-flex items-center gap-2.5 rounded-md transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring'

export function ContactCard() {
  return (
    <div className="flex flex-1 flex-col justify-between gap-4">
      <CardLabel>Contact</CardLabel>
      <ul className="flex flex-col gap-2.5">
        <li>
          <a href={`mailto:${profile.email}`} className={`${linkClass} text-base`}>
            <Mail aria-hidden="true" className="size-4 shrink-0 text-primary" />
            {profile.email}
          </a>
        </li>
        <li>
          <a href={`tel:${profile.phone.replace(/\s/g, '')}`} className={`${linkClass} text-base`}>
            <Phone aria-hidden="true" className="size-4 shrink-0 text-primary" />
            {profile.phone}
          </a>
        </li>
        <li className="flex items-start gap-2.5 text-sm leading-snug text-muted-foreground">
          <MapPin aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-primary" />
          {profile.address}
        </li>
      </ul>
      <ul className="flex flex-wrap gap-x-4 gap-y-2 text-sm">
        {profile.socials.map(social => (
          <li key={social.label}>
            <a
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground underline-offset-4 transition-colors hover:text-primary hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              {social.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}
