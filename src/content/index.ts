/* ===========================================================================
   CONTENT INDEX
   ---------------------------------------------------------------------------
   Collects the content files and runs a self-check in development. You do not
   need to edit this file.

   Open the browser console (F12, or Cmd+Option+J on a Mac) while `npm run dev`
   is running. The self-check reports anything the portfolio guideline would
   fail you on: summary length, a project with no baseline, a missing limits
   section, a figure with no alt text, leftover example content.

   Check IDs like CK-09 refer to Appendix B of Portfolio_Evidence_Guideline.docx.
   =========================================================================== */

import { education } from './education'
import { evidence } from './evidence'
import { experience } from './experience'
import { profile, site } from './profile'
import { projects } from './projects'
import { languages, skillGroups } from './skills'
import { PRESETS, contrastRatio } from './theme'
import type { SiteContent } from './types'

export const content: SiteContent = {
  profile,
  projects,
  skillGroups,
  education,
  experience,
  evidence,
}

export { education, evidence, experience, languages, profile, projects, site, skillGroups }
export { PRESETS, contrastRatio }
export type * from './types'

/* ---------------------------------------------------------------------------
   Sentence counting. Splits on . ! ? followed by whitespace or end of string.
   Abbreviations such as "e.g." will be miscounted, so treat it as a guide and
   read your own text.
   --------------------------------------------------------------------------- */
export function countSentences(paragraphs: string[]): number {
  return paragraphs
    .join(' ')
    .split(/(?<=[.!?])\s+/)
    .map((s) => s.trim())
    .filter((s) => s.length > 2).length
}

/** Words that make a summary read as generated rather than written. */
const FILLER_WORDS = [
  'passionate',
  'enthusiastic',
  'cutting-edge',
  'leverage',
  'seamlessly',
  'journey',
  'ever-evolving',
  'team player',
  'hardworking',
  'detail-oriented',
  'think outside the box',
  'fast-paced environment',
  'synergy',
  'results-driven',
  'dynamic individual',
  'wealth of experience',
  'delve into',
  'in the realm of',
  'tapestry',
  'testament to',
]

/** Strings that mean example content has not been replaced. */
const PLACEHOLDER_MARKERS = [
  'your-username',
  'your-profile',
  'your-site',
  'your-blog',
  'your-demo',
  'example.com',
  'Anna Kovacs',
  'XXXX',
  '[PLACEHOLDER]',
]

/** Datasets the guideline flags as portfolio red flags (grade C evidence:
 *  three practitioner sources agree, none shows rejection data). */
const TUTORIAL_DATASETS = ['titanic', 'mnist', 'iris dataset', 'boston housing']

export interface CheckResult {
  errors: string[]
  warnings: string[]
}

