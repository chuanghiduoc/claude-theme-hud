import { floor, hex, max, min, mix, mod, round, sin } from './canvas'
import type { Cell, Rgb } from './canvas'
import { RINGS } from './ring'
import type { Ring } from './ring'
import type { SceneName, Theme } from './themes'

// The row above the prompt: the context as a trip of the theme's hero to its goal.

export const FRAMES = [...RINGS, 'trip', 'wave', 'tags', 'off'] as const
export type Frame = (typeof FRAMES)[number]
export const DEFAULT_FRAME: Frame = 'neon'

export type RowState = {
  theme: Theme
  columns: number
  /** How full the context is, 0 to 1. */
  fill: number
  isWorking: boolean
  /** Seconds, for the movement. */
  time: number
}
/** An emoji is two columns wide, so it lies over the cells instead of in them. */
export type Icon = { icon: string; left: number }
export type FrameRow = { cells: Cell[]; icons: Icon[] }

/** From this fill on, the bar is red. */
export const DANGER_FILL = 0.8
export const MIN_COLUMNS = 50
const TERMINAL_BACK: Rgb = [40, 42, 54]
const WHITE: Rgb = [255, 255, 255]
const DANGER: readonly [Rgb, Rgb] = [[255, 80, 90], [255, 170, 90]]
const DANGER_TEXT: Rgb = [255, 138, 138]
const DARK_TEXT: Rgb = [21, 20, 28]
const FADE_COLUMNS = 14
const COMET_COLUMNS = 14
const ICON_COLUMNS = 2

const MOTIFS: Record<SceneName, string> = {
  'Noel': '❄·*·', 'Halloween': '▾··▴', 'Tết': '✿·❀·', 'Trung thu': '○··●', 'Valentine': '♥·♡·', 'Mùa hè': '≈~≈·', 'Vũ trụ': '✦··⋆',
  'Hacker': '0110', 'Mèo': '∴··∴', 'Phở': '~≈··', 'Cà phê': '°∘··', 'Bóng đá': '●···', 'Đại dương': '°○∘·', 'Nông trại': 'ψ··ψ',
  'Chó': '∴··∴', 'Game': '▪▪▪·', 'Âm nhạc': '♪·♫·', 'Công trường': '╱╱╱·', 'Đi phượt': '▴··▵', 'Phim ảnh': '▫▪▫▪', 'Khủng long': '▴▴··',
  'Cổ tích': '✧·⋆·', 'Cướp biển': '≈≈~·', 'Phòng gym': '╱╲··', 'Trường học': '+×÷=', 'Nhậu': '°∘○·', 'Đám cưới': '♥·✿·', 'Vườn cây': '✿·❀·',
  'Thám tử': '?··…', 'Rừng xanh': '♣··♠',
}

const smooth = (x: number) => x * x * (3 - 2 * x)
const lit = (color: Rgb) => mix(color, WHITE, 0.25)
const percent = (fill: number) => `${round(fill * 100)}%`
/** Fades both ends of the row into the terminal. */
const edge = (i: number, columns: number) => smooth(min(1, min(i + 1, columns - i) / FADE_COLUMNS))
const fade = (color: Rgb, strength: number) => mix(TERMINAL_BACK, color, strength)

/** A bright spot that runs along the row while Claude works. */
const comet = (color: Rgb, i: number, { isWorking, time, columns }: RowState): Rgb => {
  const behind = mod(time * 29, columns + COMET_COLUMNS * 2) - i
  return isWorking && behind >= 0 && behind < COMET_COLUMNS ? mix(color, WHITE, (1 - behind / COMET_COLUMNS) * 0.75) : color
}

const write = (cells: Cell[], left: number, text: string, style: Omit<Cell, 'char'>) => {
  Array.from(text.normalize('NFC')).forEach((char, i) => {
    if (left + i < cells.length) cells[left + i] = { char, ...style }
  })
}
const clear = (cells: Cell[], left: number, columns: number) => write(cells, left, ' '.repeat(columns), {})

const tripRow = (state: RowState): FrameRow => {
  const { theme, columns, fill, time, isWorking } = state
  const [a, b] = [lit(hex(theme.accent[0])), lit(hex(theme.accent[1]))]
  const name = ` ${theme.name} `
  const start = 2 + name.length
  const goal = columns - 6
  const hero = start + 1 + round(min(1, fill) * max(0, goal - start - 9))
  const [from, to] = fill >= DANGER_FILL ? DANGER : [a, b]
  const motif = MOTIFS[theme.scene]
  const shift = time * (isWorking ? 6 : 1.7)
  const cells = Array.from({ length: columns }, (_, i): Cell => {
    if (i < hero) {
      const done = max(0, (i - start) / (hero - start))
      return { char: '━', color: fade(comet(mix(from, to, done), i, state), i < start ? edge(i, columns) : 0.45 + 0.55 * smooth(done)) }
    }
    const at = floor(i + shift)
    const mark = at % 5 === 0 ? (motif[floor(at / 5) % motif.length] ?? '·') : '·'
    return mark === '·'
      ? { char: '─', color: fade(b, 0.34 * edge(i, columns)) }
      : { char: mark, color: fade(b, 0.8 * edge(i, columns)) }
  })
  write(cells, 2, name, { color: mix(a, WHITE, 0.4) })
  clear(cells, hero, ICON_COLUMNS)
  write(cells, hero + ICON_COLUMNS, ` ${percent(fill)} `, { color: fill >= DANGER_FILL ? DANGER_TEXT : WHITE })
  clear(cells, goal - 1, ICON_COLUMNS + 2)
  return { cells, icons: [{ icon: theme.icons[theme.hero], left: hero }, { icon: theme.icons[theme.goal], left: goal }] }
}

