import { floor, max, mix, mod, round } from './canvas'
import type { Cell, Rgb } from './canvas'
import type { FrameRow } from './frame'
import type { Theme } from './themes'

// The neon frame: one moving line above the prompt box and one under it.

export const RINGS = ['neon', 'glow', 'stage'] as const
/** `glow` also colors the free cells of the box; in `stage` an icon runs along the line. */
export type Ring = (typeof RINGS)[number]
export const isRing = (frame: string): frame is Ring => RINGS.some(ring => ring === frame)

export type RingState = {
  theme: Theme
  columns: number
  isWorking: boolean
  /** Seconds, for the icon that runs. */
  time: number
  /** How far the colors moved, in columns. */
  phase: number
  /** The moving color at a position. */
  colorAt: (position: number) => Rgb
  /** Colored text for the right end, as the status line writes it. */
  tag: string
}

const LINE = '━'
const WHITE: Rgb = [255, 255, 255]
const BOX_BACK: Rgb = [40, 42, 54]
const GLOW = 0.24
const NAME_LEFT = 2
const ICON_COLUMNS = 2
const TAG_RIGHT = 3
const TAIL_COLUMNS = 9
const RUN_COLUMNS_PER_SEC = 16
const ICON_SECS = 6

/** Cells from text with `38;2;r;g;b` colors. */
const readColored = (text: string): Cell[] => {
  const cells: Cell[] = []
  let color: Rgb = WHITE
  for (const [token, codes] of text.matchAll(/\u001b\[([0-9;]*)m|[^]/gu)) {
    if (codes === undefined) {
      cells.push({ char: token, color })
      continue
    }
    const [kind, , r, g, b] = codes.split(';').map(Number)
    color = kind === 38 ? [r ?? 0, g ?? 0, b ?? 0] : WHITE
  }
  return cells
}
const place = (row: Cell[], left: number, cells: readonly Cell[]) => cells.forEach((cell, i) => {
  if (left + i < row.length) row[left + i] = cell
})
const blank: Cell = { char: ' ' }

/** Puts the icon that runs, with a bright tail behind it, between two columns. */
const run = (cells: Cell[], { theme, isWorking, time }: RingState, from: number, to: number) => {
  const span = max(1, to - from)
  const lap = mod((time * RUN_COLUMNS_PER_SEC) / span, 2)
  const isBack = isWorking && lap > 1
  const left = from + (isWorking ? round((isBack ? 2 - lap : lap) * span) : 0)
  for (let i = 1; i < TAIL_COLUMNS; i++) {
    const at = isBack ? left + ICON_COLUMNS - 1 + i : left - i
    const cell = cells[at]
    if (isWorking && cell?.char === LINE && cell.color) cells[at] = { char: LINE, color: mix(WHITE, cell.color, i / TAIL_COLUMNS) }
  }
  place(cells, left, [blank, blank])
  const icons = [theme.icons[1], theme.icons[2], theme.icons[3]] as const
  return { icon: icons[(floor(time / ICON_SECS) % icons.length) as 0 | 1 | 2], left }
}

/** The line above the box: the theme's name on the left, the tag on the right. */
export const ringTop = (ring: Ring, state: RingState): FrameRow => {
  const { theme, columns, phase, colorAt, tag } = state
  const colors = (i: number) => colorAt(i - phase)
  const cells = Array.from({ length: columns }, (_, i): Cell => ({ char: LINE, color: colors(i) }))
  const nameLeft = NAME_LEFT + 1 + ICON_COLUMNS
  const name = Array.from(` ${theme.name.normalize('NFC')} `).map((char, i): Cell => ({ char, color: mix(colors(nameLeft + i), WHITE, 0.35) }))
  place(cells, NAME_LEFT, [blank, blank, blank])
  place(cells, nameLeft, name)
  const tagCells = tag === '' ? [] : [blank, ...readColored(tag), blank]
  const tagLeft = columns - TAG_RIGHT - tagCells.length
  place(cells, tagLeft, tagCells)
  const icons = [{ icon: theme.icons[0], left: NAME_LEFT + 1 }]
  if (ring === 'stage') icons.push(run(cells, state, nameLeft + name.length + 1, tagLeft - ICON_COLUMNS - 1))
  return { cells, icons }
}

/** The line under the box: the colors go on in the other direction, so they turn around it. */
export const ringBottom = ({ columns, phase, colorAt }: RingState): Cell[] =>
  Array.from({ length: columns }, (_, i): Cell => ({ char: LINE, color: colorAt(-i - phase) }))

/** The background of the box, for each of its rows. */
export const ringGlow = ({ columns, phase, colorAt }: RingState, rows: number): Cell[] =>
  Array.from({ length: columns * rows }, (_, i): Cell => {
    const color = mix(BOX_BACK, colorAt((i % columns) * 0.6 - phase * 0.5), GLOW)
    // A half block carries the exact color; the engine rounds the back of a space.
    return { char: '▀', color, back: color }
  })
