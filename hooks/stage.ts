import { LARGE, SMALL, Canvas, PI, abs, cos, floor, hex, max, min, mix, mod, noise, round, sin } from './canvas'
import type { Rgb, Sprite } from './canvas'

// What a scene draws with: a canvas, the moment, and the shapes that several scenes share.

export type Moment = {
  /** Seconds. */
  time: number
  /** How far the ground moved, in pixels. */
  distance: number
  /** 0 to 1, from the output speed. */
  speed: number
  isWorking: boolean
  /** How full the context is, 0 to 1. */
  fill: number
}
export type SpriteOf = (icon: string, size: typeof LARGE | typeof SMALL) => Sprite | undefined

// The scenes were drawn for this width; `x` moves their fixed parts to the real one.
const DRAWN_WIDTH = 116
const DRAWN_HEIGHT = 14
// Noto draws these from their left side; the hero walks to the right.
const FACES_LEFT: ReadonlySet<string> = new Set(
  '🐟🐬🐳🐉🐕🐩🛵🚜🦖🦕🦄🦜🏃🐝🐘🐔🐎🐖🐄🐃🐇🐁🐀🐢🐌🐊🦏🦛🐪🦙🦘🦥🦦🦨🦢🦩🐠🐡🦈🐋🚗🚕🚌🚓🚑🚒🚚🚲🚂🚴🦓🦒🐐🐏🐑🦌🐜🦆🐴🐓'.match(/./gu) ?? [],
)

export class Stage {
  readonly canvas: Canvas
  readonly spriteSize: typeof LARGE | typeof SMALL
  heroX = 0
  private swaps = 0

  constructor(readonly width: number, readonly height: number, readonly now: Moment, private readonly spriteOf: SpriteOf, private readonly props: readonly string[]) {
    this.canvas = new Canvas(width, height)
    this.spriteSize = height >= LARGE ? LARGE : SMALL
  }

  x(drawn: number): number { return (drawn * this.width) / DRAWN_WIDTH }
  /** A count that keeps the density of the drawing on a wider terminal. */
  many(drawn: number): number { return round(this.x(drawn)) }

  icon(icon: string, x: number, y: number, { turn = 0, size = SMALL as typeof LARGE | typeof SMALL } = {}): void {
    const sprite = this.spriteOf(icon, size)
    if (sprite) this.canvas.sprite(sprite, x, y, { isFlipped: FACES_LEFT.has(icon), turn })
  }
  /** Scenery. A theme that borrows the scene shows its own icons in place of `icon`. */
  prop(icon: string, x: number, y: number, turn = 0): void {
    this.icon(this.props[this.swaps++ % max(1, this.props.length)] ?? icon, this.x(x), y, { turn })
  }
  drifting(icon: string, i: number, y: number, speed = 0.35): void {
    const x = mod(noise(i * 13) * this.width + i * 37 - this.now.distance * speed, this.width + 20) - 12
    this.icon(this.props[this.swaps++ % max(1, this.props.length)] ?? icon, x, y)
  }

  sky(...colors: readonly string[]): void {
    const stops = colors.map(hex)
    for (let y = 0; y < this.height; y++) {
      const at = (y / (this.height - 1)) * (stops.length - 1)
      const i = min(stops.length - 2, floor(at))
      const color = mix(stops[i] ?? [0, 0, 0], stops[i + 1] ?? [0, 0, 0], at - i)
      for (let x = 0; x < this.width; x++) this.canvas.set(x, y, color)
    }
  }
  stars(count: number, color = '#ffffff', speed = 0.3): void {
    const c = hex(color)
    for (let i = 0; i < this.many(count); i++) {
      const x = mod(noise(i) * this.width - this.now.distance * speed * (0.3 + noise(i + 90)), this.width)
      this.canvas.set(x, noise(i + 50) * this.height * 0.85, c, 0.35 + 0.65 * abs(sin(this.now.time * (1 + noise(i)) + i)))
    }
  }
  disc(x: number, y: number, r: number, color: string): void { this.canvas.disc(this.x(x), y, r, hex(color)) }
  rect(x: number, y: number, size: readonly [number, number], color: string, alpha = 1): void { this.canvas.rect(this.x(x), y, size, hex(color), alpha) }

