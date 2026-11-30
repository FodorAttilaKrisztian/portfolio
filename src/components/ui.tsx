
import { motion, useReducedMotion } from 'motion/react'
import type { ReactNode } from 'react'
import type { Figure, Metric } from '../content/types'

/* ===========================================================================
   SHARED UI
   ---------------------------------------------------------------------------
   Restyle anything here and it changes everywhere, which is the point of
   keeping it in one file.
   =========================================================================== */

/* --- Page ---------------------------------------------------------------- */

interface PageProps {
  /** Small mono label above the title. Use a short noun: "About", "Projects". */
  eyebrow: string
  title: string
  /** One or two sentences under the title explaining what the page is for. */
  lead?: string
  children: ReactNode
}

/** Standard page frame: eyebrow, large display title, lead, then content. */
export function Page({ eyebrow, title, lead, children }: PageProps) {
  return (
    <div className="mx-auto w-full max-w-7xl px-5 py-12 sm:px-8 sm:py-16">
      <header className="mb-12">
        <p className="label">{eyebrow}</p>
        <h1 className="mt-3 font-display text-3xl font-semibold text-balance sm:text-[2.75rem] sm:leading-[1.08]">
          {title}
        </h1>
        {lead && (
          <p className="mt-5 max-w-3xl text-[1.0625rem] leading-relaxed text-ink-muted">
            {lead}
          </p>
        )}
      </header>
      {children}
    </div>
  )
}

/* --- Section ------------------------------------------------------------- */

/** A block inside a page, with a numbered mono eyebrow. The number signals
 *  that the sections are a sequence, which encourages reading in order. */
export function Section({
  index,
  title,
  subtitle,
  children,
}: {
  index?: string
  title: string
  subtitle?: string
  children: ReactNode
}) {
  const id = title.toLowerCase().replace(/[^a-z0-9]+/g, '-')
  return (
    <section aria-labelledby={id} className="mt-14 first:mt-0">
      <div className="mb-6 flex items-baseline gap-3 border-b border-border pb-3">
        {index && <span className="label shrink-0">{index}</span>}
        <h2 id={id} className="font-display text-xl font-semibold tracking-tight">
          {title}
        </h2>
      </div>
      {subtitle && <p className="mb-6 max-w-3xl text-sm leading-relaxed text-ink-muted">{subtitle}</p>}
      {children}
    </section>
  )
}

/* --- Tag ----------------------------------------------------------------- */

