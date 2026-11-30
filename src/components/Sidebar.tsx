import { MapPin, Menu, Moon, Sun, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { NavLink, Link as RouterLink } from 'react-router-dom'
import { profile, site } from '../content'
import { ACTIVE_PRESET, ALTERNATE_PRESET, PRESETS, applyTheme } from '../content/theme'
import { LinkIcon } from './LinkPill'

/* ===========================================================================
   SIDEBAR
   ---------------------------------------------------------------------------
   The identity column: who you are, where to go, how to reach you. Fixed on
   desktop, a collapsing bar on mobile.

   Why a sidebar and not a top bar across the page: your name, role and links
   stay on screen the whole time a reader is looking at a project. With a top
   bar they scroll away, and the reader has to remember whose work they are
   reading.

   The nav items are NUMBERED. That is a deliberate signal: it says the pages
   are a sequence meant to be read in order, which is what you want a recruiter
   to do.
   =========================================================================== */

const NAV: { to: string; label: string; key?: keyof typeof site.pages }[] = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About', key: 'about' },
  { to: '/projects', label: 'Projects', key: 'projects' },
  { to: '/evidence', label: 'Evidence', key: 'evidence' },
  { to: '/contact', label: 'Contact', key: 'contact' },
]

const STORAGE_KEY = 'portfolio-theme'

/** Reads the saved choice. try/catch because private browsing can throw on
 *  localStorage, which would otherwise take the whole page down. */
function readSavedTheme(): string {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved && PRESETS[saved]) return saved
  } catch {
    /* ignore */
  }
  return ACTIVE_PRESET
}

