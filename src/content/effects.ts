/* ===========================================================================
   EFFECTS
   ---------------------------------------------------------------------------
   Every animation on the site, switchable from one file. Set any of these to
   false and the component stops rendering entirely -- it is not just hidden,
   so nothing is downloaded or computed for it.

   ALL OF THESE ARE OVERRIDDEN BY THE OPERATING SYSTEM.
   If a visitor has "reduce motion" switched on in their OS accessibility
   settings, every effect here is disabled no matter what you set. That is a
   WCAG requirement, not a preference: for some people movement on screen
   causes nausea or triggers migraine. Do not remove that check.

   Effects also pause when the browser tab is in the background, so a portfolio
   left open in a tab does not drain a laptop battery.
   =========================================================================== */

export const effects = {
  /**
   * Soft drifting shapes behind the content, drawn on a canvas.
   *
   * Cheap and adds depth. Keep `count` low: each shape is a radial gradient
   * fill, which is the expensive part, and more than about twenty on a 4K
   * screen starts to show up in the frame time.
   */
  background: {
    enabled: true,
    /** How many shapes. 10-16 looks deliberate; 40 looks like a screensaver. */
    count: 14,
    /**
     * Strength of the shapes, 0 to 1 -- set separately per theme mode, because
     * the two modes blend in opposite directions.
     *
     * On a dark theme the shapes are ADDED to the background, so they glow.
     * On a light theme that would paint white on white and vanish, so they are
     * MULTIPLIED instead, which darkens. Multiply is the stronger effect of
     * the two, so `light` is the smaller number.
     */
    opacity: { dark: 0.16, light: 0.09 },
    /** Pixels per second. Slow is the point -- it should be barely noticeable. */
    speed: 7,
  },

  /**
   * A ring that follows the pointer and grows over links and buttons.
   *
   * Only renders where there is a real mouse: it is switched off on
   * touchscreens and on anything without a fine pointer, where it would just
   * be a lagging dot.
   *
   * Unlike most implementations, this one does NOT hide the native cursor.
   * See the note in CursorLayer.tsx for why.
   */
  cursor: {
    enabled: true,
    /** Resting diameter in pixels. */
    size: 26,
    /** 0 to 1. How fast the ring catches up with the pointer. Lower is
     *  floatier; above about 0.3 the lag stops being visible at all. */
    ease: 0.16,
  },

  /**
   * The loading screen shown on first visit.
   *
   * READ THIS BEFORE TURNING IT ON. A loader is the one effect here with a
   * real cost: it covers your content, so it becomes the thing the browser
   * measures as "largest contentful paint", and the portfolio guideline sets
   * a target of 2.5 s for that (check CK-31).
   *
   * The compromise used here: the real page renders immediately underneath,
   * and the loader is an overlay that fades out as soon as fonts are ready, or
   * after `maxMs`, whichever comes first. It never holds content back by more
   * than that cap. Balieiro's original enforces a 1000 ms MINIMUM display
   * time, which looks smoother and measurably hurts the score.
   *
   * Set enabled: false if you would rather have the score.
   */
  preloader: {
    enabled: true,
    /** Hard cap in milliseconds. Keep it under about 600. */
    maxMs: 500,
    /** Fade-out duration. */
    fadeMs: 420,
  },

  /** Fade and slide between pages, and stagger items in as they appear. */
  transitions: {
    enabled: true,
    /** Seconds. Above about 0.4 the site starts to feel slow to use. */
    durationS: 0.32,
    /** Seconds between staggered items in a list. */
    staggerS: 0.05,
  },

  /**
   * Types the headline out character by character on the home page.
   *
   * Off by default, and you should think before enabling it: a visitor cannot
   * read your role until the animation finishes, which works against the one
   * job the home page has. It is here because it is the effect people ask for.
   */
  typewriter: {
    enabled: false,
    /** Milliseconds per character. */
    speedMs: 45,
    /** Delay before it starts. */
    delayMs: 350,
  },
} as const
