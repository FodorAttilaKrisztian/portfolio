import {
  BookOpen,
  Boxes,
  Database,
  ExternalLink,
  FileText,
  Globe,
  GraduationCap,
  Mail,
  Notebook,
  Presentation,
  Video,
} from 'lucide-react'
import type { Link } from '../content/types'
import { GithubIcon, LinkedinIcon } from './BrandIcons'

/* ===========================================================================
   LINKS
   ---------------------------------------------------------------------------
   The icon comes from `kind`, so adding a link never means editing a component.

   SECURITY: every external link gets rel="noreferrer noopener". Without
   `noopener` the page you link to can reach back into yours through
   window.opener, so this is not optional.
   =========================================================================== */

function iconFor(kind: Link['kind'], className: string) {
  switch (kind) {
    case 'github':
      return <GithubIcon className={className} />
    case 'linkedin':
      return <LinkedinIcon className={className} />
    case 'demo':
      return <ExternalLink className={className} aria-hidden="true" />
    case 'paper':
      return <FileText className={className} aria-hidden="true" />
    case 'notebook':
      return <Notebook className={className} aria-hidden="true" />
    case 'slides':
      return <Presentation className={className} aria-hidden="true" />
    case 'video':
      return <Video className={className} aria-hidden="true" />
    case 'dataset':
      return <Database className={className} aria-hidden="true" />
    case 'model':
      return <Boxes className={className} aria-hidden="true" />
    case 'email':
      return <Mail className={className} aria-hidden="true" />
    case 'cv':
      return <BookOpen className={className} aria-hidden="true" />
    case 'scholar':
      return <GraduationCap className={className} aria-hidden="true" />
    case 'website':
      return <Globe className={className} aria-hidden="true" />
    default:
      return <ExternalLink className={className} aria-hidden="true" />
  }
}

/** True for links that should open in the same tab: files on your own site and
 *  mail links. Everything else is external. */
function isLocal(href: string, kind: Link['kind']): boolean {
  return href.startsWith('/') || href.startsWith('mailto:') || kind === 'email'
}

function resolve(link: Link): string {
  if (link.kind === 'email' && !link.href.startsWith('mailto:')) return `mailto:${link.href}`
  return link.href
}

export function LinkPill({ link, variant = 'outline' }: { link: Link; variant?: 'solid' | 'outline' | 'bare' }) {
  const href = resolve(link)
  const local = isLocal(href, link.kind)

  const base =
    'inline-flex items-center gap-2 rounded-[var(--radius)] text-sm font-medium transition-colors'
  const styles = {
    solid: 'bg-brand text-brand-ink px-4 py-2.5 hover:opacity-90',
    outline: 'border border-border bg-surface text-ink px-4 py-2.5 hover:border-brand hover:text-brand',
    bare: 'text-ink-muted hover:text-brand',
  }[variant]

  return (
    <a
      href={href}
      className={`${base} ${styles}`}
      target={local ? undefined : '_blank'}
      rel={local ? undefined : 'noreferrer noopener'}
    >
      {iconFor(link.kind, 'h-4 w-4 shrink-0')}
      <span>{link.label}</span>
    </a>
  )
}

/** Icon-only, for the sidebar and footer. The label survives for screen
 *  readers via aria-label. */
export function LinkIcon({ link }: { link: Link }) {
  const href = resolve(link)
  const local = isLocal(href, link.kind)
  return (
    <a
      href={href}
      aria-label={link.label}
      title={link.label}
      target={local ? undefined : '_blank'}
      rel={local ? undefined : 'noreferrer noopener'}
      className="inline-flex h-9 w-9 items-center justify-center rounded-[var(--radius)] border border-border text-ink-muted transition-colors hover:border-brand hover:text-brand"
    >
      {iconFor(link.kind, 'h-4 w-4')}
    </a>
  )
}
