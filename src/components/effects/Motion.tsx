import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { useEffect, useState, type ReactNode } from 'react'
import { useLocation } from 'react-router-dom'
import { effects } from '../../content/effects'

/* ===========================================================================
   PAGE TRANSITION
   ---------------------------------------------------------------------------
   Fades and lifts each page as you navigate between them.

   `AnimatePresence` with `mode="wait"` lets the outgoing page finish leaving
   before the next one enters. Without `mode="wait"` the two overlap, which on
   a full page looks like a glitch rather than a transition.

   The key is the pathname, which is what tells React this is a different page
   and not the same one re-rendering.

   Keep the duration short. Anything over about 0.4 s and the site stops
   feeling responsive -- a transition is meant to explain that something
   changed, not to perform.
   =========================================================================== */

export function PageTransition({ children }: { children: ReactNode }) {
  const { pathname } = useLocation()
  const reduce = useReducedMotion()

  if (!effects.transitions.enabled || reduce) return <>{children}</>

  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={pathname}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -6 }}
        transition={{ duration: effects.transitions.durationS, ease: [0.22, 1, 0.36, 1] }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  )
}

/* ===========================================================================
   STAGGER
   ---------------------------------------------------------------------------
   Brings a list in one item at a time. Wrap the list in <Stagger> and each
   child in <StaggerItem>.

   Use it on short lists. Staggering twenty items means the last one arrives a
   second after the first, and the visitor is waiting on an animation to read
   the page.
   =========================================================================== */

export function Stagger({ children, className = '' }: { children: ReactNode; className?: string }) {
  const reduce = useReducedMotion()
  if (!effects.transitions.enabled || reduce) return <div className={className}>{children}</div>

  return (
    <motion.div
      className={className}
      initial="hidden"
      animate="shown"
      variants={{
        hidden: {},
        shown: { transition: { staggerChildren: effects.transitions.staggerS } },
      }}
    >
      {children}
    </motion.div>
  )
}

export function StaggerItem({ children }: { children: ReactNode }) {
  const reduce = useReducedMotion()
  if (!effects.transitions.enabled || reduce) return <>{children}</>

  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 12 },
        shown: { opacity: 1, y: 0 },
      }}
      transition={{ duration: effects.transitions.durationS, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

/* ===========================================================================
   TYPEWRITER
   ---------------------------------------------------------------------------
   Types text out one character at a time.

   Off by default in src/content/effects.ts, and worth a moment's thought
   before switching on: until it finishes, a visitor cannot read your role,
   which is the one thing the home page exists to tell them.

   If it is enabled, the full text is still present for a screen reader and
   for search engines via the sr-only span -- the animated copy is
   `aria-hidden`. Otherwise the page would announce your headline one letter
   at a time.
   =========================================================================== */

export function Typewriter({ text, className = '' }: { text: string; className?: string }) {
  const reduce = useReducedMotion()
  const active = effects.typewriter.enabled && !reduce
  const [shown, setShown] = useState(active ? 0 : text.length)

  useEffect(() => {
    if (!active) return
    const { speedMs, delayMs } = effects.typewriter
    let i = 0
    let timer: number

    const start = window.setTimeout(function tick() {
      i += 1
      setShown(i)
      if (i < text.length) timer = window.setTimeout(tick, speedMs)
    }, delayMs)

    return () => {
      window.clearTimeout(start)
      window.clearTimeout(timer)
    }
  }, [text, active])

  if (!active) return <span className={className}>{text}</span>

  return (
    <span className={className}>
      {/* the real text, for assistive technology and crawlers */}
      <span className="sr-only-focusable">{text}</span>
      <span aria-hidden="true">
        {text.slice(0, shown)}
        {shown < text.length && <span className="caret">|</span>}
      </span>
    </span>
  )
}