export function checkContent(c: SiteContent = content): CheckResult {
  const errors: string[] = []
  const warnings: string[] = []

  /* --- the assessed summary ---------------------------------------------- */
  const sentences = countSentences(c.profile.summary)
  if (sentences < 10 || sentences > 15) {
    errors.push(
      `Summary is ${sentences} sentences; the assignment requires 10-15. Edit src/content/profile.ts.`,
    )
  }

  const summaryText = c.profile.summary.join(' ').toLowerCase()
  for (const word of FILLER_WORDS) {
    if (summaryText.includes(word.toLowerCase())) {
      warnings.push(`Summary contains "${word}". Cut it or replace it with something specific.`)
    }
  }
  if (!/\d/.test(summaryText)) {
    warnings.push('Summary contains no numbers. One real figure is worth three adjectives.')
  }
  if (!/\bi\b|\bmy\b/.test(summaryText)) {
    warnings.push('Summary does not appear to be in the first person (CK-20).')
  }
  if (c.profile.headline.length > 80) {
    warnings.push(`Headline is ${c.profile.headline.length} characters; aim for under 70.`)
  }
  if (!c.profile.pitch || c.profile.pitch.length < 40) {
    warnings.push('Home-page pitch is missing or very short. The guideline asks for 2-3 sentences.')
  }

  /* --- leftover example content ------------------------------------------ */
  const allText = JSON.stringify(c)
  for (const marker of PLACEHOLDER_MARKERS) {
    if (allText.includes(marker)) {
      warnings.push(`Example content still present: "${marker}". Replace before submitting.`)
    }
  }

  /* --- projects ----------------------------------------------------------- */
  const slugs = new Set<string>()
  if (c.projects.length === 0) errors.push('No projects. The portfolio needs at least two.')
  if (c.projects.length < 3 && c.projects.length > 0) {
    warnings.push(`${c.projects.length} projects. The guideline suggests 3 to 5.`)
  }
  if (c.projects.length > 5) {
    warnings.push(
      `${c.projects.length} projects. The guideline suggests 3 to 5; a reader assumes the weakest is representative.`,
    )
  }

  for (const p of c.projects) {
    if (slugs.has(p.slug)) errors.push(`Duplicate project slug "${p.slug}".`)
    slugs.add(p.slug)
    if (!/^[a-z0-9-]+$/.test(p.slug)) {
      errors.push(`Slug "${p.slug}" must be lowercase letters, numbers and hyphens only.`)
    }

    /* CK-11 / CK-15: limits are required. */
    if (!p.limits || p.limits.length < 40) {
      errors.push(
        `Project "${p.slug}" has no real limits section (CK-11). State what did not work and what you did not test.`,
      )
    }

    /* CK-19: CRediT roles. */
    if (!p.contributions || p.contributions.length === 0) {
      errors.push(`Project "${p.slug}" lists no CRediT contribution roles (CK-19).`)
    }

    /* CK-18 / CK-42: team work must not read as sole authorship. */
    const isTeam = /team|group/i.test(p.teamSize)
    if (isTeam && (!p.roleDetail || p.roleDetail.length < 60)) {
      errors.push(
        `Project "${p.slug}" is team work but roleDetail is thin (CK-18). Say what you did and what others did.`,
      )
    }

    /* CK-09: metric, baseline, variation. */
    if (p.metrics.length === 0) {
      warnings.push(`Project "${p.slug}" reports no metrics. Add at least one real number.`)
    }
    const headline = p.metrics[0]
    if (headline && !headline.baseline) {
      warnings.push(
        `Project "${p.slug}": headline metric "${headline.label}" has no baseline (CK-09). A number with nothing to compare it to cannot be judged.`,
      )
    }
    if (headline && !headline.variation && !/single run|n\/a/i.test(headline.runs ?? '')) {
      warnings.push(
        `Project "${p.slug}": metric "${headline.label}" gives no variation (CK-09). State the spread, or say it was a single run.`,
      )
    }

    /* CK-23 / CK-28: graphical abstract and alt text. */
    if (!p.graphicalAbstract) {
      warnings.push(`Project "${p.slug}" has no graphical abstract (CK-23).`)
    }
    if (p.graphicalAbstract && !p.graphicalAbstract.alt) {
      errors.push(`Graphical abstract for "${p.slug}" has no alt text (CK-28).`)
    }
    for (const f of p.figures ?? []) {
      if (!f.alt) errors.push(`A figure in "${p.slug}" has no alt text (CK-28).`)
    }

    /* CK-35 / CK-36: licences of reused material. */
    if (!p.credits) {
      warnings.push(
        `Project "${p.slug}" has no credits field (CK-35/36). Record the licence of any dataset, model or code you reused.`,
      )
    }

    /* CK-40: AI disclosure. Absent is allowed, but flag so it is a choice. */
    if (p.aiUse === undefined) {
      warnings.push(
        `Project "${p.slug}" says nothing about AI tool use (CK-40). Add a line, or delete the field deliberately if you used none.`,
      )
    }

    /* Equation without explanation is decoration. */
    if (p.keyEquation && !p.equationNote) {
      warnings.push(`Project "${p.slug}" shows an equation with no explanation. Add equationNote.`)
    }

    if (p.approach.length < 2) {
      warnings.push(`Project "${p.slug}" has fewer than 2 approach bullets; aim for 3-6.`)
    }
    if (p.tagline.length > 180) {
      warnings.push(`Tagline for "${p.slug}" is long. One sentence a non-specialist understands.`)
    }

    /* Practitioner red flag, grade C. A warning, never an error. */
    const projText = `${p.title} ${p.tagline} ${p.problem}`.toLowerCase()
    for (const ds of TUTORIAL_DATASETS) {
      if (projText.includes(ds)) {
        warnings.push(
          `Project "${p.slug}" appears to use ${ds}. Practitioner advice (weak evidence) names tutorial datasets as a red flag -- add your own question or data, or move it down the page.`,
        )
      }
    }
  }

  const featured = c.projects.filter((p) => p.featured).length
  if (featured === 0 && c.projects.length > 0) {
    warnings.push('No project is featured. Mark your strongest two or three.')
  }
  if (featured > 3) warnings.push(`${featured} projects featured. Featuring everything features nothing.`)

  /* --- skills ------------------------------------------------------------- */
  const allSkills = c.skillGroups.flatMap((g) => g.skills)
  for (const s of allSkills) {
    if (s.evidence && !slugs.has(s.evidence)) {
      errors.push(`Skill "${s.name}" cites evidence "${s.evidence}", which is not a project slug.`)
    }
  }
  const fives = allSkills.filter((s) => s.level === 5).length
  if (fives > 3) {
    warnings.push(`${fives} skills rated 5/5. Every one is interview material -- rate honestly.`)
  }
  const noEvidence = allSkills.filter((s) => !s.evidence).length
  if (allSkills.length > 0 && noEvidence / allSkills.length > 0.6) {
    warnings.push('Most skills have no evidence project attached. Every claim should be backed by the site.')
  }

  /* --- evidence page ------------------------------------------------------ */
  const certs = c.evidence.filter((e) => e.type === 'Certificate').length
  if (certs > 0 && c.evidence.length === certs) {
    warnings.push(
      'The Evidence page contains only certificates. They are supporting signals, not proof -- add a talk, a contribution or a thesis, or turn the page off.',
    )
  }
  for (const e of c.evidence) {
    if (/published/i.test(e.venue ?? '') && /submitted|under review/i.test(e.venue ?? '')) {
      errors.push(`Evidence item "${e.title}" describes itself as both published and under review.`)
    }
  }

  /* --- attribution and AI note -------------------------------------------- */
  if (!c.profile.attributions || c.profile.attributions.length === 0) {
    warnings.push(
      'No attributions listed (CK-36). Credit third-party fonts, icons and templates in visible text.',
    )
  }
  if (!c.profile.aiNote) {
    warnings.push('No site-wide AI note (CK-40).')
  }

  /* --- contact ------------------------------------------------------------ */
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(c.profile.email)) {
    errors.push(`Email "${c.profile.email}" does not look valid.`)
  }
  if (!c.profile.links.some((l) => l.kind === 'github')) {
    warnings.push('No GitHub link. Usually expected for an engineering portfolio.')
  }

  /* --- CK-27: colour contrast of the active theme -------------------------- */
  for (const [name, t] of Object.entries(PRESETS)) {
    if (contrastRatio(t.ink, t.bg) < 4.5) {
      errors.push(`Theme "${name}": body text contrast is below 4.5:1 (CK-27).`)
    }
    if (contrastRatio(t.inkMuted, t.surface) < 4.5) {
      errors.push(`Theme "${name}": secondary text on panels is below 4.5:1 (CK-27).`)
    }
  }

  return { errors, warnings }
}

