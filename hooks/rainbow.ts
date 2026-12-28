import { themeAt } from './themes'
import type { Style } from './themes'

// The moving colors of the status line, painted inside Claude Code at each beat.

type Rgb = readonly [number, number, number]

const RAINBOW_CHARS = 40
const WAVE_CHARS = 32
const SHIFT_CHARS_PER_SEC = 5
const BREATH_SECS = 4
// A soft rainbow: the hue moves along the row and the lightness breathes.
const SATURATION = 0.78
const LIGHTNESS = 0.68
const BREATH_LIGHTNESS = 0.1

const RESET = '\u001b[0m'
const TOKENS = /\u001b\[[0-9;]*m|[^]/gu

const channel = (hex: string, at: number) => Number.parseInt(hex.slice(at, at + 2), 16)
const toRgb = (hex: string): Rgb => [channel(hex, 1), channel(hex, 3), channel(hex, 5)]
const mixRgb = (a: Rgb, b: Rgb, t: number): Rgb => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]

/** 0 -> 1 -> 0 over one `period`, smooth at both ends. */
const swing = (x: number, period: number) => (1 - Math.cos((2 * Math.PI * x) / period)) / 2

/** HSL to RGB: `hue` in turns (it wraps), the others from 0 to 1. */
const hslToRgb = (hue: number, saturation: number, lightness: number): Rgb => {
  const reach = saturation * Math.min(lightness, 1 - lightness)
  const at = (offset: number) => {
    const k = (((offset + hue * 12) % 12) + 12) % 12
    return 255 * (lightness - reach * Math.max(-1, Math.min(k - 3, 9 - k, 1)))
  }
  return [at(0), at(8), at(4)]
}

/** The color of one character. `position` counts characters, moving ones included. */
export const colorAt = (style: Style, theme: number, position: number, epochSec: number): Rgb => {
  switch (style) {
    case 'rainbow':
      return hslToRgb(position / RAINBOW_CHARS, SATURATION, LIGHTNESS + BREATH_LIGHTNESS * swing(epochSec, BREATH_SECS))
    case 'accent': {
      const [a, b] = themeAt(theme).accent
      return mixRgb(toRgb(a), toRgb(b), swing(position, WAVE_CHARS))
    }
  }
}

/**
 * Paint each character that has no color yet; colored text keeps its color. Emoji are
 * painted too: some terminals draw them in one color.
 */
export const animate = (text: string, theme: number, epochSec: number, style: Style): string => {
  let position = epochSec * SHIFT_CHARS_PER_SEC
  let isFixed = false
  let out = ''
  for (const [token] of text.matchAll(TOKENS)) {
    if (token.length > 1 && token.startsWith('\u001b')) {
      isFixed = token !== RESET
      out += token
      continue
    }
    const isPlain = isFixed || token === '\n' || token === ' '
    const color = colorAt(style, theme, position++, epochSec).map(Math.round).join(';')
    out += isPlain ? token : `\u001b[38;2;${color}m${token}${RESET}`
  }
  return out
}