export function Sidebar() {
  const [open, setOpen] = useState(false)
  /* Passing the function, not calling it: React runs it once for the initial
     value. Reading storage in an effect and then calling setState would render
     the wrong theme first and cause a visible flash. */
  const [themeKey, setThemeKey] = useState<string>(readSavedTheme)

  const items = NAV.filter((i) => !i.key || site.pages[i.key])

  /* A genuine use for an effect: pushing React state out to the document. */
  useEffect(() => {
    applyTheme(themeKey)
  }, [themeKey])

  /* Escape closes the mobile menu -- the only way out for a keyboard user. */
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  function toggleTheme() {
    if (!ALTERNATE_PRESET) return
    const next = themeKey === ACTIVE_PRESET ? ALTERNATE_PRESET : ACTIVE_PRESET
    setThemeKey(next)
    try {
      localStorage.setItem(STORAGE_KEY, next)
    } catch {
      /* ignore */
    }
  }

  const isAlternate = themeKey !== ACTIVE_PRESET

  /* Taking a callback here closes the mobile menu from the click that caused
     the navigation, rather than from an effect watching the path. Same result,
     one render instead of two. */
  const navList = (onNavigate?: () => void) => (
    <nav aria-label="Pages" className="flex flex-col gap-0.5">
      {items.map((item, i) => (
        <NavLink
          key={item.to}
          to={item.to}
          end={item.to === '/'}
          onClick={onNavigate}
          className={({ isActive }) =>
            [
              'group flex items-center gap-3 rounded-[var(--radius)] px-3 py-2.5 transition-colors',
              isActive
                ? 'bg-brand-soft text-brand'
                : 'text-ink-muted hover:bg-surface-2 hover:text-ink',
            ].join(' ')
          }
        >
          {({ isActive }) => (
            <>
              <span
                aria-hidden="true"
                className={`font-mono text-[0.6875rem] tracking-widest ${
                  isActive ? 'text-brand' : 'text-ink-faint'
                }`}
              >
                {String(i + 1).padStart(2, '0')}
              </span>
              <span className="font-display text-[0.95rem] font-medium">{item.label}</span>
              {/* the active marker is a bar, not only a colour: WCAG asks that
                  colour is never the only way information is conveyed */}
              <span
                aria-hidden="true"
                className={`ml-auto h-4 w-0.5 rounded-full transition-opacity ${
                  isActive ? 'bg-brand opacity-100' : 'opacity-0'
                }`}
              />
            </>
          )}
        </NavLink>
      ))}
    </nav>
  )

  const identity = (
    <div>
      <RouterLink to="/" className="flex items-center gap-3.5">
        {profile.avatar && (
          <img
            src={profile.avatar}
            alt={profile.name}
            width={56}
            height={56}
            className="h-14 w-14 shrink-0 rounded-[var(--radius)] border border-border object-cover"
          />
        )}
        <div className="min-w-0">
          <p className="font-display text-lg leading-tight font-semibold text-ink">{profile.name}</p>
          <p className="mt-0.5 text-[0.8125rem] leading-snug text-ink-muted">{profile.headline}</p>
        </div>
      </RouterLink>

      <p className="mt-4 flex items-center gap-1.5 text-xs text-ink-faint">
        <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
        {profile.location}
      </p>

      {profile.availability && (
        <p className="mt-3 flex items-start gap-2 rounded-[var(--radius)] bg-brand-soft px-2.5 py-2 text-xs leading-relaxed text-brand">
          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" aria-hidden="true" />
          {/* whitespace-pre-line: a newline in the availability string becomes a
              real line break. The sidebar is narrow, so a long single sentence
              wraps in an ugly place -- this lets you choose where it breaks. */}
          <span className="whitespace-pre-line">{profile.availability}</span>
        </p>
      )}
    </div>
  )

  return (
    <>
      {/* First in the tab order, invisible until focused. */}
      <a
        href="#main"
        className="sr-only-focusable focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[80] focus:h-auto focus:w-auto focus:rounded-[var(--radius)] focus:bg-brand focus:px-4 focus:py-2 focus:font-medium focus:text-brand-ink focus:[clip-path:none]"
      >
        Skip to content
      </a>

      {/* ---------- mobile bar ---------- */}
      <header className="sticky top-0 z-50 border-b border-border bg-bg/90 backdrop-blur-md lg:hidden">
        <div className="flex h-14 items-center justify-between gap-3 px-4">
          <RouterLink to="/" className="font-display font-semibold tracking-tight">
            {profile.name}
          </RouterLink>
          <div className="flex items-center gap-2">
            {ALTERNATE_PRESET && (
              <button
                type="button"
                onClick={toggleTheme}
                aria-label={isAlternate ? 'Switch to dark theme' : 'Switch to light theme'}
                className="inline-flex h-9 w-9 items-center justify-center rounded-[var(--radius)] border border-border text-ink-muted"
              >
                {isAlternate ? (
                  <Moon className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <Sun className="h-4 w-4" aria-hidden="true" />
                )}
              </button>
            )}
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? 'Close menu' : 'Open menu'}
              className="inline-flex h-9 w-9 items-center justify-center rounded-[var(--radius)] border border-border text-ink-muted"
            >
              {open ? <X className="h-4 w-4" aria-hidden="true" /> : <Menu className="h-4 w-4" aria-hidden="true" />}
            </button>
          </div>
        </div>
        {open && (
          <div id="mobile-menu" className="border-t border-border bg-bg px-4 py-4">
            {identity}
            <div className="mt-5">{navList(() => setOpen(false))}</div>
            <div className="mt-5 flex flex-wrap gap-2 border-t border-border pt-4">
              {profile.links.map((l) => (
                <LinkIcon key={l.href} link={l} />
              ))}
            </div>
          </div>
        )}
      </header>

      {/* ---------- desktop sidebar ---------- */}
      <aside className="fixed top-0 left-0 z-40 hidden h-screen w-[19rem] flex-col justify-between border-r border-border bg-surface p-7 lg:flex">
        <div>
          {identity}
          <div className="mt-8">{navList()}</div>
        </div>

        <div>
          <div className="flex flex-wrap gap-2">
            {profile.links.map((l) => (
              <LinkIcon key={l.href} link={l} />
            ))}
            <LinkIcon link={{ label: 'Email', href: `mailto:${profile.email}`, kind: 'email' }} />
          </div>

          {ALTERNATE_PRESET && (
            <button
              type="button"
              onClick={toggleTheme}
              className="mt-4 inline-flex items-center gap-2 rounded-[var(--radius)] border border-border px-3 py-2 text-xs text-ink-muted transition-colors hover:border-brand hover:text-brand"
            >
              {isAlternate ? (
                <Moon className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <Sun className="h-3.5 w-3.5" aria-hidden="true" />
              )}
              {isAlternate ? 'Dark theme' : 'Light theme'}
            </button>
          )}
        </div>
      </aside>
    </>
  )
}