const WAVE_CHARS = '▁▂▃▄▅▆▇'
const waveRow = ({ theme, columns, fill, time, isWorking }: RowState): FrameRow => {
  const [a, b] = fill >= DANGER_FILL ? DANGER : [lit(hex(theme.accent[0])), lit(hex(theme.accent[1]))]
  const phase = time * (isWorking ? 18 : 5)
  const cells = Array.from({ length: columns }, (_, i): Cell => {
    const height = (sin(i * 0.33 + phase * 0.22) * 0.5 + sin(i * 0.13 - phase * 0.13) * 0.35 + sin(i * 0.9 + phase * 0.4) * 0.15 + 1) / 2
    const level = floor(height * (isWorking ? 1 : 0.28) * edge(i, columns) * WAVE_CHARS.length)
    return { char: WAVE_CHARS[min(WAVE_CHARS.length - 1, level)] ?? '▁', color: fade(mix(mix(a, b, i / columns), WHITE, height * 0.3), i / columns < fill ? 0.95 : 0.4) }
  })
  const label = ` ${theme.name} ${percent(fill)} `
  write(cells, 2, label, { color: fill >= DANGER_FILL ? DANGER_TEXT : mix(a, WHITE, 0.4) })
  clear(cells, columns - 7, ICON_COLUMNS + 2)
  return { cells, icons: [{ icon: theme.icons[theme.goal], left: columns - 6 }] }
}

const GAUGE_COLUMNS = 14
const tagsRow = (state: RowState): FrameRow => {
  const { theme, columns, fill } = state
  const [a, b] = [hex(theme.accent[0]), hex(theme.accent[1])]
  const cells = Array.from({ length: columns }, (_, i): Cell => ({ char: '─', color: fade(comet(mix(lit(a), lit(b), i / columns), i, state), 0.7 * edge(i, columns)) }))
  const tag = `    ${theme.name} `
  const gauge = 3 + tag.length + 1
  write(cells, 3, tag, { color: DARK_TEXT, back: mix(a, WHITE, 0.35) })
  clear(cells, gauge - 1, 1)
  for (let i = 0; i < GAUGE_COLUMNS; i++) {
    const isFull = i < round(min(1, fill) * GAUGE_COLUMNS)
    cells[gauge + i] = { char: ' ', back: isFull ? mix(fill >= DANGER_FILL ? DANGER[0] : b, WHITE, 0.15) : fade(b, 0.28) }
  }
  write(cells, gauge + GAUGE_COLUMNS, ` ${percent(fill)} `, { color: fill >= DANGER_FILL ? DANGER_TEXT : WHITE })
  // An icon needs an unpainted cell under it; the tag's color stays on each side.
  clear(cells, 4, ICON_COLUMNS)
  clear(cells, columns - 7, ICON_COLUMNS + 2)
  return { cells, icons: [{ icon: theme.icons[theme.hero], left: 4 }, { icon: theme.icons[theme.goal], left: columns - 6 }] }
}

export const frameRow = (frame: Exclude<Frame, Ring | 'off'>, state: RowState): FrameRow => {
  switch (frame) {
    case 'trip': return tripRow(state)
    case 'wave': return waveRow(state)
    case 'tags': return tagsRow(state)
  }
}

const isWide = (char: string) => /\p{Emoji_Presentation}|[\u1100-\u115f\u2e80-\ua4cf\uac00-\ud7a3\uf900-\ufaff\ufe30-\ufe6f\uff00-\uff60\uffe0-\uffe6]/u.test(char)
const widthOf = (text: string) => Array.from(text.normalize('NFC')).reduce((sum, char) => sum + (isWide(char) ? 2 : 1), 0)

/** How many rows the prompt box takes for a draft: words wrap, and a word longer than a row is cut. */
export const draftRows = (text: string, columns: number): number => {
  const room = max(1, columns)
  return text.split('\n').reduce((rows, line) => {
    let used = 0
    let count = 1
    for (const word of line.split(/(?<= )/)) {
      const width = widthOf(word)
      if (used > 0 && used + widthOf(word.trimEnd()) > room) {
        count++
        used = 0
      }
      count += max(0, Math.ceil(width / room) - 1)
      used = width > room ? width % room : used + width
    }
    return rows + count
  }, 0)
}
