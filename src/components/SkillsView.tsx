
import { Suspense, lazy, useMemo } from 'react'
import { Link as RouterLink } from 'react-router-dom'
import { projects } from '../content'
import type { SkillGroup } from '../content/types'

/* ===========================================================================
   SKILLS
   ---------------------------------------------------------------------------
   Two views of the same data: the honest detail, and a radar giving the shape
   at a glance.

   The chart is loaded lazily -- see SkillRadar.tsx -- and is marked
   aria-hidden, because the same numbers appear as text beside it. A chart that
   is the ONLY source of its information is invisible to a screen reader, and
   that is the commonest accessibility mistake in a data portfolio.

   Levels are shown as both bars and a written word, so the information never
   depends on colour or on length alone.
   =========================================================================== */

const SkillRadar = lazy(() => import('./SkillRadar'))

const LEVEL_WORDS: Record<number, string> = {
  1: 'Familiar',
  2: 'Used with guidance',
  3: 'Productive alone',
  4: 'Confident',
  5: 'Can teach it',
}

export function SkillsView({ groups }: { groups: SkillGroup[] }) {
  const radarData = useMemo(
    () =>
      groups.map((g) => ({
        group: g.label,
        level: Number(
          (g.skills.reduce((s, k) => s + k.level, 0) / Math.max(g.skills.length, 1)).toFixed(2),
        ),
      })),
    [groups],
  )

  const titleFor = (slug: string) => projects.find((p) => p.slug === slug)?.title ?? slug

  return (
    <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_24rem] lg:gap-10">
      {/* --- the honest detail --- */}
      <div className="columns-1 gap-8 sm:columns-2">
        {groups.map((group) => (
          <div key={group.label} className="mb-8 break-inside-avoid">
            <h3 className="label mb-4">{group.label}</h3>
            <ul className="space-y-3.5">
              {group.skills.map((skill) => (
                <li key={skill.name}>
                  <div className="flex items-baseline justify-between gap-3">
                    <span className="text-sm font-medium text-ink">{skill.name}</span>
                    <span
                      className="flex shrink-0 items-center gap-[3px]"
                      role="img"
                      aria-label={`${skill.level} out of 5, ${LEVEL_WORDS[skill.level]}`}
                      title={LEVEL_WORDS[skill.level]}
                    >
                      {[1, 2, 3, 4, 5].map((n) => (
                        <span
                          key={n}
                          aria-hidden="true"
                          className={`h-1 w-3.5 ${n <= skill.level ? 'bg-brand' : 'bg-surface-2'}`}
                        />
                      ))}
                    </span>
                  </div>
                  {skill.evidence ? (
                    <RouterLink
                      to={`/projects/${skill.evidence}`}
                      className="mt-1 inline-block font-mono text-[0.6875rem] text-ink-faint transition-colors hover:text-brand"
                    >
                      evidence: {titleFor(skill.evidence)}
                    </RouterLink>
                  ) : (
                    <span className="mt-1 inline-block font-mono text-[0.6875rem] text-ink-faint">
                      no project evidence
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* --- the shape --- */}
      <div className="min-w-0 rounded-[var(--radius)] border border-border bg-surface p-5">
        <p className="label">Average by area</p>
        <div className="mt-3 h-56" aria-hidden="true">
          <Suspense
            fallback={
              <div className="flex h-full items-center justify-center font-mono text-xs text-ink-faint">
                loading chart...
              </div>
            }
          >
            <SkillRadar data={radarData} />
          </Suspense>
        </div>
        <ul className="mt-2 space-y-3 border-t border-border pt-4">
          {radarData.map((d) => (
            <li key={d.group} className="flex items-start gap-3 text-sm text-ink-muted">
              <span className="min-w-0 flex-1 whitespace-normal break-words leading-relaxed">
                {d.group}
              </span>
              <span className="shrink-0 font-mono text-ink">{d.level.toFixed(1)}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}