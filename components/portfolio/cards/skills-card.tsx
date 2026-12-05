import { CardLabel } from '@/components/portfolio/card-label'
import { skills } from '@/lib/portfolio-data'

export function SkillsCard() {
  return (
    <div className="flex flex-1 flex-col justify-between gap-4">
      <CardLabel>Skills</CardLabel>
      <ul className="flex flex-1 flex-col justify-center gap-5">
        {skills.map((skill, index) => (
          <li key={skill.name} className="flex flex-col gap-2">
            <div className="flex items-baseline justify-between gap-3 text-sm">
              <span className="leading-snug">{skill.name}</span>
              <span className="shrink-0 text-muted-foreground tabular-nums">{skill.level}%</span>
            </div>
            <div className="h-1.5 overflow-hidden rounded-full bg-foreground/10">
              <div
                className="h-full origin-left rounded-full bg-primary motion-safe:animate-grow-x"
                style={{ width: `${skill.level}%`, animationDelay: `${index * 120}ms` }}
              />
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
