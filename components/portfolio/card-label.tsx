import type { ReactNode } from 'react'

export function CardLabel({ children }: { children: ReactNode }) {
  return (
    <p className="text-sm font-medium tracking-wide text-muted-foreground uppercase">{children}</p>
  )
}
