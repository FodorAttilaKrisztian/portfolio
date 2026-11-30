/* Runs before every test file. */
import '@testing-library/jest-dom/vitest'

/* ===========================================================================
   WHY MATCHMEDIA IS STUBBED HERE
   ---------------------------------------------------------------------------
   The fake browser used for tests does not implement window.matchMedia, and
   several components call it to decide whether to animate.

   It is stubbed to report "prefers-reduced-motion: reduce", which has two
   useful effects:

     1. Components render their static path, so what the tests assert about the
        DOM is deterministic rather than caught mid-transition.

     2. It stops a real problem. With animations running, the animation library
        cancels them when a component unmounts, and the fake browser turns each
        cancellation into an unhandled promise rejection
        ("AbortError: The animation was canceled"). Vitest counts unhandled
        errors as a failure, so the whole run exited non-zero while every
        assertion passed -- which is the worst kind of failure, because it looks
        like success in the summary line.

   The animated paths are still tested: src/test/effects.test.tsx installs its
   own matchMedia per test to exercise both branches deliberately.
   =========================================================================== */
/* Overridden unconditionally: the fake browser DOES provide a matchMedia, but
   it answers false to everything, which leaves the animations switched on. */
Object.defineProperty(window, 'matchMedia', {
  writable: true,
  configurable: true,
  value: (query: string): MediaQueryList =>
    ({
      matches: query.includes('prefers-reduced-motion'),
      media: query,
      onchange: null,
      addListener: () => {},
      removeListener: () => {},
      addEventListener: () => {},
      removeEventListener: () => {},
      dispatchEvent: () => false,
    }) as MediaQueryList,
})
