// A grid of pixels, two in each terminal cell, and the drawing tools of the scenes.

export type Rgb = readonly [number, number, number]
/** One emoji as pixels: `rgb` has three numbers for each pixel; `isOn` tells which ones to paint. */
export type Sprite = { size: number; rgb: Uint8Array; isOn: Uint8Array }

const DEFAULT_COLOR = 0x01000000
const UPPER_HALF = 0x2580
// Fewer colors on screen: a Raster shows 1024 different pairs at once.
const COLOR_STEP = 8

export const { sin, cos, abs, floor, round, PI, max, min, hypot } = Math
export const mod = (a: number, n: number): number => ((a % n) + n) % n
/** A stable number from 0 to 1 for a seed. */
export const noise = (seed: number): number => {
  const v = sin(seed * 127.1 + 11.7) * 43758.5453
  return v - floor(v)
}
export const hex = (color: string): Rgb => {
  const n = Number.parseInt(color.slice(1), 16)
  return [n >> 16, (n >> 8) & 255, n & 255]
}
export const mix = (a: Rgb, b: Rgb, t: number): Rgb => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]
const packColor = ([r, g, b]: Rgb, colorStep: number): number => {
  const step = (v: number) => min(255, max(0, round(v / colorStep) * colorStep))
  return (step(r) << 16) | (step(g) << 8) | step(b)
}

export type Cell = { char: string; color?: Rgb; back?: Rgb }

// The engine has `toBase64` on every Uint8Array; the TypeScript library does not list it yet.
const toBase64 = (bytes: Uint8Array): string => (bytes as Uint8Array & { toBase64(): string }).toBase64()

/** The `cells` of a Raster. A character must be one column wide. One row can have each color: `colorStep` 1. */
export const encodeCells = (cells: readonly Cell[], colorStep = COLOR_STEP): string => {
  const words = new Uint32Array(cells.length * 3)
  cells.forEach(({ char, color, back }, i) => {
    words[i * 3] = char.codePointAt(0) ?? 32
    words[i * 3 + 1] = color ? packColor(color, colorStep) : DEFAULT_COLOR
    words[i * 3 + 2] = back ? packColor(back, colorStep) : DEFAULT_COLOR
  })
  return toBase64(new Uint8Array(words.buffer))
}

export class Canvas {
  readonly pixels: Float32Array
  constructor(readonly width: number, readonly height: number) {
    this.pixels = new Float32Array(width * height * 3)
  }

  set(x0: number, y0: number, color: Rgb, alpha = 1): void {
    const x = round(x0)
    const y = round(y0)
    if (x < 0 || y < 0 || x >= this.width || y >= this.height) return
    const at = (y * this.width + x) * 3
    for (const k of [0, 1, 2] as const) {
      const old = this.pixels[at + k] ?? 0
      this.pixels[at + k] = old + (color[k] - old) * min(1, alpha)
    }
  }

  get(x: number, y: number): Rgb {
    const at = (y * this.width + x) * 3
    return [this.pixels[at] ?? 0, this.pixels[at + 1] ?? 0, this.pixels[at + 2] ?? 0]
  }

  rect(x: number, y: number, [w, h]: readonly [number, number], color: Rgb, alpha = 1): void {
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) this.set(x + i, y + j, color, alpha)
  }

  disc(x: number, y: number, r: number, color: Rgb): void {
    const reach = Math.ceil(r) + 1
    for (let j = -reach; j <= reach; j++) {
      for (let i = -reach; i <= reach; i++) this.set(x + i, y + j, color, max(0, r + 0.6 - hypot(i, j)))
    }
  }

  sprite({ size, rgb, isOn }: Sprite, x: number, y: number, { isFlipped = false, turn = 0 } = {}): void {
    const middle = (size - 1) / 2
    for (let j = 0; j < size; j++) {
      for (let i = 0; i < size; i++) {
        const u = round(middle + (i - middle) * cos(turn) + (j - middle) * sin(turn))
        const v = round(middle - (i - middle) * sin(turn) + (j - middle) * cos(turn))
        if (u < 0 || v < 0 || u >= size || v >= size) continue
        const at = v * size + (isFlipped ? size - 1 - u : u)
        if (isOn[at]) this.set(x + i, y + j, [rgb[at * 3] ?? 0, rgb[at * 3 + 1] ?? 0, rgb[at * 3 + 2] ?? 0])
      }
    }
  }

  /** Two rows of pixels in each row of cells. */
  cells(): Cell[] {
    return Array.from({ length: (this.width * this.height) / 2 }, (_, i) => {
      const x = i % this.width
      const y = floor(i / this.width) * 2
      return { char: String.fromCodePoint(UPPER_HALF), color: this.get(x, y), back: this.get(x, y + 1) }
    })
  }
}

// sprites.json: for each emoji the 12-pixel image, then the 8-pixel one. Each is a palette of
// 15 colors, then one half byte for each pixel: 0 is clear, n is color n - 1.
const PALETTE_BYTES = 45
export const LARGE = 12
export const SMALL = 8
const fromBase64 = (text: string): Uint8Array => (Uint8Array as unknown as { fromBase64(text: string): Uint8Array }).fromBase64(text)

export const readSprite = (packed: string, size: typeof LARGE | typeof SMALL): Sprite => {
  const bytes = fromBase64(packed)
  const start = size === LARGE ? 0 : PALETTE_BYTES + (LARGE * LARGE) / 2
  const rgb = new Uint8Array(size * size * 3)
  const isOn = new Uint8Array(size * size)
  for (let i = 0; i < size * size; i++) {
    const pair = bytes[start + PALETTE_BYTES + (i >> 1)] ?? 0
    const color = i % 2 === 0 ? pair >> 4 : pair & 15
    if (color === 0) continue
    isOn[i] = 1
    for (const k of [0, 1, 2]) rgb[i * 3 + k] = bytes[start + (color - 1) * 3 + k] ?? 0
  }
  return { size, rgb, isOn }
}