export function Tag({ children, tone = 'soft' }: { children: ReactNode; tone?: 'soft' | 'outline' }) {
  const styles = tone === 'soft' ? 'bg-brand-soft text-brand' : 'border border-border text-ink-muted'
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-1 font-mono text-[0.6875rem] tracking-wide ${styles}`}
    >
      {children}
    </span>
  )
}

/* --- Reveal -------------------------------------------------------------- */

/**
 * Fades content in on scroll. Deliberately subtle.
 *
 * `useReducedMotion` reads the operating system setting and disables the
 * animation for users who asked for that. Honouring it is an accessibility
 * requirement, not a nicety: for some people motion causes nausea.
 */
export function Reveal({ children, delay = 0 }: { children: ReactNode; delay?: number }) {
  const reduce = useReducedMotion()
  if (reduce) return <>{children}</>
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.4, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

/* --- MetricTable --------------------------------------------------------- */

/**
 * Results as a table.
 *
 * Only displays comparison columns when the project has meaningful
 * comparison data. This supports both quantitative experiments and
 * project-scope or outcome indicators without inventing baselines.
 */
export function MetricTable({ metrics }: { metrics: Metric[] }) {
  if (metrics.length === 0) return null

  const anyBaseline = metrics.some((m) => m.baseline)
  const anyVariation = metrics.some((m) => m.variation)
  const anyRuns = metrics.some((m) => m.runs)

  return (
    <div className="overflow-x-auto rounded-[var(--radius)] border border-border">
      <table className="w-full border-collapse text-sm">
        <caption className="sr-only-focusable">
          Project results and outcomes
          {anyBaseline ? ', including comparison baselines' : ''}
          {anyVariation ? ' and variation across runs' : ''}.
        </caption>
        <thead>
          <tr className="bg-surface-2">
            <th scope="col" className="label px-4 py-3 text-left font-normal">
              Metric
            </th>
            <th scope="col" className="label px-4 py-3 text-right font-normal">
              Result
            </th>
            {anyBaseline && (
              <th scope="col" className="label px-4 py-3 text-left font-normal">
                Baseline
              </th>
            )}
            {anyVariation && (
              <th scope="col" className="label px-4 py-3 text-right font-normal">
                Variation
              </th>
            )}
            {anyRuns && (
              <th scope="col" className="label px-4 py-3 text-left font-normal">
                Runs
              </th>
            )}
          </tr>
        </thead>
        <tbody>
          {metrics.map((m, i) => (
            <tr key={m.label} className={i > 0 ? 'border-t border-border' : ''}>
              <th scope="row" className="px-4 py-3 text-left align-top font-medium text-ink">
                {m.label}
                {m.note && (
                  <span className="mt-1 block text-xs leading-snug font-normal text-ink-faint">
                    {m.note}
                  </span>
                )}
              </th>
              <td className="px-4 py-3 text-right align-top font-mono text-base font-medium whitespace-nowrap text-brand">
                {m.value}
              </td>
              {anyBaseline && (
                <td className="px-4 py-3 align-top text-xs leading-snug text-ink-muted">
                  {m.baseline ?? <span className="text-ink-faint">&mdash;</span>}
                </td>
              )}
              {anyVariation && (
                <td className="px-4 py-3 text-right align-top font-mono text-xs whitespace-nowrap text-ink-muted">
                  {m.variation ?? <span className="text-ink-faint">&mdash;</span>}
                </td>
              )}
              {anyRuns && (
                <td className="px-4 py-3 align-top font-mono text-xs leading-snug text-ink-muted">
                  {m.runs ?? <span className="text-ink-faint">&mdash;</span>}
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

/* --- FigureBlock --------------------------------------------------------- */

/** A figure with its caption, using real figure/figcaption elements so the
 *  caption is programmatically tied to the image. */
export function FigureBlock({ figure, priority = false }: { figure: Figure; priority?: boolean }) {
  return (
    <figure className="overflow-hidden rounded-[var(--radius)] border border-border bg-surface">
      <img
        src={figure.src}
        alt={figure.alt}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        width={figure.width ?? 1340}
        height={figure.height ?? 536}
        className="w-full bg-white object-contain"
      />
      {figure.caption && (
        <figcaption className="border-t border-border px-4 py-3 text-sm leading-relaxed text-ink-muted">
          {figure.caption}
        </figcaption>
      )}
    </figure>
  )
}

/* --- Prose --------------------------------------------------------------- */

/** Paragraphs at a comfortable reading measure. `max-w-prose` holds lines near
 *  65 characters; over-long lines are the commonest reason a portfolio goes
 *  unread. */
export function Prose({ paragraphs, className = '' }: { paragraphs: string[]; className?: string }) {
  return (
    <div className={`max-w-prose space-y-5 ${className}`}>
      {paragraphs.map((p, i) => (
        <p key={i} className="text-[1.0625rem] leading-[1.75] text-ink-muted">
          {p}
        </p>
      ))}
    </div>
  )
}

/* --- Callout ------------------------------------------------------------- */

/**
 * A boxed note. Used for the limits and AI-disclosure sections, which the
 * guideline requires and which most portfolios bury. Giving them a box says
 * they are deliberate rather than an afterthought.
 */
export function Callout({
  label,
  tone = 'neutral',
  children,
}: {
  label: string
  tone?: 'neutral' | 'brand'
  children: ReactNode
}) {
  return (
    <aside
      className={`rounded-[var(--radius)] border p-5 ${
        tone === 'brand' ? 'border-brand/35 bg-brand-soft/40' : 'border-border bg-surface'
      }`}
    >
      <p className={`label ${tone === 'brand' ? 'text-brand' : ''}`}>{label}</p>
      <div className="mt-2.5 text-[0.9375rem] leading-relaxed text-ink-muted">{children}</div>
    </aside>
  )
}