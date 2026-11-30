import { Check, Copy } from 'lucide-react'
import { useEffect, useState } from 'react'

/* ===========================================================================
   CODE BLOCK
   ---------------------------------------------------------------------------
   Syntax-highlighted code, using Shiki.

   Show the INTERESTING part, not boilerplate. Ten lines containing a real
   decision are worth more than a whole file. If a reader has to scroll your
   code sample, it is the wrong sample.

   WHY THIS FILE LOOKS MORE COMPLICATED THAN `import { codeToHtml } from 'shiki'`
   ---------------------------------------------------------------------------
   The convenient one-line import pulls in a TextMate grammar for EVERY
   language Shiki supports. Measured on this project, that added about 10 MB to
   the build output across 300-odd chunks, including grammars for Emacs Lisp,
   C++ and Wolfram that a portfolio will never use.

   Using the fine-grained API instead -- `shiki/core` plus an explicit list of
   grammars -- cuts it to the handful below. The build output is what you drag
   onto a host, so this is worth the extra fifteen lines.

   TO ADD A LANGUAGE: add it to LANGS, and add a matching dynamic import to
   `loadHighlighter`. Both, or it falls back to plain text.
   =========================================================================== */

const LANGS = ['python', 'typescript', 'javascript', 'bash', 'sql', 'yaml', 'json'] as const

/* Created once and shared. Without the module-level cache, every code block on
   a page would build its own highlighter. */
let highlighterPromise: Promise<{
  codeToHtml: (code: string, options: { lang: string; theme: string }) => string
}> | null = null

function loadHighlighter() {
  if (highlighterPromise) return highlighterPromise

  highlighterPromise = (async () => {
    const [{ createHighlighterCore }, { createJavaScriptRegexEngine }] = await Promise.all([
      import('shiki/core'),
      // The JavaScript regex engine instead of the Oniguruma one: it avoids
      // shipping a 200 kB WebAssembly binary, and it handles all the grammars
      // listed above.
      import('shiki/engine/javascript'),
    ])

    return createHighlighterCore({
      themes: [import('@shikijs/themes/github-dark-default')],
      langs: [
        import('@shikijs/langs/python'),
        import('@shikijs/langs/typescript'),
        import('@shikijs/langs/javascript'),
        import('@shikijs/langs/bash'),
        import('@shikijs/langs/sql'),
        import('@shikijs/langs/yaml'),
        import('@shikijs/langs/json'),
      ],
      engine: createJavaScriptRegexEngine(),
    })
  })()

  return highlighterPromise
}

interface CodeBlockProps {
  code: string
  /** One of LANGS. Anything else renders as plain text. */
  language: string
  /** Say what the reader should notice. Without this, a code block is wallpaper. */
  caption?: string
}

export function CodeBlock({ code, language, caption }: CodeBlockProps) {
  const [html, setHtml] = useState<string | null>(null)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    let cancelled = false
    async function highlight() {
      if (!(LANGS as readonly string[]).includes(language)) return
      try {
        const hl = await loadHighlighter()
        if (cancelled) return
        setHtml(hl.codeToHtml(code, { lang: language, theme: 'github-dark-default' }))
      } catch {
        /* leave html null; the plain fallback below is shown instead */
      }
    }
    highlight()
    return () => {
      cancelled = true
    }
  }, [code, language])

  async function copy() {
    try {
      await navigator.clipboard.writeText(code)
      setCopied(true)
      setTimeout(() => setCopied(false), 1600)
    } catch {
      /* clipboard blocked by the browser; nothing useful to do */
    }
  }

  return (
    <figure className="overflow-hidden rounded-[var(--radius)] border border-border bg-surface">
      <div className="flex items-center justify-between gap-3 border-b border-border bg-surface-2 px-4 py-2">
        <span className="label">{language}</span>
        <button
          type="button"
          onClick={copy}
          className="inline-flex items-center gap-1.5 rounded px-2 py-1 font-mono text-[0.6875rem] text-ink-muted transition-colors hover:text-brand"
        >
          {copied ? (
            <>
              <Check className="h-3 w-3" aria-hidden="true" />
              copied
            </>
          ) : (
            <>
              <Copy className="h-3 w-3" aria-hidden="true" />
              copy
            </>
          )}
          <span className="sr-only-focusable">code to clipboard</span>
        </button>
      </div>

      {html ? (
        /* Shiki's output is generated from your own content file, not from
           anything a visitor can supply, so inserting it is safe here. */
        <div
          className="overflow-x-auto p-4 text-[0.8125rem] leading-relaxed [&_pre]:!bg-transparent"
          dangerouslySetInnerHTML={{ __html: html }}
        />
      ) : (
        /* Shown until the highlighter arrives, and permanently if it fails or
           the language is not in LANGS. The code is readable either way. */
        <pre className="overflow-x-auto p-4 font-mono text-[0.8125rem] leading-relaxed text-ink-muted">
          <code>{code}</code>
        </pre>
      )}

      {caption && (
        <figcaption className="border-t border-border px-4 py-3 text-sm leading-relaxed text-ink-muted">
          {caption}
        </figcaption>
      )}
    </figure>
  )
}
