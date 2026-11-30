import { useEffect, useRef, useState } from 'react'

/* ===========================================================================
   EQUATION
   ---------------------------------------------------------------------------
   Renders one LaTeX expression with KaTeX.

   Use it for the ONE equation that actually helps a reader understand what you
   did. An equation nobody needs is decoration, and the content schema will not
   let you add one without also writing a plain-language note explaining it.

   KaTeX is loaded on demand so its JavaScript and fonts are not downloaded by
   visitors reading a page with no maths on it.

   SECURITY: the markup from KaTeX is inserted with innerHTML, which is only
   safe because the input is your own content file, not anything a visitor can
   supply. `trust: false` and `strict` are set so a LaTeX command cannot inject
   a link or a script even if someone else edits your content.
   =========================================================================== */

interface EquationProps {
  /** LaTeX source, without surrounding dollar signs. */
  latex: string
  /** Plain-language explanation. Shown under the equation. */
  note?: string
  /** `true` centres it on its own line, `false` renders it inline. */
  display?: boolean
}

export function Equation({ latex, note, display = true }: EquationProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    let cancelled = false
    async function render() {
      try {
        const [{ default: katex }] = await Promise.all([
          import('katex'),
          import('katex/dist/katex.min.css'),
        ])
        if (cancelled || !ref.current) return
        katex.render(latex, ref.current, {
          displayMode: display,
          throwOnError: false,
          // Refuse \href, \url and \includegraphics: no LaTeX command can emit
          // a link or load a resource.
          trust: false,
          strict: 'ignore',
          output: 'htmlAndMathml',
        })
      } catch {
        if (!cancelled) setFailed(true)
      }
    }
    render()
    return () => {
      cancelled = true
    }
  }, [latex, display])

  return (
    <div className="rounded-[var(--radius)] border border-border bg-surface px-5 py-4">
      {/* If KaTeX fails to load, the raw LaTeX is still shown rather than an
          empty box -- a reader who knows LaTeX can still read it. */}
      {failed ? (
        <pre className="overflow-x-auto font-mono text-sm text-ink-muted">{latex}</pre>
      ) : (
        <div ref={ref} className="overflow-x-auto" />
      )}
      {note && <p className="mt-3 border-t border-border pt-3 text-sm leading-relaxed text-ink-muted">{note}</p>}
    </div>
  )
}
