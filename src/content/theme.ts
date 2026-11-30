/* ===========================================================================
   THEME
   ---------------------------------------------------------------------------
   Change the look of the whole site from here.

   Two ways:
     1. Pick a preset below -- set ACTIVE_PRESET to its key.
     2. Write your own -- copy a preset, rename the key, change the values.

   The rule that keeps any of these from looking cheap: ONE vivid accent
   against a neutral base. `accent` is for charts and figures only, never for
   buttons or interface state. Two competing accents is the fastest way to make
   a dark theme look like a toy.

   Every value becomes a CSS variable on <html> at load, so no component has a
   colour hard-coded in it. If you drop in a palette from somewhere else you
   only have to map it onto these twelve names.

   CONTRAST: `ink` and `inkMuted` are checked against `bg` by `npm test`
   (WCAG 2.2 wants 4.5:1 for body text). `inkFaint` is deliberately below that
   and is for decoration only -- never put information in it.
   =========================================================================== */

export interface ThemeTokens {
  /** Page background, the darkest (or lightest) layer. */
  bg: string
  /** Panels and cards, one step from the background. */
  surface: string
  /** Raised elements inside a panel: badges, table headers, inputs. */
  surface2: string
  /** Hairlines. Should be barely visible -- if you can clearly see your
   *  borders, they are too bright. */
  border: string
  /** Body text. Needs 4.5:1 against `bg`. */
  ink: string
  /** Secondary text: captions, dates, descriptions. Also needs 4.5:1. */
  inkMuted: string
  /** Decoration only. Below the contrast threshold on purpose. */
  inkFaint: string
  /** The one accent: links, active nav, buttons, key numbers. */
  brand: string
  /** Text placed ON the accent. */
  brandInk: string
  /** A dark (or pale) wash of the accent, for tags and quiet fills. */
  brandSoft: string
  /** Second series colour for CHARTS AND FIGURES ONLY. Must be
   *  distinguishable from `brand` without relying on hue alone -- avoid
   *  red/green pairs. */
  accent: string
  /** Short strings: headings, name, numbers in display size. */
  fontDisplay: string
  /** Paragraphs. */
  fontSans: string
  /** Metrics, code, labels. */
  fontMono: string
  /** Corner rounding: '10px' soft, '0' sharp and technical. */
  radius: string
}

const DISPLAY = "'Space Grotesk', ui-sans-serif, system-ui, sans-serif"
const SANS = "'IBM Plex Sans', ui-sans-serif, system-ui, -apple-system, sans-serif"
const MONO = "'IBM Plex Mono', ui-monospace, 'SF Mono', Menlo, monospace"

export const PRESETS: Record<string, ThemeTokens> = {
  /** DEFAULT. Neutral near-black, signal amber. Instrumentation, not brochure. */
  'carbon-amber': {
    bg: '#0a0a0b',
    surface: '#141416',
    surface2: '#1e1e21',
    border: '#26262a',
    ink: '#ededee',
    inkMuted: '#a2a2ab',
    inkFaint: '#71717a',
    brand: '#ff9e3d',
    brandInk: '#0a0a0b',
    brandSoft: '#2a1d0e',
    accent: '#0e8fa8',
    fontDisplay: DISPLAY,
    fontSans: SANS,
    fontMono: MONO,
    radius: '10px',
  },

  /** Cooler and more clinical. Suits a pure-research portfolio. */
  'carbon-cyan': {
    bg: '#08090b',
    surface: '#111418',
    surface2: '#1a1f25',
    border: '#242a31',
    ink: '#e8edf2',
    inkMuted: '#9aa7b4',
    inkFaint: '#6b7784',
    brand: '#3dd6c4',
    brandInk: '#06100f',
    brandSoft: '#0d2724',
    accent: '#d97706',
    fontDisplay: DISPLAY,
    fontSans: SANS,
    fontMono: MONO,
    radius: '8px',
  },

  /** Sharp corners, deep violet. More design-studio than lab. */
  'oxide-violet': {
    bg: '#0b0a0f',
    surface: '#15131d',
    surface2: '#1f1c2b',
    border: '#282438',
    ink: '#eceaf2',
    inkMuted: '#a5a0b8',
    inkFaint: '#736e88',
    brand: '#a78bfa',
    brandInk: '#0b0a0f',
    brandSoft: '#1e1830',
    accent: '#f0abfc',
    fontDisplay: DISPLAY,
    fontSans: SANS,
    fontMono: MONO,
    radius: '2px',
  },

  /** Light alternate for the theme toggle, and for printing or a PDF export.
   *  Some reviewers still read on paper.
   *
   *  NOTE THE PAGE IS GREY, NOT WHITE, and the panels sit lighter on top of it.
   *  A near-white page with near-white panels gives a layout no structure --
   *  every card dissolves into the background and the site reads as one flat
   *  sheet. Keeping about eight percent of separation between `bg` and
   *  `surface` is what makes the panels legible as panels. */
  'paper-light': {
    bg: '#e8e8ec',
    surface: '#f7f7f9',
    surface2: '#dcdce2',
    border: '#c6c6d0',
    ink: '#131316',
    inkMuted: '#4c4c57',
    inkFaint: '#75757f',
    brand: '#9a4208',
    brandInk: '#ffffff',
    brandSoft: '#f6e3d2',
    accent: '#07354f',
    fontDisplay: DISPLAY,
    fontSans: SANS,
    fontMono: MONO,
    radius: '10px',
  },

  /** Warm, editorial. For a portfolio that is mostly writing.
   *  Same principle as paper-light: the page is a tone, the panels are lighter. */
  'paper-warm': {
    bg: '#eae3d6',
    surface: '#f7f3ea',
    surface2: '#ddd5c4',
    border: '#c8bfaa',
    ink: '#1b1815',
    inkMuted: '#514c45',
    inkFaint: '#7a736a',
    brand: '#8a2f10',
    brandInk: '#ffffff',
    brandSoft: '#f4e5d9',
    accent: '#117e74',
    fontDisplay: DISPLAY,
    fontSans: SANS,
    fontMono: MONO,
    radius: '4px',
  },
}

