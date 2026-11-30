import { ArrowLeft } from 'lucide-react'
import { useEffect } from 'react'
import { Link as RouterLink, useParams } from 'react-router-dom'
import { Architecture } from '../components/Architecture'
import { CodeBlock } from '../components/CodeBlock'
import { Equation } from '../components/Equation'
import { LinkPill } from '../components/LinkPill'
import { Callout, FigureBlock, MetricTable, Tag } from '../components/ui'
import { projects, site } from '../content'

/* ===========================================================================
   PROJECT CASE STUDY
   ---------------------------------------------------------------------------
   One project in full, at /projects/<slug>, laid out like a short paper.

   The order is fixed on purpose, because it is the order a reader needs:

     1  what it is          title, tagline, stack, links
     2  the figure          graphical abstract
     3  the numbers         results table with baselines and variation
     4  the problem         why this was worth doing
     5  what I did          approach, and the key equation if there is one
     6  the system          architecture, code excerpt
     7  what happened       result
     8  my share            team size, CRediT roles, role detail
     9  limits              what did not work, what was not tested
    10  provenance          AI use, licences

   Problem before approach matters: a reader who does not yet know why they
   should care will not read your method.

   Limits sit high enough to be read, not buried at the bottom. That is the
   section an interviewer goes to first, because it is the one that cannot be
   bluffed.
   =========================================================================== */

