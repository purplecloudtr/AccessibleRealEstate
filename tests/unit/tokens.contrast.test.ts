import { readFileSync } from 'node:fs'
import path from 'node:path'
import { describe, expect, it } from 'vitest'

/* Semantic token kontrast kontratı.
   Renkler bu teste kopyalanmaz; tokens.css her çalıştırmada diskten
   okunur. WCAG 2.2 formülü ham oran üzerinden uygulanır:
   round yok — 4.499, 4.5 eşiğini geçemez. */

const tokensPath = path.resolve(
  import.meta.dirname,
  '../../src/styles/tokens.css',
)
const css = readFileSync(tokensPath, 'utf8')

// --color-*: #rrggbb token'ları
const hexTokens = new Map<string, string>()
for (const match of css.matchAll(/--([a-z0-9-]+):\s*(#[0-9a-f]{6})\b/gi)) {
  hexTokens.set(match[1].toLowerCase(), match[2].toLowerCase())
}

// --x: var(--y) biçimindeki basit alias'lar (ör. --focus-ring-color)
const aliasTokens = new Map<string, string>()
for (const match of css.matchAll(
  /--([a-z0-9-]+):\s*var\(--([a-z0-9-]+)\)/gi,
)) {
  aliasTokens.set(match[1].toLowerCase(), match[2].toLowerCase())
}

function resolveToken(name: string): string {
  const key = name.toLowerCase()
  const hex = hexTokens.get(key)
  if (hex !== undefined) {
    return hex
  }
  const alias = aliasTokens.get(key)
  if (alias !== undefined) {
    return resolveToken(alias)
  }
  throw new Error(`tokens.css içinde --${key} bulunamadı`)
}

function hexToRgb(hex: string): [number, number, number] {
  const value = Number.parseInt(hex.slice(1), 16)
  return [(value >> 16) & 0xff, (value >> 8) & 0xff, value & 0xff]
}

function linearize(channelValue: number): number {
  const s = channelValue / 255
  return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4
}

function relativeLuminance(hex: string): number {
  const [r, g, b] = hexToRgb(hex)
  return (
    0.2126 * linearize(r) + 0.7152 * linearize(g) + 0.0722 * linearize(b)
  )
}

function contrastRatio(fgHex: string, bgHex: string): number {
  const lf = relativeLuminance(fgHex)
  const lb = relativeLuminance(bgHex)
  const lighter = Math.max(lf, lb)
  const darker = Math.min(lf, lb)
  return (lighter + 0.05) / (darker + 0.05)
}

function expectContrast(fg: string, bg: string, min: number) {
  const ratio = contrastRatio(resolveToken(fg), resolveToken(bg))
  expect(
    ratio,
    `${fg} / ${bg} kontrastı ${ratio.toFixed(2)}:1 ölçüldü; en az ${min}:1 gerekli`,
  ).toBeGreaterThanOrEqual(min)
}

/* Bilinçli olarak test edilmeyenler:
   - border-subtle: dekoratif ayraç; zorunlu 1.4.11 assertion yok.
   - border-strong: şu an yalnız disabled Button border'ında; inactive
     bileşen muafiyeti nedeniyle bu checkpoint'te 3:1 assertion yok.
   - disabled Button metni: inactive state; ayrı contrast assertion yok.
   - large-text-only 3:1 kategorisi kullanılmıyor; tüm text
     kontratları 4.5 hedefli. */

describe('A) current rendered usage', () => {
  describe('normal text — en az 4.5:1', () => {
    const pairs: Array<[string, string]> = [
      ['color-fg', 'color-bg'],
      ['color-fg', 'color-surface'],
      ['color-fg-muted', 'color-bg'],
      ['color-fg-muted', 'color-surface'],
      ['color-primary', 'color-bg'],
      ['color-primary', 'color-surface'],
      ['color-primary-fg', 'color-primary'],
      ['color-primary-fg', 'color-primary-hover'],
      ['color-primary-fg', 'color-error'],
      ['color-primary-fg', 'color-error-hover'],
      ['color-success', 'color-success-bg'],
      ['color-warning', 'color-warning-bg'],
      ['color-error', 'color-error-bg'],
      ['color-info', 'color-info-bg'],
      ['color-neutral', 'color-neutral-bg'],
    ]

    for (const [fg, bg] of pairs) {
      it(`${fg} / ${bg}`, () => {
        expectContrast(fg, bg, 4.5)
      })
    }
  })

  describe('non-text focus indicator — en az 3.0:1', () => {
    const pairs: Array<[string, string]> = [
      ['focus-ring-color', 'color-bg'],
      ['focus-ring-color', 'color-surface'],
    ]

    for (const [fg, bg] of pairs) {
      it(`${fg} / ${bg}`, () => {
        expectContrast(fg, bg, 3)
      })
    }
  })
})

describe('B) design-token contract', () => {
  describe('accent — normal metin izinli; şu an render edilmiyor — en az 4.5:1', () => {
    const pairs: Array<[string, string]> = [
      ['color-accent', 'color-bg'],
      ['color-accent', 'color-surface'],
      ['color-accent-hover', 'color-bg'],
    ]

    for (const [fg, bg] of pairs) {
      it(`${fg} / ${bg}`, () => {
        expectContrast(fg, bg, 4.5)
      })
    }
  })
})
