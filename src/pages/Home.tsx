import { ArrowRight } from 'lucide-react'
import { Link as RouterLink } from 'react-router-dom'
import { Stagger, StaggerItem, Typewriter } from '../components/effects/Motion'
import { LinkPill } from '../components/LinkPill'
import { ProjectCard } from '../components/ProjectCard'
import { profile, projects } from '../content'

/* ===========================================================================
   HOME
   ---------------------------------------------------------------------------
   The guideline's page anatomy: name, one-line headline, a 2-3 sentence pitch,
   the best project, and links. Readable in seconds.

   Everything you add here competes with those five things. The full summary
   belongs on About.

   The headline is wrapped in <Typewriter>, which is OFF by default in
   src/content/effects.ts -- when disabled it renders the text plainly with no
   animation at all.
   =========================================================================== */

export function Home() {
  const featured = projects.filter((p) => p.featured)
  const shown = featured.length > 0 ? featured : projects.slice(0, 2)

  return (
    <div className="mx-auto max-w-5xl px-5 py-14 sm:px-8 sm:py-20">
      {/* ---------- identity ---------- */}
      <Stagger>
        <section>
          <StaggerItem>
            <p className="label">Portfolio</p>
          </StaggerItem>

          <StaggerItem>
            {/* The only h1 on the page. One per page, always. */}
            <h1 className="mt-4 font-display text-[2.5rem] leading-[1.05] font-semibold tracking-tight text-balance sm:text-6xl">
              {profile.name}
            </h1>
          </StaggerItem>

          <StaggerItem>
            <p className="mt-5 max-w-2xl font-display text-xl leading-snug text-brand sm:text-2xl">
              <Typewriter text={profile.headline} />
            </p>
          </StaggerItem>

          <StaggerItem>
            <p className="mt-6 max-w-2xl text-[1.0625rem] leading-[1.75] text-ink-muted">
              {profile.pitch}
            </p>
          </StaggerItem>

          <StaggerItem>
            <div className="mt-9 flex flex-wrap gap-3">
              <RouterLink
                to="/projects"
                className="group inline-flex items-center gap-2 rounded-[var(--radius)] bg-brand px-5 py-2.5 text-sm font-medium text-brand-ink transition-opacity hover:opacity-90"
              >
                See the projects
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-0.5 motion-reduce:transform-none"
                  aria-hidden="true"
                />
              </RouterLink>
              {profile.links.slice(0, 2).map((l) => (
                <LinkPill key={l.href} link={l} />
              ))}
            </div>
          </StaggerItem>
        </section>
      </Stagger>

      {/* ---------- at a glance ----------
          Three facts in mono, derived from the content so they cannot go
          stale: instrumentation rather than marketing. */}
      <section
        aria-label="At a glance"
        className="mt-14 grid grid-cols-3 gap-px overflow-hidden rounded-[var(--radius)] border border-border bg-border"
      >
        <Stat label="Projects" value={String(projects.length)} note="written up as case studies" />
        <Stat
          label="With baselines"
          value={String(projects.filter((p) => p.metrics[0]?.baseline).length)}
          note="every headline number compared"
        />
        <Stat
          label="Limits stated"
          value={String(projects.filter((p) => p.limits).length)}
          note="what did not work, in each"
        />
      </section>

      {/* ---------- featured work ---------- */}
      <section aria-labelledby="featured" className="mt-16">
        <div className="mb-6 flex items-baseline justify-between gap-4 border-b border-border pb-3">
          <div className="flex items-baseline gap-3">
            <span className="label">01</span>
            <h2 id="featured" className="font-display text-xl font-semibold tracking-tight">
              Selected work
            </h2>
          </div>
          <RouterLink to="/projects" className="text-sm font-medium text-brand hover:underline">
            All {projects.length}
          </RouterLink>
        </div>

        <Stagger className="grid gap-6 md:grid-cols-2">
          {shown.map((p, i) => (
            <StaggerItem key={p.slug}>
              <ProjectCard project={p} index={i + 1} priority={i === 0} />
            </StaggerItem>
          ))}
        </Stagger>
      </section>
    </div>
  )
}

function Stat({ label, value, note }: { label: string; value: string; note: string }) {
  return (
    <div className="bg-surface p-4 sm:p-5">
      <p className="label">{label}</p>
      <p className="mt-1.5 font-mono text-2xl font-medium text-ink">{value}</p>
      <p className="mt-1 text-xs leading-snug text-ink-faint">{note}</p>
    </div>
  )
}
