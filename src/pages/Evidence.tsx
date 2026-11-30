import { LinkPill } from '../components/LinkPill'
import { Callout, Page } from '../components/ui'
import { evidence } from '../content'
import type { EvidenceItem } from '../content/types'

/* ===========================================================================
   EVIDENCE
   ---------------------------------------------------------------------------
   The guideline's fifth page: the supporting record that is not a full case
   study.

   WHY IT IS GROUPED RATHER THAN ONE LIST
   A single stream mixing a journal paper, a conference talk, a teaching role
   and a robotics award asks the reader to work out what kind of thing each one
   is before they can judge it. Separate lists remove that work: someone
   looking for your publication record sees a publication record, and someone
   checking whether you can present sees a speaking record.

   Each group also gets the layout that suits it. Publications are a numbered
   formal citation list, because that is the convention and it is what an
   academic reader expects. Talks are rows with the event and the place, since
   that is what makes a speaking record scannable. Awards are compact, because
   each is one line of fact.

   Groups render in the order below, and any group with nothing in it
   disappears. Certificates come last on purpose: they are a supporting signal,
   not proof.
   =========================================================================== */

interface Group {
  id: string
  heading: string
  blurb?: string
  types: EvidenceItem['type'][]
  /** `citation` = numbered formal list. `rows` = card rows. `compact` = tight list. */
  layout: 'citation' | 'rows' | 'compact'
}

const GROUPS: Group[] = [
  {
    id: 'publications',
    heading: 'Publications',
    blurb:
      'Peer-reviewed journal and conference papers, in reverse chronological order. Status is stated exactly as it stands. Each of these is also written up as a case study on the Projects page, with its baselines and its limits.',
    types: ['Publication', 'Preprint'],
    layout: 'citation',
  },
  {
    id: 'theses',
    heading: 'Thesis',
    types: ['Thesis'],
    layout: 'rows',
  },
  {
    id: 'talks',
    heading: 'Talks and conference presentations',
    blurb:
      'Where this work has been presented and discussed. The write-ups linked from each entry are my own posts about the event.',
    types: ['Talk', 'Poster'],
    layout: 'rows',
  },
  {
    id: 'teaching',
    heading: 'Teaching and mentoring',
    types: ['Teaching'],
    layout: 'rows',
  },
  {
    id: 'visits',
    heading: 'Research visits and collaborations',
    types: ['Academic visit'],
    layout: 'rows',
  },
  {
    id: 'open-source',
    heading: 'Open source',
    types: ['Open source'],
    layout: 'rows',
  },
  {
    id: 'awards',
    heading: 'Awards and competitions',
    types: ['Award', 'Competition'],
    layout: 'compact',
  },
  {
    id: 'education',
    heading: 'Education',
    types: ['Education'],
    layout: 'rows',
  },
  {
    id: 'certificates',
    heading: 'Certificates',
    blurb:
      'Listed last and kept short. A certificate is a supporting signal, not evidence of ability -- the projects above are the evidence.',
    types: ['Certificate'],
    layout: 'compact',
  },
]

export function Evidence() {
  const groups = GROUPS.map((g) => ({
    ...g,
    items: evidence.filter((e) => g.types.includes(e.type)),
  })).filter((g) => g.items.length > 0)

  return (
    <Page
      eyebrow="Evidence"
      title="Education and qualifications"
      lead="Academic qualifications and language credentials supporting my background in computer science and artificial intelligence."
    >
      {/* Jump links: this page is long, and a reader usually arrives wanting
          exactly one of these lists. */}
      {groups.length > 2 && (
        <nav aria-label="Sections on this page" className="mb-12 flex flex-wrap gap-2">
          {groups.map((g) => (
            <a
              key={g.id}
              href={`#${g.id}`}
              className="rounded-full border border-border bg-surface px-3.5 py-1.5 font-mono text-xs text-ink-muted transition-colors hover:border-brand hover:text-brand"
            >
              {g.heading}
              <span className="ml-1.5 text-ink-faint">{g.items.length}</span>
            </a>
          ))}
        </nav>
      )}

      <div className="space-y-16">
        {groups.map((g, gi) => (
          <section key={g.id} id={g.id} aria-labelledby={`${g.id}-h`} className="scroll-mt-8">
            <div className="mb-5 flex items-baseline gap-3 border-b border-border pb-3">
              <span className="label shrink-0">{String(gi + 1).padStart(2, '0')}</span>
              <h2 id={`${g.id}-h`} className="font-display text-xl font-semibold tracking-tight">
                {g.heading}
              </h2>
              <span className="label ml-auto shrink-0">{g.items.length}</span>
            </div>

            {g.blurb && <p className="mb-6 max-w-prose text-sm leading-relaxed text-ink-muted">{g.blurb}</p>}

            {g.layout === 'citation' && <CitationList items={g.items} />}
            {g.layout === 'rows' && <RowList items={g.items} />}
            {g.layout === 'compact' && <CompactList items={g.items} />}
          </section>
        ))}
      </div>

      {groups.length === 0 && (
        <Callout label="Nothing here yet">
          Turn this page off in src/content/profile.ts rather than leaving it empty.
        </Callout>
      )}
    </Page>
  )
}

