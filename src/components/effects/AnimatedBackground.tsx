import { useEffect, useRef } from 'react'
import { effects } from '../../content/effects'
import { THEME_CHANGE_EVENT, currentModeIsDark } from '../../content/theme'

/* ===========================================================================
   ANIMATED BACKGROUND
   ---------------------------------------------------------------------------
   Soft shapes drifting behind the content, on a canvas.

   HOW IT WORKS
   A handful of circles get a random size, position, direction and speed. Each
   frame they move a little, and when one leaves the viewport it is reset to a
   random edge with new properties. Each is painted as a radial gradient fading
   to transparent, so there is no hard outline.

   THE BLEND MODE FLIPS WITH THE THEME, and this is the part worth reading.
   ---------------------------------------------------------------------------
   On a dark theme the shapes are drawn with `lighter`, which ADDS colour --
   that is what makes them glow out of the near-black.

   Use the same mode on a light theme and they disappear: adding light to an
   already-white background gives you white. So on a light theme the canvas
   switches to `multiply`, which DARKENS instead, and the shapes read as soft
   shadows rather than glows.

   Getting this wrong is the commonest reason a background effect looks great
   in dark mode and appears broken in light mode.

   FOUR THINGS THAT MAKE THIS CHEAP ENOUGH TO SHIP
     1. One canvas, one animation loop. Not one element per shape.
     2. The loop stops completely when the tab is hidden.
     3. Theme colours are read once per resize or theme change, never per
        frame. Calling getComputedStyle every frame forces a style
        recalculation and is the usual cause of jank in an effect like this.
     4. Movement is multiplied by elapsed time, so it travels at the same speed
        on a 60 Hz and a 144 Hz display.

   It is `aria-hidden` with `pointer-events: none`: decoration, invisible to
   assistive technology, never in the way of a click.
   =========================================================================== */

interface Shape {
  x: number
  y: number
  r: number
  dx: number
  dy: number
  alpha: number
}

export function AnimatedBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    // Respect the operating system setting. Checked here rather than in CSS so
    // the animation loop never even starts.
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) return

    const el = canvasRef.current
    if (!el) return
    const context = el.getContext('2d')
    if (!context) return
    /* Narrowed to non-null here so the closures below do not each need a
       guard. TypeScript cannot see that they only run while mounted. */
    const canvas: HTMLCanvasElement = el
    const ctx: CanvasRenderingContext2D = context

    const { count, opacity, speed } = effects.background

    let shapes: Shape[] = []
    let w = 0
    let h = 0
    let dpr = 1
    let tint = '#ffffff'
    let dark = true
    /* Annotated as number: `effects` is declared `as const`, so opacity.dark
       has the literal type 0.16 and assigning opacity.light to it would be a
       type error. */
    let strength: number = opacity.dark
    let frame = 0
    let last = performance.now()

    function readTheme() {
      // Read once per resize or theme change. Doing this per frame would force
      // a style recalculation sixty times a second.
      const css = getComputedStyle(document.documentElement)
      dark = currentModeIsDark()
      strength = dark ? opacity.dark : opacity.light
      // On a light theme the brand colour is already dark (for contrast), and
      // multiply darkens further, so it reads as a warm shadow. On dark the
      // brand glows. Either way the shapes stay in the site's palette.
      tint = css.getPropertyValue('--brand').trim() || (dark ? '#ffffff' : '#000000')
    }

    function resize() {
      // Cap device pixel ratio at 2: on a 3x phone screen the extra pixels
      // cost real time and nobody can see the difference on a blurred shape.
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = window.innerWidth
      h = window.innerHeight
      canvas.width = Math.floor(w * dpr)
      canvas.height = Math.floor(h * dpr)
      canvas.style.width = `${w}px`
      canvas.style.height = `${h}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      readTheme()
    }

    function makeShape(seeded: boolean): Shape {
      const base = Math.max(w, h)
      const r = base / 14 + Math.random() * (base / 8)
      const angle = Math.random() * Math.PI * 2
      return {
        // `seeded` spreads the first batch across the screen. Without it every
        // shape starts at an edge and the first ten seconds look empty.
        x: seeded ? Math.random() * w : Math.random() < 0.5 ? -r : w + r,
        y: seeded ? Math.random() * h : Math.random() * h,
        r,
        dx: Math.cos(angle) * speed,
        dy: Math.sin(angle) * speed * 0.6,
        alpha: 0.35 + Math.random() * 0.65,
      }
    }

    function step(now: number) {
      // Seconds since the previous frame, clamped so returning to a tab after
      // a minute does not teleport every shape across the screen.
      const dt = Math.min((now - last) / 1000, 0.05)
      last = now

      ctx.clearRect(0, 0, w, h)
      // ADD on dark, DARKEN on light. See the note at the top of the file.
      ctx.globalCompositeOperation = dark ? 'lighter' : 'multiply'

      for (const s of shapes) {
        s.x += s.dx * dt
        s.y += s.dy * dt

        const out = s.x + s.r < 0 || s.x - s.r > w || s.y + s.r < 0 || s.y - s.r > h
        if (out) Object.assign(s, makeShape(false))

        const g = ctx.createRadialGradient(s.x, s.y, 0, s.x, s.y, s.r)
        g.addColorStop(0, hexToRgba(tint, strength * s.alpha))
        // `multiply` treats transparent as "no change", so fading to a
        // transparent version of the same colour works for both modes.
        g.addColorStop(1, hexToRgba(tint, 0))
        ctx.fillStyle = g
        ctx.beginPath()
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2)
        ctx.fill()
      }

      ctx.globalCompositeOperation = 'source-over'
      frame = requestAnimationFrame(step)
    }

    function start() {
      last = performance.now()
      frame = requestAnimationFrame(step)
    }
    function stop() {
      cancelAnimationFrame(frame)
    }

    // Stop entirely while the tab is in the background.
    function onVisibility() {
      if (document.hidden) stop()
      else start()
    }

    resize()
    shapes = Array.from({ length: count }, () => makeShape(true))
    start()

    window.addEventListener('resize', resize)
    window.addEventListener(THEME_CHANGE_EVENT, readTheme)
    document.addEventListener('visibilitychange', onVisibility)
    return () => {
      stop()
      window.removeEventListener('resize', resize)
      window.removeEventListener(THEME_CHANGE_EVENT, readTheme)
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 select-none"
    />
  )
}

/** '#ff9e3d' + 0.2 -> 'rgba(255,158,61,0.2)'. Accepts 3- or 6-digit hex. */
function hexToRgba(hex: string, a: number): string {
  const h = hex.replace('#', '')
  const f =
    h.length === 3
      ? h
          .split('')
          .map((c) => c + c)
          .join('')
      : h
  const r = parseInt(f.slice(0, 2), 16)
  const g = parseInt(f.slice(2, 4), 16)
  const b = parseInt(f.slice(4, 6), 16)
  return `rgba(${r},${g},${b},${a})`
}
