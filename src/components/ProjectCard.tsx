import { ArrowUpRight } from 'lucide-react'
import { Link as RouterLink } from 'react-router-dom'
import type { Project } from '../content/types'
import { Tag } from './ui'

/* ===========================================================================
   PROJECT CARD
   ---------------------------------------------------------------------------
   The whole card is one link. A reader deciding whether to click should not
   have to aim at a small "read more" target.

   The card shows the graphical abstract, the title, the one-sentence tagline,
   the headline metric WITH its baseline, and the stack. The baseline is on the
   card on purpose: a number with nothing to compare it against persuades
   nobody, and putting it here makes that visible at a glance.
   =========================================================================== */

export function ProjectCard({
  project,
  index,
  priority = false,
  headingLevel = 3,
}: {
  project: Project
  /** Position in the list, shown as a mono ordinal. */
  index: number
  /** `true` for cards above the fold: loads the image eagerly. */
  priority?: boolean
  /**
   * Which heading tag the title uses.
   *
   * Heading levels must not skip: an h1 followed by an h3 breaks the document
   * outline for screen readers and for search engines. On the Projects page the
   * cards sit directly under the h1, so they are h2. On Home they sit under the
   * "Selected work" h2, so they are h3. The test suite enforces this.
   */
  headingLevel?: 2 | 3
}) {
  const headline = project.metrics[0]
  const Heading = headingLevel === 2 ? 'h2' : 'h3'
  /* Prefer a card-specific image when the project provides one: a dense
     pipeline diagram is illegible at card width. See Figure.cardFigure. */
  const figure = project.cardFigure ?? project.graphicalAbstract

  return (
    <RouterLink
      to={`/projects/${project.slug}`}
      /* `lift` is a transition on transform only, so the hover is composited
         on the GPU and never triggers layout. motion-reduce:transform-none
         keeps it still for anyone who asked for reduced motion. */
      className="group lift flex h-full flex-col overflow-hidden rounded-[var(--radius)] border border-border bg-surface hover:border-brand/60 hover:lift-hover motion-reduce:transform-none"
    >
      {figure && (
        /* bg-surface-2 rather than white: the declared dimensions make the
           image fill this box exactly, so the colour is normally invisible --
           but if a figure is ever slightly off, a neutral surface is far less
           jarring on a dark page than a white bar. */
        <div className="overflow-hidden border-b border-border bg-surface-2">
          <img
            src={figure.src}
            alt={figure.alt}
            loading={priority ? 'eager' : 'lazy'}
            decoding="async"
            width={figure.width ?? 1340}
            height={figure.height ?? 536}
            className="w-full object-contain"
          />
        </div>
      )}

      <div className="flex flex-1 flex-col gap-3.5 p-5">
        <div className="flex items-center gap-2.5">
          <span className="label">{String(index).padStart(2, '0')}</span>
          <span className="label">{project.context}</span>
          <span className="label ml-auto">{project.period}</span>
        </div>

        <Heading className="font-display text-lg leading-snug font-semibold text-ink transition-colors group-hover:text-brand">
          {project.title}
        </Heading>

        <p className="text-sm leading-relaxed text-ink-muted">{project.tagline}</p>

        {headline && (
          <dl className="mt-auto rule-top pt-4">
            <dt className="label">{headline.label}</dt>
            <dd className="mt-1 font-mono text-xl font-medium text-brand">{headline.value}</dd>
            {headline.baseline && (
              <dd className="mt-1 text-xs leading-snug text-ink-faint">vs {headline.baseline}</dd>
            )}
          </dl>
        )}

        <div className="flex flex-wrap gap-1.5">
          {project.stack.slice(0, 4).map((s) => (
            <Tag key={s} tone="outline">
              {s}
            </Tag>
          ))}
          {project.stack.length > 4 && <Tag tone="outline">+{project.stack.length - 4}</Tag>}
        </div>

        <span className="inline-flex items-center gap-1 text-sm font-medium text-brand">
          Read the case study
          <ArrowUpRight
            className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            aria-hidden="true"
          />
        </span>
      </div>
    </RouterLink>
  )
}
