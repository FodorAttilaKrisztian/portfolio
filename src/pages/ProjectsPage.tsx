import { useMemo, useState } from 'react'
import { ProjectCard } from '../components/ProjectCard'
import { Page, Reveal } from '../components/ui'
import { projects } from '../content'

/* ===========================================================================
   PROJECTS
   ---------------------------------------------------------------------------
   The filter is built from the `topics` you used in src/content/projects.ts,
   so reuse the same words across projects or you get one filter per project.
   It hides itself below three topics -- a filter with two options is clutter.
   =========================================================================== */

export function ProjectsPage() {
  const [topic, setTopic] = useState('All')

  const topics = useMemo(() => {
    const set = new Set<string>()
    for (const p of projects) for (const t of p.topics) set.add(t)
    return ['All', ...[...set].sort()]
  }, [])

  const visible = topic === 'All' ? projects : projects.filter((p) => p.topics.includes(topic))

  return (
    <Page
      eyebrow="Projects"
      title="Selected projects and case studies"
      lead="A selection of academic and independent work, covering software development, data science and applied machine learning. Each case study describes the problem, the approach, my contributions and the outcomes, alongside the limitations of the work."
    >
      {topics.length > 3 && (
        <div className="mb-8 flex flex-wrap gap-2" role="group" aria-label="Filter projects by topic">
          {topics.map((t) => {
            const active = t === topic
            return (
              <button
                key={t}
                type="button"
                onClick={() => setTopic(t)}
                /* aria-pressed tells a screen reader which filter is on;
                   colour alone would not convey it */
                aria-pressed={active}
                className={`rounded-full border px-3.5 py-1.5 font-mono text-xs transition-colors ${
                  active
                    ? 'border-brand bg-brand text-brand-ink'
                    : 'border-border bg-surface text-ink-muted hover:border-brand hover:text-brand'
                }`}
              >
                {t}
              </button>
            )
          })}
        </div>
      )}

      <div className="grid gap-6 md:grid-cols-2">
        {visible.map((p, i) => (
          <Reveal key={p.slug} delay={i * 0.05}>
            <ProjectCard
              project={p}
              index={projects.indexOf(p) + 1}
              priority={i < 2}
              /* directly under the page h1, so these are h2 */
              headingLevel={2}
            />
          </Reveal>
        ))}
      </div>

      {visible.length === 0 && <p className="text-sm text-ink-muted">No projects match that topic.</p>}
    </Page>
  )
}
