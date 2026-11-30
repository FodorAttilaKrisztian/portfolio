import { existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'
import { profile, projects } from '../content'
import type { Figure } from '../content/types'

/* ===========================================================================
   IMAGE TESTS
   ---------------------------------------------------------------------------
   These read the actual files in public/, which the other test files cannot do
   because they run against a fake browser. Vitest itself runs in Node, so here
   we can open the images and check them.

   Why this file exists: declaring the wrong width and height does NOT produce
   a broken image. The picture loads fine, and then gets letterboxed inside a
   box of the wrong shape -- which on a white figure looks like an empty panel.
   It is the kind of fault you only notice by looking, so it is worth a test.
   =========================================================================== */

const PUBLIC = join(process.cwd(), 'public')

/** Reads pixel dimensions from a PNG header or an SVG's width/height. */
function readSize(file: string): { w: number; h: number } | null {
  const buf = readFileSync(file)

  // PNG: an 8-byte signature, then the IHDR chunk with width and height as
  // big-endian 32-bit integers at offsets 16 and 20.
  if (buf.length > 24 && buf[0] === 0x89 && buf[1] === 0x50) {
    return { w: buf.readUInt32BE(16), h: buf.readUInt32BE(20) }
  }

  // JPEG: walk the segment markers looking for a start-of-frame
  // (0xFFC0-0xFFCF, excluding DHT 0xC4, JPG 0xC8 and DAC 0xCC), which carries
  // the image size.
  if (buf.length > 4 && buf[0] === 0xff && buf[1] === 0xd8) {
    let i = 2
    while (i < buf.length - 9) {
      if (buf[i] !== 0xff) {
        i++
        continue
      }
      const marker = buf[i + 1]
      if (marker >= 0xc0 && marker <= 0xcf && marker !== 0xc4 && marker !== 0xc8 && marker !== 0xcc) {
        return { h: buf.readUInt16BE(i + 5), w: buf.readUInt16BE(i + 7) }
      }
      i += 2 + buf.readUInt16BE(i + 2)
    }
  }

  // JPEG: walk the segment markers to find a start-of-frame (0xFFC0-0xFFCF,
  // excluding the restart and define-huffman markers), which carries the size.
  if (buf.length > 4 && buf[0] === 0xff && buf[1] === 0xd8) {
    let i = 2
    while (i < buf.length - 9) {
      if (buf[i] !== 0xff) {
        i++
        continue
      }
      const marker = buf[i + 1]
      if (marker >= 0xc0 && marker <= 0xcf && marker !== 0xc4 && marker !== 0xc8 && marker !== 0xcc) {
        return { h: buf.readUInt16BE(i + 5), w: buf.readUInt16BE(i + 7) }
      }
      i += 2 + buf.readUInt16BE(i + 2)
    }
  }

  // SVG: read the width and height attributes on the root element.
  const head = buf.subarray(0, 1200).toString('utf8')
  const w = head.match(/\bwidth="([0-9.]+)"/)
  const h = head.match(/\bheight="([0-9.]+)"/)
  if (w && h) return { w: Number(w[1]), h: Number(h[1]) }

  // Anything else (JPEG, WebP): not parsed here.
  return null
}

function figuresOf(): { slug: string; label: string; figure: Figure }[] {
  const out: { slug: string; label: string; figure: Figure }[] = []
  for (const p of projects) {
    if (p.graphicalAbstract) {
      out.push({ slug: p.slug, label: 'graphical abstract', figure: p.graphicalAbstract })
    }
    if (p.cardFigure) {
      out.push({ slug: p.slug, label: 'card figure', figure: p.cardFigure })
    }
    if (p.cardFigure) {
      out.push({ slug: p.slug, label: 'card figure', figure: p.cardFigure })
    }
    for (const [i, f] of (p.figures ?? []).entries()) {
      out.push({ slug: p.slug, label: `figure ${i + 1}`, figure: f })
    }
  }
  return out
}

describe('every figure file', () => {
  const figures = figuresOf()

  it('exists on disk at the path the content gives', () => {
    for (const { slug, label, figure } of figures) {
      const file = join(PUBLIC, figure.src)
      expect(
        existsSync(file),
        `${slug} (${label}): no file at public${figure.src}. Paths start from / and are case-sensitive on a deployed server.`,
      ).toBe(true)
    }
  })

  it('has declared dimensions that match the real file', () => {
    for (const { slug, label, figure } of figures) {
      if (figure.width === undefined && figure.height === undefined) continue
      const size = readSize(join(PUBLIC, figure.src))
      if (!size) continue // format not parsed here
      expect(
        figure.width,
        `${slug} (${label}): declared width ${figure.width} but the file is ${size.w}px. The box would be the wrong shape and the image would be letterboxed.`,
      ).toBe(size.w)
      expect(
        figure.height,
        `${slug} (${label}): declared height ${figure.height} but the file is ${size.h}px.`,
      ).toBe(size.h)
    }
  })

  it('is large enough to read when shrunk (CK-24)', () => {
    // Elsevier's stated minimum for a graphical abstract is 1328 x 531.
    // Meeting it means the same file can go into a paper submission.
    for (const { slug, label, figure } of figures) {
      if (label !== 'graphical abstract') continue
      const size = readSize(join(PUBLIC, figure.src))
      if (!size) continue
      expect(
        size.w,
        `${slug}: graphical abstract is ${size.w}px wide; the publication minimum is 1328px.`,
      ).toBeGreaterThanOrEqual(1328)
    }
  })

  it('is not so heavy that it slows the page (CK-31)', () => {
    for (const { slug, label, figure } of figures) {
      const bytes = readFileSync(join(PUBLIC, figure.src)).length
      expect(
        bytes,
        `${slug} (${label}) is ${Math.round(bytes / 1024)} KB. Compress it -- over 800 KB will hurt your load time on a phone.`,
      ).toBeLessThan(800 * 1024)
    }
  })
})

describe('the avatar', () => {
  it('exists and is square', () => {
    if (!profile.avatar) return
    const file = join(PUBLIC, profile.avatar)
    expect(existsSync(file), `No avatar at public${profile.avatar}`).toBe(true)

    const size = readSize(file)
    if (!size) return
    // The sidebar renders it in a square box, so anything far from 1:1 gets
    // cropped unpredictably by object-cover.
    const ratio = size.w / size.h
    expect(
      Math.abs(ratio - 1) < 0.05,
      `Avatar is ${size.w}x${size.h} (ratio ${ratio.toFixed(2)}). Crop it square, or it will be cropped for you.`,
    ).toBe(true)
  })
})
