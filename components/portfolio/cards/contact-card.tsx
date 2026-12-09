import { Mail, MapPin, Phone } from 'lucide-react'
import { CardLabel } from '@/components/portfolio/card-label'
import { profile } from '@/lib/portfolio-data'

const linkClass =
  'inline-flex items-center gap-2.5 rounded-md transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring'

export function ContactCard() {
  return (
    <div
      className="absolute inset-0 flex flex-col justify-between gap-4 bg-cover bg-center p-[var(--mb-pad)]"
      style={{ backgroundImage: "url('/gradient-moonstone.jpeg')" }}
    >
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
    </div>
  )
}
