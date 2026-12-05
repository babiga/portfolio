import { CardLabel } from '@/components/portfolio/card-label'
import { interests } from '@/lib/portfolio-data'

export function InterestsCard() {
  return (
    <div className="flex flex-1 flex-col justify-between gap-4">
      <CardLabel>Interests</CardLabel>
      <ul className="grid grid-cols-2 gap-2">
        {interests.map(({ label, icon: Icon }) => (
          <li
            key={label}
            className="flex items-center gap-2.5 rounded-xl border border-border bg-background/40 px-3 py-2.5 text-sm leading-snug"
          >
            <Icon aria-hidden="true" className="size-4 shrink-0 text-muted-foreground" />
            {label}
          </li>
        ))}
      </ul>
    </div>
  )
}
