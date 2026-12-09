import { CardLabel } from '@/components/portfolio/card-label'

export function InterestsCard() {
  return (
    <div className="flex flex-1 flex-col gap-4">
      <CardLabel>About</CardLabel>
      <p className="text-base leading-relaxed text-foreground/85">
        Product-minded Full-Stack Engineer building refined web and mobile experiences from zero to production 🚀
        Blending strong aesthetic sensibility with end-to-end architecture across consumer startups and institutional platforms.
      </p>
    </div>
  )
}