  hills([base, rise, length]: readonly [number, number, number], speed: number, color: string, top = color): void {
    const [c, crest] = [hex(color), hex(top)]
    for (let x = 0; x < this.width; x++) {
      const u = (x + this.now.distance * speed) / length
      const h = ((base + rise * (sin(u) + 0.5 * sin(u * 2.3 + 2))) * this.height) / DRAWN_HEIGHT
      for (let y = 0; y < h; y++) this.canvas.set(x, this.height - 1 - y, y > h - 1.6 ? crest : c)
    }
  }
  peaks([rise, length]: readonly [number, number], speed: number, color: string, top: string): void {
    const [c, cap] = [hex(color), hex(top)]
    for (let x = 0; x < this.width; x++) {
      const at = x + this.now.distance * speed
      const h = ((1 - abs((mod(at, length) / length) * 2 - 1)) * rise * (0.6 + 0.4 * noise(floor(at / length))) * this.height) / DRAWN_HEIGHT
      for (let y = 0; y < h; y++) this.canvas.set(x, this.height - 1 - y, y > h - 2.5 && h > 5 ? cap : c)
    }
  }
  water(level: number, deep: string, light: string): void {
    const [a, b] = [hex(deep), hex(light)]
    for (let x = 0; x < this.width; x++) {
      const h = this.height * level + sin(x * 0.35 + this.now.distance * 0.35) * 0.9 + sin(x * 0.13 - this.now.time) * 0.8
      for (let y = 0; y < h; y++) this.canvas.set(x, this.height - 1 - y, y > h - 1.3 ? [235, 250, 255] : mix(a, b, y / h))
    }
  }
  clouds(count: number): void {
    const white: Rgb = [255, 255, 255]
    for (let i = 0; i < count; i++) {
      const x = mod(this.x(i * 44 + 10) - this.now.distance * 0.15, this.width + 20) - 10
      this.canvas.disc(x, 3, 1.6, white)
      this.canvas.disc(x + 3, 2, 2, white)
      this.canvas.disc(x + 6, 3, 1.5, white)
    }
  }

  fall(count: number, colors: readonly string[], speed = 3, sway = 1): void {
    const palette = colors.map(hex)
    for (let i = 0; i < this.many(count); i++) {
      const x = mod(noise(i) * this.width - this.now.distance * 0.25 + sin(this.now.time + i) * sway, this.width)
      const y = mod(noise(i + 40) * this.height + this.now.time * speed * (0.5 + noise(i + 7)), this.height)
      this.canvas.set(x, y, palette[i % palette.length] ?? [255, 255, 255], 0.95)
    }
  }
  /** Bubbles, steam or sparks that rise between two columns and fade. */
  rise(count: number, colors: readonly string[], speed: number, { from = 0, to = DRAWN_WIDTH, alpha = 0.7 } = {}): void {
    const palette = colors.map(hex)
    const [left, right] = [this.x(from), this.x(to)]
    for (let i = 0; i < count; i++) {
      const u = mod(noise(i + 40) + (this.now.time * speed * (0.5 + noise(i + 7))) / this.height, 1)
      this.canvas.set(left + noise(i) * (right - left) + sin(this.now.time * 2 + i * 2) * 1.2, (1 - u) * this.height, palette[i % palette.length] ?? [255, 255, 255], alpha * (1 - u * 0.7))
    }
  }
  fireworks(count: number, colors: readonly string[]): void {
    const palette = colors.map(hex)
    for (let i = 0; i < count; i++) {
      const u = this.now.time * 0.45 + i / count
      const burst = floor(u)
      const x = 8 + noise(burst * 7 + i) * (this.width - 16)
      const y = this.height * (0.2 + 0.25 * noise(burst + i * 3))
      const flight = u - burst
      if (flight < 0.25) {
        this.canvas.set(x, this.height - (this.height - y) * flight * 4, [255, 240, 190])
        continue
      }
      const q = (flight - 0.25) / 0.75
      const r = (1 - (1 - q) ** 3) * this.height * 0.55
      for (let j = 0; j < 18; j++) {
        const angle = (j / 18) * 2 * PI
        this.canvas.set(x + cos(angle) * r * 1.25, y + sin(angle) * r + q * q * 3, palette[(burst + i) % palette.length] ?? [255, 255, 255], (1 - q) ** 0.7)
      }
    }
  }
}
