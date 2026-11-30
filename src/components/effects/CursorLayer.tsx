import { useEffect, useRef, useState } from 'react'
import { effects } from '../../content/effects'

/* ===========================================================================
   CURSOR LAYER
   ---------------------------------------------------------------------------
   A ring that trails the pointer and grows when it is over something
   clickable.

   THREE DELIBERATE DIFFERENCES FROM THE USUAL IMPLEMENTATION
   ---------------------------------------------------------------------------
   1. THE NATIVE CURSOR STAYS VISIBLE.
      Most custom cursors set `cursor: none` and draw their own. That looks
      cleaner and it breaks things: the operating system cursor carries
      information the page cannot reproduce -- a user's chosen size and colour
      scheme, the text I-beam that tells you something is selectable, the
      grab and resize shapes. Hiding it also means that if this script fails,
      the visitor has no pointer at all. So this is an addition to the cursor,
      not a replacement.

   2. IT ONLY EXISTS WHERE THERE IS A REAL MOUSE.
      Gated on `(hover: hover) and (pointer: fine)`. On a phone or a tablet a
      follower ring is a dot that lags behind your finger.

   3. POSITION IS WRITTEN WITH A TRANSFORM, NOT top/left.
      `transform` is composited on the GPU and does not trigger layout.
      Animating top/left re-runs layout on every frame and is the usual reason
      a custom cursor feels heavy.

   The ring is `aria-hidden` and `pointer-events: none`: it is decoration and
   must never intercept a click.
   =========================================================================== */

/** Whether this device should get the ring at all. Read once, at first render:
 *  doing it in an effect and then calling setState would render the component
 *  twice for a decision that cannot change. */
function shouldEnable(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return false
  const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  return fine && !reduce
}

export function CursorLayer() {
  const ringRef = useRef<HTMLDivElement>(null)
  const [enabled] = useState(shouldEnable)

  /* Target and current position are kept in refs, not state: these change on
     every frame, and putting them in state would re-render React 60 times a
     second for something that is purely visual. */
  const target = useRef({ x: -100, y: -100 })
  const pos = useRef({ x: -100, y: -100 })
  const scale = useRef(1)
  const targetScale = useRef(1)

  useEffect(() => {
    if (!enabled) return

    const { ease, size } = effects.cursor
    let frame = 0

    function onMove(e: PointerEvent) {
      target.current.x = e.clientX
      target.current.y = e.clientY

      // Grow over anything the visitor can act on. `closest` so that hovering
      // the text inside a button still counts as hovering the button.
      const el = e.target as Element | null
      const interactive = el?.closest?.('a, button, [role="button"], input, textarea, select')
      targetScale.current = interactive ? 1.9 : 1
    }

    function onLeave() {
      // Park it off-screen when the pointer leaves the window, so it does not
      // sit frozen in the middle of the page.
      target.current.x = -100
      target.current.y = -100
    }

    function onDown() {
      targetScale.current *= 0.75
    }
    function onUp() {
      targetScale.current /= 0.75
    }

    function step() {
      // Exponential smoothing: move a fraction of the remaining distance each
      // frame. That is what produces the trailing feel.
      pos.current.x += (target.current.x - pos.current.x) * ease
      pos.current.y += (target.current.y - pos.current.y) * ease
      scale.current += (targetScale.current - scale.current) * 0.2

      const ring = ringRef.current
      if (ring) {
        ring.style.transform = `translate3d(${pos.current.x - size / 2}px, ${
          pos.current.y - size / 2
        }px, 0) scale(${scale.current.toFixed(3)})`
      }
      frame = requestAnimationFrame(step)
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('pointerdown', onDown, { passive: true })
    window.addEventListener('pointerup', onUp, { passive: true })
    document.addEventListener('pointerleave', onLeave)
    frame = requestAnimationFrame(step)

    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerdown', onDown)
      window.removeEventListener('pointerup', onUp)
      document.removeEventListener('pointerleave', onLeave)
    }
  }, [enabled])

  if (!enabled) return null

  return (
    <div
      ref={ringRef}
      aria-hidden="true"
      /* The blend mode has to flip with the theme: an additive blend is
         invisible on white. Both modes are defined as `.cursor-ring` in
         index.css, keyed off the data-theme-mode attribute that applyTheme
         sets on <html>. Doing it in CSS rather than React state means the
         switch costs no re-render. */
      className="cursor-ring pointer-events-none fixed top-0 left-0 z-[70] rounded-full will-change-transform"
      style={{
        width: effects.cursor.size,
        height: effects.cursor.size,
        // No CSS transition on transform: the smoothing is done in the loop
        // above, and a transition on top of it would fight and feel laggy.
        transition: 'opacity 200ms ease',
      }}
    />
  )
}