/** The preset the site starts in. */
export const ACTIVE_PRESET: keyof typeof PRESETS = 'carbon-amber'

/** What the light/dark button switches to. `null` hides the button. */
export const ALTERNATE_PRESET: keyof typeof PRESETS | null = 'paper-light'

/** Fired on `window` whenever the theme changes. Effects that paint with a
 *  blend mode listen for this, because an additive blend that looks right on
 *  near-black is invisible on white. */
export const THEME_CHANGE_EVENT = 'portfolio:themechange'

/** True when the preset's background is dark. */
export function isDarkPreset(key: string): boolean {
  const t = PRESETS[key] ?? PRESETS[ACTIVE_PRESET]
  return relativeLuminance(t.bg) < 0.5
}

/* ---------------------------------------------------------------------------
   Applies a preset by writing CSS variables onto <html>.
   You should not need to change this.
   --------------------------------------------------------------------------- */
export function applyTheme(key: string): void {
  const t = PRESETS[key] ?? PRESETS[ACTIVE_PRESET]
  const root = document.documentElement
  const vars: Record<string, string> = {
    '--bg': t.bg,
    '--surface': t.surface,
    '--surface-2': t.surface2,
    '--border': t.border,
    '--ink': t.ink,
    '--ink-muted': t.inkMuted,
    '--ink-faint': t.inkFaint,
    '--brand': t.brand,
    '--brand-ink': t.brandInk,
    '--brand-soft': t.brandSoft,
    '--accent': t.accent,
    '--font-display': t.fontDisplay,
    '--font-sans': t.fontSans,
    '--font-mono': t.fontMono,
    '--radius': t.radius,
  }
  for (const [name, value] of Object.entries(vars)) {
    root.style.setProperty(name, value)
  }

  const dark = relativeLuminance(t.bg) < 0.5

  // Lets native controls and scrollbars match.
  root.style.colorScheme = dark ? 'dark' : 'light'
  // Readable from CSS as [data-theme-mode="light"], and from JS. The canvas
  // background and the cursor ring both need it to pick a blend mode.
  root.dataset.themeMode = dark ? 'dark' : 'light'

  window.dispatchEvent(new CustomEvent(THEME_CHANGE_EVENT, { detail: { key, dark } }))
}

/** Reads the mode currently applied to the document. */
export function currentModeIsDark(): boolean {
  if (typeof document === 'undefined') return true
  return document.documentElement.dataset.themeMode !== 'light'
}

/* ---------------------------------------------------------------------------
   Contrast maths, used by the test suite to enforce WCAG 2.2.
   Formulae: WCAG 2.2 definitions of relative luminance and contrast ratio.
   --------------------------------------------------------------------------- */

export function relativeLuminance(hex: string): number {
  const h = hex.replace('#', '')
  const full =
    h.length === 3
      ? h
          .split('')
          .map((c) => c + c)
          .join('')
      : h
  const channel = (v: number) => {
    const s = v / 255
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4)
  }
  const r = channel(parseInt(full.slice(0, 2), 16))
  const g = channel(parseInt(full.slice(2, 4), 16))
  const b = channel(parseInt(full.slice(4, 6), 16))
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

/** Contrast ratio between two hex colours, from 1 to 21. */
export function contrastRatio(a: string, b: string): number {
  const la = relativeLuminance(a)
  const lb = relativeLuminance(b)
  const [hi, lo] = la > lb ? [la, lb] : [lb, la]
  return (hi + 0.05) / (lo + 0.05)
}
