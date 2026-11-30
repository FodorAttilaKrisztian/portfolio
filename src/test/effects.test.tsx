import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { AnimatedBackground } from '../components/effects/AnimatedBackground'
import { CursorLayer } from '../components/effects/CursorLayer'
import { PageTransition, Typewriter } from '../components/effects/Motion'
import { Preloader } from '../components/effects/Preloader'
import { profile } from '../content'

/* ===========================================================================
   EFFECTS TESTS
   ---------------------------------------------------------------------------
   The important one is the first group. Claiming to respect "reduce motion" is
   easy; these assert it, by pretending to be a visitor who has switched it on.

   `matchMedia` is not implemented in the test environment, so each test
   installs a stub that answers a chosen set of media queries.
   =========================================================================== */

/** Makes window.matchMedia answer `true` for the listed queries. */
function stubMedia(trueFor: string[]) {
  vi.stubGlobal(
    'matchMedia',
    (q: string) =>
      ({
        matches: trueFor.some((t) => q.includes(t)),
        media: q,
        onchange: null,
        addListener: () => {},
        removeListener: () => {},
        addEventListener: () => {},
        removeEventListener: () => {},
        dispatchEvent: () => false,
      }) as MediaQueryList,
  )
}

afterEach(() => {
  vi.unstubAllGlobals()
})

describe('a visitor who has asked for reduced motion', () => {
  it('gets no cursor ring', () => {
    stubMedia(['prefers-reduced-motion', 'hover: hover', 'pointer: fine'])
    const { container } = render(<CursorLayer />)
    expect(
      container.firstChild,
      'The cursor ring must not render when reduced motion is requested.',
    ).toBeNull()
  })

  it('gets no loading screen', () => {
    stubMedia(['prefers-reduced-motion'])
    const { container } = render(<Preloader />)
    expect(container.firstChild, 'The preloader must be skipped entirely.').toBeNull()
  })

  it('still sees the page content, not a stuck transition', () => {
    stubMedia(['prefers-reduced-motion'])
    render(
      <MemoryRouter>
        <PageTransition>
          <p>page body</p>
        </PageTransition>
      </MemoryRouter>,
    )
    expect(screen.getByText('page body')).toBeInTheDocument()
  })

  it('sees the full headline immediately, not typed out', () => {
    stubMedia(['prefers-reduced-motion'])
    render(<Typewriter text={profile.headline} />)
    expect(screen.getByText(profile.headline)).toBeInTheDocument()
  })
})

describe('a visitor on a touchscreen', () => {
  it('gets no cursor ring', () => {
    // no 'hover: hover', no 'pointer: fine'
    stubMedia([])
    const { container } = render(<CursorLayer />)
    expect(container.firstChild, 'A follower ring is pointless without a mouse.').toBeNull()
  })
})

describe('the decorative layers', () => {
  it('hide the background canvas from assistive technology', () => {
    stubMedia([])
    const { container } = render(<AnimatedBackground />)
    const canvas = container.querySelector('canvas')
    expect(canvas).not.toBeNull()
    expect(canvas).toHaveAttribute('aria-hidden', 'true')
    // Decoration must never intercept a click.
    expect(canvas?.className).toContain('pointer-events-none')
  })

  it('hide the cursor ring from assistive technology and from clicks', () => {
    stubMedia(['hover: hover', 'pointer: fine'])
    const { container } = render(<CursorLayer />)
    const ring = container.firstChild as HTMLElement | null
    expect(ring).not.toBeNull()
    expect(ring).toHaveAttribute('aria-hidden', 'true')
    expect(ring?.className).toContain('pointer-events-none')
  })

  it('hide the preloader from assistive technology, so nobody is made to wait', () => {
    stubMedia(['hover: hover'])
    const { container } = render(<Preloader />)
    const overlay = container.firstChild as HTMLElement | null
    if (!overlay) return // disabled in effects.ts
    expect(overlay).toHaveAttribute('aria-hidden', 'true')
  })
})

describe('the typewriter', () => {
  it('keeps the full text available to screen readers while animating', () => {
    stubMedia(['hover: hover'])
    render(<Typewriter text="MSc Data Science" />)
    // Whether or not the effect is enabled, the complete string must be in the
    // DOM: a screen reader should never be fed one character at a time.
    expect(document.body.textContent).toContain('MSc Data Science')
  })
})
