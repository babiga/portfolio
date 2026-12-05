import { CardLabel } from '@/components/portfolio/card-label'
import { skills } from '@/lib/portfolio-data'

const METER_SEGMENTS = 10
const SKILL_STAGGER_MS = 120
const SEGMENT_STAGGER_MS = 45

export function SkillsCard() {
  return (
    <div className="flex flex-1 flex-col justify-between gap-4">
      <CardLabel>Skills</CardLabel>
      <ul className="flex flex-1 flex-col justify-center gap-5">
        {skills.map((skill, skillIndex) => {
          const Icon = skill.icon
          const filledSegments = Math.round((skill.level / 100) * METER_SEGMENTS)

          return (
            <li key={skill.name} className="flex flex-col gap-2">
              <div className="flex items-center gap-3">
                <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-muted">
                  <Icon aria-hidden="true" className="size-4" />
                </span>
                <span className="min-w-0 flex-1 text-sm leading-snug">{skill.name}</span>
                <span className="shrink-0 text-sm text-muted-foreground tabular-nums">
                  {skill.level}%
                </span>
              </div>
              <div
                role="meter"
                aria-label={skill.name}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={skill.level}
                className="flex gap-1"
              >
                {Array.from({ length: METER_SEGMENTS }, (_, segmentIndex) => (
                  <span
                    key={segmentIndex}
                    aria-hidden="true"
                    className={`h-2 flex-1 rounded-sm motion-safe:animate-fade-up ${
                      segmentIndex < filledSegments ? 'bg-primary' : 'bg-foreground/10'
                    }`}
                    style={{
                      animationDelay: `${skillIndex * SKILL_STAGGER_MS + segmentIndex * SEGMENT_STAGGER_MS}ms`,
                    }}
                  />
                ))}
              </div>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
