import { render, screen, within } from '@testing-library/react'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import { Sidebar } from '../components/Sidebar'
import { evidence, profile, projects } from '../content'
import { About } from '../pages/About'
import { Contact } from '../pages/Contact'
import { Evidence } from '../pages/Evidence'
import { Home } from '../pages/Home'
import { ProjectDetail } from '../pages/ProjectDetail'
import { ProjectsPage } from '../pages/ProjectsPage'

/* ===========================================================================
   RENDER TESTS
   ---------------------------------------------------------------------------
   Proves the pages actually build and show your content, rather than merely
   compiling. If you break a component while restyling, these catch it.

   MemoryRouter stands in for the browser address bar, so routing can be tested
   without a real browser.
   =========================================================================== */

function renderAt(path: string, element: React.ReactNode) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <Sidebar />
      {element}
    </MemoryRouter>,
  )
}

function escapeRegExp(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

describe('the sidebar', () => {
  it('shows identity and all five pages', () => {
    renderAt('/', <Home />)
    expect(screen.getAllByText(profile.name).length).toBeGreaterThan(0)
    for (const label of ['Home', 'About', 'Projects', 'Evidence', 'Contact']) {
      expect(screen.getAllByText(label).length, `nav item "${label}" missing`).toBeGreaterThan(0)
    }
  })

  it('offers a skip link as the first focusable element', () => {
    renderAt('/', <Home />)
    expect(screen.getByText('Skip to content')).toHaveAttribute('href', '#main')
  })

  it('has an accessible theme toggle', () => {
    renderAt('/', <Home />)
    expect(screen.getAllByLabelText(/switch to (light|dark) theme/i).length).toBeGreaterThan(0)
  })
})

describe('the home page', () => {
  it('shows name, headline and pitch', () => {
    renderAt('/', <Home />)
    expect(screen.getByRole('heading', { level: 1, name: profile.name })).toBeInTheDocument()
    expect(screen.getAllByText(profile.headline).length).toBeGreaterThan(0)
    expect(screen.getByText(new RegExp(escapeRegExp(profile.pitch.slice(0, 40))))).toBeInTheDocument()
  })

  it('has exactly one top-level heading', () => {
    renderAt('/', <Home />)
    // One <h1> per page. More, and assistive technology and search engines
    // both lose the page structure.
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1)
  })

  it('shows the featured work', () => {
    renderAt('/', <Home />)
    const featured = projects.filter((p) => p.featured)
    for (const p of featured) {
      expect(screen.getByText(p.title)).toBeInTheDocument()
    }
  })
})

describe('the about page', () => {
  it('renders every paragraph of the summary', () => {
    renderAt('/about', <About />)
    for (const paragraph of profile.summary) {
      expect(screen.getByText(new RegExp(escapeRegExp(paragraph.slice(0, 40))))).toBeInTheDocument()
    }
  })

  it('states a level and its meaning for every skill', () => {
    renderAt('/about', <About />)
    // aria-label carries both the number and the word, so the information does
    // not depend on seeing the bars.
    expect(screen.getAllByLabelText(/[1-5] out of 5,/).length).toBeGreaterThan(0)
  })
})

describe('the projects page', () => {
  it('lists every project', () => {
    renderAt('/projects', <ProjectsPage />)
    for (const p of projects) {
      expect(screen.getByText(p.title)).toBeInTheDocument()
    }
  })

  it('links each card to its own address', () => {
    renderAt('/projects', <ProjectsPage />)
    for (const p of projects) {
      const card = screen.getByText(p.title).closest('a')
      expect(card, `no link around the card for "${p.slug}"`).not.toBeNull()
      expect(card).toHaveAttribute('href', `/projects/${p.slug}`)
    }
  })

  it('marks the active topic filter without relying on colour', () => {
    renderAt('/projects', <ProjectsPage />)
    const group = screen.queryByRole('group', { name: /filter projects/i })
    if (!group) return // filter hides itself below three topics
    expect(within(group).getAllByRole('button', { pressed: true }).length).toBe(1)
  })
})