/** Prints the self-check to the console. Development only -- `import.meta.env.DEV`
 *  is false in a production build, so visitors never see this. */
export function reportContentCheck(): void {
  if (!import.meta.env.DEV) return
  const { errors, warnings } = checkContent()
  const n = countSentences(content.profile.summary)
  const ok = n >= 10 && n <= 15

  console.log(
    `%c PORTFOLIO SELF-CHECK %c summary ${n} sentences ${ok ? 'OK' : '-- need 10-15'} `,
    'background:#ff9e3d;color:#0a0a0b;font-weight:700;padding:3px 6px;border-radius:3px 0 0 3px',
    'background:#1e1e21;color:#ededee;padding:3px 6px;border-radius:0 3px 3px 0',
  )
  if (errors.length === 0 && warnings.length === 0) {
    console.log('%c Nothing to fix. ', 'color:#4ade80;font-weight:700')
    return
  }
  if (errors.length) {
    console.group(`%c ${errors.length} to FIX `, 'color:#f87171;font-weight:700')
    errors.forEach((e) => console.log('x ' + e))
    console.groupEnd()
  }
  if (warnings.length) {
    console.group(`%c ${warnings.length} to consider `, 'color:#ff9e3d;font-weight:700')
    warnings.forEach((w) => console.log('! ' + w))
    console.groupEnd()
  }
}