/* --- Publications: a numbered formal citation list ------------------------ */

function CitationList({ items }: { items: EvidenceItem[] }) {
  return (
    <ol className="space-y-6">
      {items.map((item, i) => (
        <li key={`${item.title}-${item.year}-${i}`} className="flex gap-4">
          <span className="label mt-1 shrink-0 tabular-nums">[{items.length - i}]</span>
          <div className="min-w-0">
            <h3 className="font-display text-base leading-snug font-semibold text-ink">{item.title}</h3>
            {item.authors && <p className="mt-1.5 text-sm text-ink-muted">{item.authors}</p>}
            {item.venue && (
              <p className="mt-1 font-mono text-xs leading-relaxed text-ink-faint">{item.venue}</p>
            )}
            {item.note && (
              <p className="mt-2.5 max-w-prose text-sm leading-relaxed text-ink-muted">{item.note}</p>
            )}
            {item.links && item.links.length > 0 && (
              <div className="mt-3 flex flex-wrap gap-4">
                {item.links.map((l) => (
                  <LinkPill key={l.href} link={l} variant="bare" />
                ))}
              </div>
            )}
          </div>
        </li>
      ))}
    </ol>
  )
}

/* --- Talks, teaching, visits: rows with event and place ------------------- */

function RowList({ items }: { items: EvidenceItem[] }) {
  return (
    <ul className="space-y-px overflow-hidden rounded-[var(--radius)] border border-border bg-border">
      {items.map((item, i) => (
        <li key={`${item.title}-${item.year}-${i}`} className="bg-surface p-5">
          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <span className="label text-brand">{item.type}</span>
            <span className="label">{item.year}</span>
            {item.location && <span className="label ml-auto">{item.location}</span>}
          </div>

          <h3 className="mt-2 font-display text-base leading-snug font-semibold text-ink">{item.title}</h3>

          {item.authors && <p className="mt-1.5 text-sm text-ink-muted">{item.authors}</p>}
          {item.venue && <p className="mt-1 font-mono text-xs leading-relaxed text-ink-faint">{item.venue}</p>}
          {item.note && (
            <p className="mt-2.5 max-w-prose text-sm leading-relaxed text-ink-muted">{item.note}</p>
          )}

          {item.links && item.links.length > 0 && (
            <div className="mt-3.5 flex flex-wrap gap-4">
              {item.links.map((l) => (
                <LinkPill key={l.href} link={l} variant="bare" />
              ))}
            </div>
          )}
        </li>
      ))}
    </ul>
  )
}

/* --- Awards and certificates: one line of fact each ---------------------- */

function CompactList({ items }: { items: EvidenceItem[] }) {
  return (
    <ul className="divide-y divide-border overflow-hidden rounded-[var(--radius)] border border-border">
      {items.map((item, i) => (
        <li
          key={`${item.title}-${item.year}-${i}`}
          className="flex flex-col gap-1 bg-surface px-5 py-4 sm:flex-row sm:items-baseline sm:gap-4"
        >
          <span className="label shrink-0 sm:w-24">{item.year}</span>
          <div className="min-w-0 flex-1">
            <h3 className="text-[0.9375rem] leading-snug font-medium text-ink">{item.title}</h3>
            {item.venue && <p className="mt-0.5 text-sm text-ink-muted">{item.venue}</p>}
            {item.note && <p className="mt-1 text-xs leading-relaxed text-ink-faint">{item.note}</p>}
          </div>
          {item.links && item.links.length > 0 && (
            <div className="flex shrink-0 flex-wrap gap-3">
              {item.links.map((l) => (
                <LinkPill key={l.href} link={l} variant="bare" />
              ))}
            </div>
          )}
        </li>
      ))}
    </ul>
  )
}
