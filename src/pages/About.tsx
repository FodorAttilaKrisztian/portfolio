import { SkillsView } from '../components/SkillsView'
import { Page, Prose, Section } from '../components/ui'
import { countSentences, education, experience, languages, profile, skillGroups } from '../content'

/* ===========================================================================
   ABOUT
   ---------------------------------------------------------------------------
   Carries the 10-15 sentence summary, which is the assessed part of the
   assignment, plus skills, experience and education.

   In development a sentence counter is shown. `import.meta.env.DEV` is false in
   a production build, so the counter is removed from the deployed site and
   visitors never see it.
   =========================================================================== */

export function About() {
  const sentences = countSentences(profile.summary)
  const inRange = sentences >= 10 && sentences <= 15

  return (
    <Page
      eyebrow="About"
      title="Background, present work, and where I am going"
      lead="Written to the structure the course asks for: where I come from, what I am doing now, and what I am aiming at next. Every claim here is backed by a project or an item on the Evidence page."
    >
      {import.meta.env.DEV && (
        <p
          className={`mb-8 inline-flex items-center gap-2 rounded-[var(--radius)] border px-3 py-1.5 font-mono text-xs ${
            inRange ? 'border-border bg-surface text-ink-muted' : 'border-brand bg-brand-soft text-brand'
          }`}
        >
          dev only &middot; {sentences} sentences &middot; target 10-15
          {!inRange && ' -- edit src/content/profile.ts'}
        </p>
      )}

      <Prose paragraphs={profile.summary} />

      {languages.length > 0 && (
        <Section index="01" title="Languages">
          <dl className="flex flex-wrap gap-x-10 gap-y-4">
            {languages.map((l) => (
              <div key={l.name}>
                <dt className="label">{l.name}</dt>
                <dd className="mt-1 text-sm text-ink">{l.level}</dd>
              </div>
            ))}
          </dl>
        </Section>
      )}

      <Section
        index="02"
        title="Skills"
        subtitle="Self-assessed on a 1 to 5 scale, each linked to the project that backs it up. Rated honestly rather than generously: everything here is fair game in an interview."
      >
        <SkillsView groups={skillGroups} />
      </Section>

      <Section
        index="03"
        title="Experience"
        subtitle="Practical software development experience alongside my academic projects."
      >
        <ol className="space-y-9 border-l border-border pl-6">
          {experience.map((e) => (
            <li key={`${e.organisation}-${e.period}`} className="relative">
              <span
                aria-hidden="true"
                className="absolute top-2 -left-[1.655rem] h-2.5 w-2.5 rounded-full border-2 border-bg bg-brand"
              />
              <p className="label">{e.period}</p>
              <h3 className="mt-1.5 font-display text-base font-semibold text-ink">{e.role}</h3>
              <p className="text-sm text-ink-muted">
                {e.organisation} &middot; {e.location}
              </p>
              <ul className="mt-3 max-w-prose space-y-2">
                {e.bullets.map((b, i) => (
                  <li key={i} className="flex gap-2.5 text-sm leading-relaxed text-ink-muted">
                    <span className="mt-[0.5rem] h-1 w-1 shrink-0 rounded-full bg-ink-faint" aria-hidden="true" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
              {e.stack && e.stack.length > 0 && (
                <p className="mt-2.5 font-mono text-xs text-ink-faint">{e.stack.join(' / ')}</p>
              )}
            </li>
          ))}
        </ol>
      </Section>

      <Section index="04" title="Education">
        <div className="grid gap-5 md:grid-cols-2">
          {education.map((e) => (
            <article
              key={`${e.institution}-${e.period}`}
              className="rounded-[var(--radius)] border border-border bg-surface p-5"
            >
              <p className="label">{e.period}</p>
              <h3 className="mt-2 font-display text-base leading-snug font-semibold text-ink">{e.degree}</h3>
              <p className="mt-1 text-sm text-ink-muted">{e.institution}</p>
              <p className="font-mono text-xs text-ink-faint">{e.location}</p>

              {e.grade && (
                <p className="mt-3.5 text-sm text-ink-muted">
                  <span className="text-ink-faint">Result: </span>
                  {e.grade}
                </p>
              )}
              {e.thesis && (
                <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
                  <span className="text-ink-faint">Thesis: </span>
                  {e.thesis}
                </p>
              )}

              {e.highlights && e.highlights.length > 0 && (
                <ul className="mt-4 space-y-1.5 rule-top pt-4">
                  {e.highlights.map((h, i) => (
                    <li key={i} className="flex gap-2.5 text-sm leading-relaxed text-ink-muted">
                      <span className="mt-[0.5rem] h-1 w-1 shrink-0 rounded-full bg-ink-faint" aria-hidden="true" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              )}
            </article>
          ))}
        </div>
      </Section>
    </Page>
  )
}