export function ProjectDetail() {
  const { slug } = useParams<{ slug: string }>()
  const project = projects.find((p) => p.slug === slug)
  const index = project ? projects.indexOf(project) + 1 : 0

  /* Set the tab title to this project, and restore it on the way out --
     without the cleanup the title stays wrong after navigating away. */
  useEffect(() => {
    if (!project) return
    document.title = `${project.title} - ${site.title}`
    window.scrollTo(0, 0)
    return () => {
      document.title = site.title
    }
  }, [project])

  if (!project) {
    return (
      <div className="mx-auto max-w-5xl px-5 py-20 sm:px-8">
        <p className="label">404</p>
        <h1 className="mt-3 font-display text-3xl font-semibold">Project not found</h1>
        <p className="mt-4 text-ink-muted">
          There is no project at <code className="font-mono text-brand">{slug}</code>.
        </p>
        <RouterLink
          to="/projects"
          className="mt-7 inline-flex items-center gap-2 text-sm font-medium text-brand hover:underline"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          All projects
        </RouterLink>
      </div>
    )
  }

  /* Built from what this project actually has, so the contents list never
     offers a link to an empty section. */
  const toc = [
    { id: 'results', label: 'Results' },
    { id: 'problem', label: 'The problem' },
    { id: 'approach', label: 'What I did' },
    project.architecture ? { id: 'system', label: 'System' } : null,
    { id: 'outcome', label: 'Outcome' },
    { id: 'contribution', label: 'My share' },
    { id: 'limits', label: 'Limits' },
    project.aiUse || project.credits ? { id: 'provenance', label: 'Provenance' } : null,
  ].filter(Boolean) as { id: string; label: string }[]

  return (
    <article className="mx-auto max-w-5xl px-5 py-12 sm:px-8 sm:py-16">
      {/* ---------- 1. what it is ---------- */}
      <header>
        <RouterLink
          to="/projects"
          className="inline-flex items-center gap-2 text-sm text-ink-muted transition-colors hover:text-brand"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          All projects
        </RouterLink>

        <div className="mt-7 flex flex-wrap items-center gap-x-3 gap-y-1">
          <span className="label text-brand">{String(index).padStart(2, '0')}</span>
          <span className="label">{project.context}</span>
          <span className="label">{project.period}</span>
          <span className="label">{project.teamSize}</span>
        </div>

        <h1 className="mt-3 max-w-4xl font-display text-3xl leading-[1.1] font-semibold tracking-tight text-balance sm:text-[2.6rem]">
          {project.title}
        </h1>

        <p className="mt-5 max-w-prose text-[1.0625rem] leading-relaxed text-ink-muted">{project.tagline}</p>

        {project.stack.length > 0 && (
          <div className="mt-6">
            <p className="label mb-2">Tools and technologies</p>
            <div className="flex flex-wrap gap-1.5">
              {project.stack.map((s) => (
                <Tag key={s}>{s}</Tag>
              ))}
            </div>
          </div>
        )}

        {project.researchMethods && project.researchMethods.length > 0 && (
          <div className="mt-5">
            <p className="label mb-2">Research concepts and proposed methods</p>
            <div className="flex flex-wrap gap-1.5">
              {project.researchMethods.map((method) => (
                <Tag key={method} tone="outline">
                  {method}
                </Tag>
              ))}
            </div>
          </div>
        )}

        {project.links.length > 0 && (
          <div className="mt-7 flex flex-wrap gap-3">
            {project.links.map((l, i) => (
              <LinkPill key={l.href} link={l} variant={i === 0 ? 'solid' : 'outline'} />
            ))}
          </div>
        )}
      </header>

      {/* ---------- 2. the figure ---------- */}
      {project.graphicalAbstract && (
        <div className="mt-10">
          <FigureBlock figure={project.graphicalAbstract} priority />
        </div>
      )}

      <div className="mt-12 grid gap-12 lg:grid-cols-[minmax(0,1fr)_12rem] lg:gap-14">
        <div className="min-w-0">
          {/* ---------- 3. the numbers ---------- */}
          <Block id="results" index="01" title="Results">
            <MetricTable metrics={project.metrics} />
            <p className="mt-3 text-xs leading-relaxed text-ink-faint">
              These highlights summarise the scope and outcomes of the project. Where quantitative
              comparisons are available, their baselines and evaluation context are included.
            </p>
          </Block>

          {/* ---------- 4. the problem ---------- */}
          <Block id="problem" index="02" title="The problem">
            <p className="max-w-prose text-[1.0625rem] leading-[1.75] text-ink-muted">{project.problem}</p>
          </Block>

          {/* ---------- 5. what I did ---------- */}
          <Block id="approach" index="03" title="What I did">
            <ol className="max-w-prose space-y-3.5">
              {project.approach.map((step, i) => (
                <li key={i} className="flex gap-3.5 text-[1.0625rem] leading-[1.7] text-ink-muted">
                  <span className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-[var(--radius)] bg-brand-soft font-mono text-[0.6875rem] font-medium text-brand">
                    {i + 1}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>

            {project.keyEquation && (
              <div className="mt-7">
                <p className="label mb-2.5">Key equation</p>
                <Equation latex={project.keyEquation} note={project.equationNote} />
              </div>
            )}

            {project.codeSample && (
              <div className="mt-7">
                <p className="label mb-2.5">From the implementation</p>
                <CodeBlock
                  code={project.codeSample.code}
                  language={project.codeSample.language}
                  caption={project.codeSample.caption}
                />
              </div>
            )}
          </Block>

          {/* ---------- 6. the system ---------- */}
          {project.architecture && (
            <Block id="system" index="04" title="System">
              <Architecture
                definition={project.architecture}
                alt={`Architecture of ${project.title}: ${project.tagline}`}
                caption="How the parts fit together. Written as text in the content file, so it can be edited without redrawing an image."
              />
            </Block>
          )}

          {/* ---------- 7. what happened ---------- */}
          <Block id="outcome" index={project.architecture ? '05' : '04'} title="What came out of it">
            <p className="max-w-prose text-[1.0625rem] leading-[1.75] text-ink-muted">{project.result}</p>

            {project.challenges && (
              <div className="mt-6">
                <Callout label="The hardest part">{project.challenges}</Callout>
              </div>
            )}
          </Block>

          {/* ---------- 8. my share ---------- */}
          <Block id="contribution" index={project.architecture ? '06' : '05'} title="My share of the work">
            <div className="rounded-[var(--radius)] border border-border bg-surface p-5">
              <div className="flex flex-wrap items-baseline gap-x-3">
                <span className="label">Team</span>
                <span className="font-mono text-sm text-ink">{project.teamSize}</span>
              </div>

              <div className="mt-4">
                <p className="label">Contributor roles</p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {project.contributions.map((r) => (
                    <Tag key={r} tone="outline">
                      {r}
                    </Tag>
                  ))}
                </div>
                <p className="mt-2.5 text-xs leading-relaxed text-ink-faint">
                  Standard CRediT contributor roles, the vocabulary used in academic publishing. Named
                  roles are harder to overstate than a free-text description.
                </p>
              </div>

              <p className="mt-5 max-w-prose rule-top pt-5 text-[0.9375rem] leading-relaxed text-ink-muted">
                {project.roleDetail}
              </p>
            </div>
          </Block>

          {/* ---------- 9. limits ---------- */}
          <Block id="limits" index={project.architecture ? '07' : '06'} title="Limits and what I did not do">
            <Callout label="Read this part" tone="brand">
              <p className="max-w-prose whitespace-pre-line">{project.limits}</p>
            </Callout>
            <p className="mt-3 max-w-prose text-xs leading-relaxed text-ink-faint">
              Stated because an untested condition is a real property of the work. A project with no
              limits section is either finished or unexamined, and it is almost never finished.
            </p>
          </Block>

          {/* ---------- 10. provenance ---------- */}
          {(project.aiUse || project.credits) && (
            <Block
              id="provenance"
              index={project.architecture ? '08' : '07'}
              title="Provenance"
            >
              <div className="space-y-5">
                {project.aiUse && <Callout label="AI tools used">{project.aiUse}</Callout>}
                {project.credits && <Callout label="Credits and licences">{project.credits}</Callout>}
              </div>
            </Block>
          )}

          {/* ---------- extra figures ---------- */}
          {project.figures && project.figures.length > 0 && (
            <Block id="figures" index="09" title="Figures">
              <div className="grid gap-5 md:grid-cols-2">
                {project.figures.map((f) => (
                  <FigureBlock key={f.src} figure={f} />
                ))}
              </div>
            </Block>
          )}
        </div>

        {/* ---------- contents rail ----------
            Sticky on desktop, like the contents list on a paper. Hidden on
            small screens, where it would cost more space than it saves. */}
        <aside className="hidden lg:block">
          <nav aria-label="On this page" className="sticky top-10">
            <p className="label mb-3">On this page</p>
            <ul className="space-y-2 border-l border-border">
              {toc.map((t) => (
                <li key={t.id}>
                  <a
                    href={`#${t.id}`}
                    className="-ml-px block border-l border-transparent pl-3 text-sm text-ink-muted transition-colors hover:border-brand hover:text-brand"
                  >
                    {t.label}
                  </a>
                </li>
              ))}
            </ul>

            <dl className="mt-8 space-y-3 border-t border-border pt-5">
              <div>
                <dt className="label">Topics</dt>
                <dd className="mt-1 text-xs leading-relaxed text-ink-muted">{project.topics.join(', ')}</dd>
              </div>
            </dl>
          </nav>
        </aside>
      </div>
    </article>
  )
}

/* --- local helper -------------------------------------------------------- */

function Block({
  id,
  index,
  title,
  children,
}: {
  id: string
  index: string
  title: string
  children: React.ReactNode
}) {
  return (
    <section id={id} aria-labelledby={`${id}-h`} className="mt-12 scroll-mt-8 first:mt-0">
      <div className="mb-5 flex items-baseline gap-3 border-b border-border pb-3">
        <span className="label shrink-0">{index}</span>
        <h2 id={`${id}-h`} className="font-display text-xl font-semibold tracking-tight">
          {title}
        </h2>
      </div>
      {children}
    </section>
  )
}
