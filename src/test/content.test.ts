import { describe, expect, it } from 'vitest'
import {
  PRESETS,
  checkContent,
  content,
  contrastRatio,
  countSentences,
  evidence,
  profile,
  projects,
  skillGroups,
} from '../content'

/* ===========================================================================
   CONTENT TESTS
   ---------------------------------------------------------------------------
   These check YOUR CONTENT, not the code. Run them with:

       npm test

   Most of them enforce a specific check from the portfolio guideline, and the
   check ID is in the test name so you can look up the reasoning in
   Portfolio_Evidence_Guideline.docx, Appendix B.

   A failure here means something in src/content/ needs attention before you
   submit, and the message says what.
   =========================================================================== */

describe('the assessed summary', () => {
  it('is between 10 and 15 sentences', () => {
    const n = countSentences(profile.summary)
    expect(
      n,
      `Your summary is ${n} sentences; the assignment requires 10-15. Edit src/content/profile.ts.`,
    ).toBeGreaterThanOrEqual(10)
    expect(n).toBeLessThanOrEqual(15)
  })

  it('is written in the first person (CK-20)', () => {
    expect(
      /\bI\b|\bmy\b/i.test(profile.summary.join(' ')),
      'Write in the first person: "I built", not "the candidate has built".',
    ).toBe(true)
  })

  it('contains at least one concrete number', () => {
    expect(
      /\d/.test(profile.summary.join(' ')),
      'Add one real figure. One number is worth three adjectives.',
    ).toBe(true)
  })

  it('has a separate short pitch for the home page', () => {
    expect(profile.pitch.length, 'The guideline asks for a 2-3 sentence pitch on Home.').toBeGreaterThan(40)
    expect(
      profile.pitch,
      'The pitch should be shorter than the full summary, not a copy of it.',
    ).not.toBe(profile.summary.join(' '))
  })
})