describe('a project case study', () => {
  function renderProject(slug: string) {
    return render(
      <MemoryRouter initialEntries={[`/projects/${slug}`]}>
        <Routes>
          <Route path="/projects/:slug" element={<ProjectDetail />} />
        </Routes>
      </MemoryRouter>,
    )
  }

  it('renders every project without error', () => {
    for (const p of projects) {
      const { unmount } = renderProject(p.slug)
      expect(screen.getByRole('heading', { level: 1, name: p.title })).toBeInTheDocument()
      unmount()
    }
  })

  it('keeps the sections in reading order: problem before approach before outcome', () => {
    renderProject(projects[0].slug)
    const headings = screen.getAllByRole('heading', { level: 2 }).map((h) => h.textContent ?? '')
    const problem = headings.findIndex((h) => /the problem/i.test(h))
    const approach = headings.findIndex((h) => /what i did/i.test(h))
    const outcome = headings.findIndex((h) => /came out of it/i.test(h))
    expect(problem).toBeGreaterThanOrEqual(0)
    expect(approach).toBeGreaterThan(problem)
    expect(outcome).toBeGreaterThan(approach)
  })

  it('shows measured results with a baseline column when metrics exist (CK-09)', () => {
    const p = projects.find((p) => p.metrics.length > 0)

    if (!p) return

    renderProject(p.slug)
    const table = screen.getAllByRole('table')[0]

    expect(within(table).getByText(/^Baseline$/i)).toBeInTheDocument()

    for (const m of p.metrics) {
      expect(within(table).getByText(m.value)).toBeInTheDocument()
    }
  })

  it('does not show an empty results table when no measured metrics exist', () => {
    for (const p of projects.filter((p) => p.metrics.length === 0)) {
      const { unmount } = renderProject(p.slug)

      expect(screen.queryByRole('table')).not.toBeInTheDocument()

      unmount()
    }
  })

  it('shows the limits section (CK-11)', () => {
    for (const p of projects) {
      const { unmount } = renderProject(p.slug)
      expect(
        screen.getByRole('heading', { name: /limits and what i did not do/i }),
        `"${p.slug}" is missing the limits heading`,
      ).toBeInTheDocument()
      unmount()
    }
  })

  it('shows contributor roles and the team size (CK-19)', () => {
    const p = projects[0]
    renderProject(p.slug)
    expect(screen.getByRole('heading', { name: /my share of the work/i })).toBeInTheDocument()
    for (const role of p.contributions) {
      expect(screen.getByText(role)).toBeInTheDocument()
    }
  })

  it('shows AI use and credits when present (CK-40, CK-35)', () => {
    const p = projects.find((p) => p.aiUse && p.credits)
    if (!p) return
    renderProject(p.slug)
    expect(screen.getByText(/AI tools used/i)).toBeInTheDocument()
    expect(screen.getByText(/Credits and licences/i)).toBeInTheDocument()
  })

  it('handles an address that does not exist', () => {
    renderProject('no-such-project')
    expect(screen.getByRole('heading', { name: /project not found/i })).toBeInTheDocument()
  })
})

describe('the evidence page', () => {
  it('lists every item', () => {
    renderAt('/evidence', <Evidence />)
    for (const e of evidence) {
      // getAllByText: two entries can legitimately share a title, such as
      // winning the same competition in different years.
      expect(screen.getAllByText(e.title).length, `"${e.title}" is not listed`).toBeGreaterThan(0)
    }
  })

  it('places certificates after the substantive items', () => {
    renderAt('/evidence', <Evidence />)
    const certs = evidence.filter((e) => e.type === 'Certificate')
    if (certs.length === 0 || certs.length === evidence.length) return
    const body = document.body.textContent ?? ''
    const firstCert = body.indexOf(certs[0].title)
    const nonCert = evidence.find((e) => e.type !== 'Certificate')!
    expect(firstCert).toBeGreaterThan(body.indexOf(nonCert.title))
  })
})

describe('the contact page', () => {
  it('shows the email address rather than a form', () => {
    renderAt('/contact', <Contact />)
    expect(screen.getAllByText(profile.email).length).toBeGreaterThan(0)
    // A form would need a backend; there should not be one here.
    expect(document.querySelector('form')).toBeNull()
  })

  it('shows the AI note and the licence table (CK-40, CK-36)', () => {
    renderAt('/contact', <Contact />)
    expect(screen.getByRole('heading', { name: /how i used ai tools/i })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /credits and licences/i })).toBeInTheDocument()
    for (const a of profile.attributions ?? []) {
      // getAllByText: two items can legitimately share a licence, for example
      // both typefaces being under the SIL Open Font License.
      expect(screen.getAllByText(a.licence).length, `licence "${a.licence}" not shown`).toBeGreaterThan(0)
    }
  })
})

describe('accessibility rules that hold on every page', () => {
  /* A factory rather than an array of elements: creating the element at call
     time keeps each test isolated, and avoids needing a key on each item. */
  const pages: [string, () => React.ReactNode][] = [
    ['/', () => <Home />],
    ['/about', () => <About />],
    ['/projects', () => <ProjectsPage />],
    ['/evidence', () => <Evidence />],
    ['/contact', () => <Contact />],
  ]

  it('gives every image alt text (CK-28)', () => {
    for (const [path, el] of pages) {
      const { container, unmount } = renderAt(path, el())
      for (const img of container.querySelectorAll('img')) {
        expect(
          img.getAttribute('alt'),
          `${path}: image missing alt -- ${img.getAttribute('src')}`,
        ).toBeTruthy()
      }
      unmount()
    }
  })

  it('opens external links safely', () => {
    for (const [path, el] of pages) {
      const { container, unmount } = renderAt(path, el())
      for (const a of container.querySelectorAll('a[target="_blank"]')) {
        // Without noopener the linked site can reach back into your page.
        expect(
          a.getAttribute('rel') ?? '',
          `${path}: external link to ${a.getAttribute('href')} is missing rel="noopener"`,
        ).toContain('noopener')
      }
      unmount()
    }
  })

  it('never skips a heading level', () => {
    for (const [path, el] of pages) {
      const { container, unmount } = renderAt(path, el())
      const levels = [...container.querySelectorAll('h1,h2,h3,h4,h5,h6')].map((h) =>
        Number(h.tagName[1]),
      )
      for (let i = 1; i < levels.length; i++) {
        expect(
          levels[i] - levels[i - 1],
          `${path}: heading jumps from h${levels[i - 1]} to h${levels[i]}`,
        ).toBeLessThanOrEqual(1)
      }
      unmount()
    }
  })
})
