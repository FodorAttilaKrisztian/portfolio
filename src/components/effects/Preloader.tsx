import { useEffect, useState } from 'react'
import { effects } from '../../content/effects'
import { profile } from '../../content'

/* ===========================================================================
   PRELOADER
   ---------------------------------------------------------------------------
   The brief screen on first load: initials, name, and a progress bar.

   THE TRADE-OFF, WHICH IS WORTH UNDERSTANDING
   ---------------------------------------------------------------------------
   A loading screen is the one effect in this project with a measurable cost.
   The browser records "largest contentful paint" -- how long until the biggest
   useful thing appears -- and the portfolio guideline sets a 2.5 s target for
   it (check CK-31). If a loader covers your content, the loader becomes the
   thing that gets measured, and the real content is counted as arriving only
   once it fades.

   Two choices make it affordable here:

     1. The page renders underneath immediately. This is an overlay, not a gate.
        Nothing is waiting on it.
     2. It leaves as soon as the web fonts are ready, or after `maxMs`,
        whichever is sooner. It never holds the view for a fixed minimum.

   Balieiro's original enforces a 1000 ms minimum, which does look smoother and
   does cost you the score. If you would rather have the score, set
   preloader.enabled to false in src/content/effects.ts.

   ACCESSIBILITY: `aria-hidden` because the content behind it is the real page
   and is already available to a screen reader -- which never sees the overlay
   and so is never made to wait.
   =========================================================================== */

/** Skip the loader entirely when it is switched off, or when the visitor has
 *  asked for reduced motion. Decided at first render so the overlay never
 *  appears and is then removed. */
function skip(): boolean {
  if (!effects.preloader.enabled) return true
  if (typeof window === 'undefined' || !window.matchMedia) return true
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

export function Preloader() {
  const { maxMs, fadeMs } = effects.preloader
  const [leaving, setLeaving] = useState(false)
  const [gone, setGone] = useState(skip)

  useEffect(() => {
    if (gone) return

    let left = false
    const leave = () => {
      if (left) return
      left = true
      setLeaving(true)
      window.setTimeout(() => setGone(true), fadeMs)
    }

    /* Whichever happens first:
         - the web fonts finish loading, which is the thing that would
           otherwise cause a visible reflow
         - the hard cap expires */
    const cap = window.setTimeout(leave, maxMs)
    if (document.fonts?.ready) {
      document.fonts.ready.then(leave).catch(leave)
    }

    return () => {
      window.clearTimeout(cap)
    }
    // `gone` is intentionally read only on mount: once it flips true the
    // component unmounts, so re-running this would be pointless.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [maxMs, fadeMs])

  if (gone) return null

  // Initials from the name: "Anna Kovacs" -> "AK".
  const initials = profile.name
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
    .toUpperCase()

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-[90] flex flex-col items-center justify-center bg-bg"
      style={{
        opacity: leaving ? 0 : 1,
        transition: `opacity ${fadeMs}ms ease`,
        // Stop it swallowing clicks the moment it starts fading out.
        pointerEvents: leaving ? 'none' : 'auto',
      }}
    >
      <div className="flex flex-col items-center">
        <div className="flex h-16 w-16 items-center justify-center rounded-[var(--radius)] border-2 border-brand">
          <span className="font-display text-2xl font-semibold text-brand">{initials}</span>
        </div>

        <p className="mt-5 font-display text-sm tracking-tight text-ink">{profile.name}</p>
        <p className="label mt-1">{profile.headline}</p>

        {/* An indeterminate bar. It does not pretend to show real progress,
            because there is no meaningful percentage to show. */}
        <div className="mt-6 h-px w-40 overflow-hidden bg-border">
          <div className="preloader-bar h-full w-1/3 bg-brand" />
        </div>
      </div>
    </div>
  )
}
