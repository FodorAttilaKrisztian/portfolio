import { useEffect, useId, useRef, useState } from 'react'

/* ===========================================================================
   ARCHITECTURE DIAGRAM
   ---------------------------------------------------------------------------
   Renders a Mermaid definition as a diagram.

   Why this instead of exporting a PNG from a drawing tool: the diagram is
   text, so it lives in your content file, you can edit one box without
   redrawing anything, and Git shows a readable diff when you change it. It
   also follows the theme, so it does not become a white rectangle when you
   switch to dark.

   Use it for the SYSTEM SHAPE -- what talks to what. Keep the graphical
   abstract for the story of the project. They are different jobs, and a
   diagram with twenty boxes communicates less than one with five.

   Mermaid is about a megabyte, so it is loaded on demand. A page with no
   diagram never downloads it.

   ACCESSIBILITY: a diagram is an image, and an SVG full of <text> nodes is
   noise to a screen reader. The rendered output is therefore hidden from
   assistive technology and the `alt` text carries the meaning -- which is why
   `alt` is required here.
   =========================================================================== */

interface ArchitectureProps {
  /** Mermaid source, e.g. `flowchart LR\n  A["Input"] --> B["Model"]`. */
  definition: string
  /** Describe the flow in one or two sentences. Required: this is what a
   *  screen reader reads instead of the diagram. */
  alt: string
  caption?: string
}

export function Architecture({ definition, alt, caption }: ArchitectureProps) {
  const [svg, setSvg] = useState<string | null>(null)
  const [failed, setFailed] = useState(false)
  const hostRef = useRef<HTMLDivElement>(null)
  // useId gives a stable unique id; Mermaid needs one per diagram on the page.
  const rawId = useId()
  const id = `mermaid${rawId.replace(/[^a-zA-Z0-9]/g, '')}`

  useEffect(() => {
    let cancelled = false

    async function render() {
      try {
        const { default: mermaid } = await import('mermaid')

        // Read the live theme variables so the diagram matches the site and
        // follows the light/dark toggle.
        const css = getComputedStyle(document.documentElement)
        const v = (name: string, fallback: string) => css.getPropertyValue(name).trim() || fallback

        mermaid.initialize({
          startOnLoad: false,
          // Mermaid can be told to render arbitrary HTML in labels; 'strict'
          // turns that off. Our definitions are trusted, but this costs nothing.
          securityLevel: 'strict',
          fontFamily: v('--font-sans', 'sans-serif'),
          theme: 'base',
          themeVariables: {
            background: v('--surface', '#141416'),
            primaryColor: v('--surface-2', '#1e1e21'),
            primaryTextColor: v('--ink', '#ededee'),
            primaryBorderColor: v('--border', '#26262a'),
            lineColor: v('--ink-faint', '#71717a'),
            secondaryColor: v('--brand-soft', '#2a1d0e'),
            tertiaryColor: v('--surface', '#141416'),
            fontSize: '13px',
          },
        })

        const { svg: out } = await mermaid.render(id, definition)
        if (!cancelled) setSvg(out)
      } catch {
        if (!cancelled) setFailed(true)
      }
    }

    render()
    return () => {
      cancelled = true
    }
    // Re-render when the definition changes. The theme is read at render time;
    // switching theme re-mounts the page, which re-runs this.
  }, [definition, id])

  return (
    <figure className="overflow-hidden rounded-[var(--radius)] border border-border bg-surface">
      {failed ? (
        /* If Mermaid fails, show the definition as text. It is readable, and a
           broken diagram should never become a blank space. */
        <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed text-ink-muted">{definition}</pre>
      ) : (
        <div
          ref={hostRef}
          /* The meaning is in `alt` below; the SVG itself would be read out as a
             stream of disconnected words. */
          aria-hidden="true"
          className="flex min-h-32 items-center justify-center overflow-x-auto p-5 [&_svg]:h-auto [&_svg]:max-w-full"
          dangerouslySetInnerHTML={svg ? { __html: svg } : undefined}
        >
          {svg ? undefined : <span className="font-mono text-xs text-ink-faint">loading diagram...</span>}
        </div>
      )}

      {/* The text alternative, available to everyone. Visually it reads as the
          caption, which is also the clearest place for it. */}
      <figcaption className="border-t border-border px-4 py-3 text-sm leading-relaxed text-ink-muted">
        {caption ?? alt}
      </figcaption>
    </figure>
  )
}
