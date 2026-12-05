import { ArrowUpRight, FileText } from 'lucide-react'
import { CardLabel } from '@/components/portfolio/card-label'
import { profile } from '@/lib/portfolio-data'

export function ResumeCard() {
  return (
    <div className="flex flex-1 flex-col justify-between gap-4">
      <CardLabel>Resume</CardLabel>
      <div className="flex flex-col gap-4">
        <p className="font-display text-2xl leading-tight font-semibold text-balance">
          Download my CV
        </p>
        <a
          href={profile.cvUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex w-fit items-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-transform hover:scale-[1.03] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
        >
          <FileText aria-hidden="true" className="size-4" />
          babiga_cv_2026.pdf
          <ArrowUpRight aria-hidden="true" className="size-4" />
        </a>
      </div>
    </div>
  )
}