describe('the profile', () => {
  it('has a headline short enough to read at a glance', () => {
    expect(profile.headline.length, 'Aim for under about 70 characters.').toBeLessThan(90)
  })

  it('has a valid email address', () => {
    expect(profile.email).toMatch(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)
  })

  it('has no placeholder link left', () => {
    for (const l of profile.links) {
      expect(l.href, `Link "${l.label}" is empty.`).not.toBe('')
      expect(l.href, `Link "${l.label}" is still a placeholder.`).not.toBe('#')
    }
  })

  it('declares AI tool use (CK-40)', () => {
    expect(
      profile.aiNote && profile.aiNote.length > 20,
      'Add a site-wide note on AI tool use, or set it deliberately empty.',
    ).toBe(true)
  })

  it('attributes third-party work in visible text (CK-36)', () => {
    expect(
      profile.attributions && profile.attributions.length > 0,
      'List the fonts, icons and templates you reused, with their licences.',
    ).toBe(true)
    for (const a of profile.attributions ?? []) {
      expect(a.licence, `Attribution "${a.what}" has no licence.`).toBeTruthy()
      expect(a.source, `Attribution "${a.what}" has no source URL.`).toMatch(/^https?:\/\//)
    }
  })
})

describe('the projects', () => {
  it('has at least two, and the guideline suggests 3 to 5', () => {
    expect(projects.length).toBeGreaterThanOrEqual(2)
  })

  it('gives every project a unique, url-safe address', () => {
    const slugs = projects.map((p) => p.slug)
    expect(new Set(slugs).size, 'Two projects share a slug.').toBe(slugs.length)
    for (const s of slugs) {
      expect(s, `"${s}" must be lowercase letters, numbers and hyphens only.`).toMatch(/^[a-z0-9-]+$/)
    }
  })

  it('fills in the whole case study', () => {
    for (const p of projects) {
      expect(p.problem.length, `"${p.slug}": the problem is too short.`).toBeGreaterThan(50)
      expect(p.approach.length, `"${p.slug}": add approach bullets (aim for 3-6).`).toBeGreaterThanOrEqual(2)
      expect(p.result.length, `"${p.slug}": the result is too short.`).toBeGreaterThan(40)
    }
  })

  /* --- CK-11, CK-15: limits are required ---------------------------------- */
  it('states limits and untested conditions for every project (CK-11)', () => {
    for (const p of projects) {
      expect(
        p.limits.length,
        `"${p.slug}" has no real limits section. Say what did not work and what you did not test -- this is the field interviewers read first.`,
      ).toBeGreaterThan(60)
    }
  })

  /* --- CK-18, CK-19, CK-42: attribution of work --------------------------- */
  it('declares CRediT contributor roles (CK-19)', () => {
    for (const p of projects) {
      expect(p.contributions.length, `"${p.slug}" lists no contributor roles.`).toBeGreaterThan(0)
    }
  })

  it('does not let team work read as sole authorship (CK-18, CK-42)', () => {
    for (const p of projects.filter((p) => /team|group/i.test(p.teamSize))) {
      expect(
        p.roleDetail.length,
        `"${p.slug}" is team work, so roleDetail needs real detail: what you did AND what others did.`,
      ).toBeGreaterThan(60)
      expect(
        /others|teammate|two of|colleague|the fourth|jointly|team/i.test(p.roleDetail),
        `"${p.slug}" is team work but roleDetail never mentions anyone else.`,
      ).toBe(true)
    }
  })

  /* --- CK-09: measured results need a baseline and spread ---------------- */
  it('gives every measured metric a baseline (CK-09)', () => {
    for (const p of projects) {
      for (const m of p.metrics) {
        expect(
          m.baseline,
          `"${p.slug}": metric "${m.label}" has no baseline.`,
        ).toBeTruthy()
      }
    }
  })

  it('says how every measured result was produced (CK-09)', () => {
    for (const p of projects) {
      for (const m of p.metrics) {
        expect(
          m.variation || m.runs,
          `"${p.slug}": metric "${m.label}" gives neither a variation nor how it was run.`,
        ).toBeTruthy()
      }
    }
  })

  it('defines every reported metric (CK-09)', () => {
    for (const p of projects) {
      for (const m of p.metrics) {
        expect(m.label.length, `"${p.slug}": name the metric properly.`).toBeGreaterThan(2)
      }
    }
  })

  /* --- CK-28: alt text ---------------------------------------------------- */
  it('gives every figure alt text (CK-28)', () => {
    for (const p of projects) {
      if (p.graphicalAbstract) {
        expect(
          p.graphicalAbstract.alt.length,
          `"${p.slug}": the graphical abstract needs alt text.`,
        ).toBeGreaterThan(20)
      }
      for (const f of p.figures ?? []) {
        expect(f.alt.length, `"${p.slug}": a figure is missing alt text.`).toBeGreaterThan(5)
      }
    }
  })

  /* --- CK-35, CK-37: licences of reused material -------------------------- */
  it('records the licence of anything reused (CK-35, CK-37)', () => {
    for (const p of projects) {
      expect(
        p.credits,
        `"${p.slug}" has no credits field. Record the licence of every dataset, pretrained model and third-party library.`,
      ).toBeTruthy()
    }
  })

  it('never shows an equation without explaining it', () => {
    for (const p of projects) {
      if (p.keyEquation) {
        expect(p.equationNote, `"${p.slug}": an unexplained equation is decoration.`).toBeTruthy()
      }
    }
  })

  it('features at least one project but not all of them', () => {
    const n = projects.filter((p) => p.featured).length
    expect(n, 'Mark your strongest project as featured.').toBeGreaterThan(0)
    expect(n, 'Featuring everything features nothing.').toBeLessThanOrEqual(3)
  })

  it('uses absolute or root-relative urls', () => {
    for (const p of projects) {
      for (const l of p.links) {
        expect(
          l.href.startsWith('http') || l.href.startsWith('/'),
          `"${p.slug}": link "${l.label}" should start with https:// or /`,
        ).toBe(true)
      }
    }
  })
})

describe('the skills', () => {
  it('only cites evidence that exists', () => {
    const slugs = new Set(projects.map((p) => p.slug))
    for (const g of skillGroups) {
      for (const s of g.skills) {
        if (s.evidence) {
          expect(
            slugs.has(s.evidence),
            `Skill "${s.name}" cites "${s.evidence}", which is not a project slug.`,
          ).toBe(true)
        }
      }
    }
  })

  it('stays within the 1 to 5 scale', () => {
    for (const g of skillGroups) {
      for (const s of g.skills) {
        expect(s.level).toBeGreaterThanOrEqual(1)
        expect(s.level).toBeLessThanOrEqual(5)
      }
    }
  })
})

describe('the evidence page', () => {
  it('never claims a paper is further along than it is', () => {
    for (const e of evidence) {
      const v = e.venue ?? ''
      expect(
        /published/i.test(v) && /submitted|under review|preprint/i.test(v),
        `"${e.title}" describes itself as both published and not yet published.`,
      ).toBe(false)
    }
  })

  it('is not made up only of certificates', () => {
    if (evidence.length === 0) return
    const certs = evidence.filter((e) => e.type === 'Certificate').length
    expect(
      certs,
      'Certificates are a supporting signal, not proof. Add a talk, contribution or thesis, or turn the page off.',
    ).toBeLessThan(evidence.length)
  })
})

/* --- CK-27: colour contrast ---------------------------------------------- */
describe('every theme preset meets WCAG 2.2 contrast (CK-27)', () => {
  for (const [name, t] of Object.entries(PRESETS)) {
    it(`${name}: body and secondary text reach 4.5:1`, () => {
      expect(contrastRatio(t.ink, t.bg), `${name}: body text on background`).toBeGreaterThanOrEqual(4.5)
      expect(contrastRatio(t.inkMuted, t.bg), `${name}: secondary text on background`).toBeGreaterThanOrEqual(4.5)
      expect(
        contrastRatio(t.inkMuted, t.surface),
        `${name}: secondary text on panels`,
      ).toBeGreaterThanOrEqual(4.5)
    })

    it(`${name}: the accent is readable and legible on itself`, () => {
      expect(contrastRatio(t.brand, t.bg), `${name}: accent on background`).toBeGreaterThanOrEqual(4.5)
      expect(contrastRatio(t.brandInk, t.brand), `${name}: text on an accent button`).toBeGreaterThanOrEqual(4.5)
    })

    it(`${name}: chart colours differ in luminance, not only hue (CK-26)`, () => {
      // Two series that differ only in hue merge in greyscale and for anyone
      // with total colour blindness. Requiring a luminance gap as well means a
      // figure survives being printed in black and white.
      expect(
        contrastRatio(t.brand, t.accent),
        `${name}: brand and accent are too close in luminance to tell apart without colour.`,
      ).toBeGreaterThanOrEqual(1.5)
    })
  }
})

describe('the overall self-check', () => {
  it('reports no errors', () => {
    const { errors } = checkContent(content)
    expect(errors, `Fix these:\n  - ${errors.join('\n  - ')}`).toEqual([])
  })
})
