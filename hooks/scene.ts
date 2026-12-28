import { abs, encodeCells, floor, hex, max, min, mix, mod, noise, round, sin } from './canvas'
import type { Cell, Rgb } from './canvas'
import { DANGER_FILL } from './frame'
import type { FrameRow } from './frame'
import { SCENES } from './scenes'
import type { Movement } from './scenes'
import { Stage } from './stage'
import type { Moment, SpriteOf } from './stage'
import { SCENE_THEMES } from './themes'
import type { Theme } from './themes'

// Puts a scene together: the background, the goal, the hero, and what an event adds.

export const SCENE_MODES = ['off', 'auto', 'slim', 'big'] as const
/** `auto`: four rows while Claude works, then one row that takes no space. */
export type SceneMode = (typeof SCENE_MODES)[number]
export const DEFAULT_SCENE: SceneMode = 'off'
const AUTO_ROWS = 4
const BIG_ROWS = 7
export const bandRows = (mode: SceneMode, isWorking: boolean): number => {
  switch (mode) {
    case 'off':
    case 'slim': return 0
    case 'auto': return isWorking ? AUTO_ROWS : 0
    case 'big': return BIG_ROWS
  }
}

export type SceneState = Moment & {
  theme: Theme
  columns: number
  /** 1 when a turn ends, then down to 0. */
  party: number
  /** Where and when a key was pressed. */
  sparks: ReadonlyArray<{ x: number; at: number }>
  spriteOf: SpriteOf
}

const WHITE: Rgb = [255, 255, 255]
const CONFETTI = ['#ff4d6d', '#ffd166', '#7ae582', '#4cc9f0', '#b388ff', '#ffffff'].map(hex)
const FLAME: readonly [Rgb, Rgb, Rgb] = [[255, 240, 170], [255, 160, 40], [255, 70, 50]]
export const SPARK_SECS = 0.7

const heroPose = (movement: Movement, s: Stage, rest: number): { y: number; turn: number } => {
  const { time, speed, isWorking } = s.now
  const effort = isWorking ? 1 : 0.25
  switch (movement) {
    case 'hop': return { y: rest - round(abs(sin(time * (3 + speed * 9) * effort)) * 1.6 * effort + 0.1), turn: 0 }
    case 'float':
    case 'light': return { y: rest - 1 + sin(time * 2) * 1.2, turn: 0 }
    case 'swim': return { y: rest / 2 + sin(time * 2.2) * min(2, rest / 2 + 0.5), turn: 0 }
    case 'fly': return { y: rest / 2 + sin(time * 1.7), turn: 0 }
    case 'roll': return { y: rest, turn: time * (1 + speed * 6) * effort }
    case 'drive': return { y: rest - (isWorking && sin(time * 14) > 0.4 ? 1 : 0), turn: 0 }
  }
}
const drawFlame = (s: Stage, y: number) => {
  const length = s.now.isWorking ? 13 : 5
  for (let k = 0; k < length; k++) {
    const jump = noise(k + floor(s.now.time * 20)) * 1.2
    for (const j of [-1, 0, 1]) s.canvas.set(s.heroX + 1 - k * 0.9 + j, y + s.spriteSize - 2 + k * 0.45 + j * 0.5 + jump, FLAME[min(2, floor(k / 4)) as 0 | 1 | 2], 1 - k / 14)
  }
}
const drawConfetti = (s: Stage, party: number) => {
  for (let k = 0; k < 90; k++) {
    const u = (1 - party) * 1.25 - noise(k) * 0.25
    if (u < 0) continue
    const isLeft = k % 2 === 1
    const x = isLeft ? 4 + noise(k + 3) * s.width * 0.6 * u : s.width - 5 - noise(k + 3) * s.width * 0.6 * u
    s.canvas.set(x, s.height - u * (14 + noise(k + 5) * 22) + u * u * 26, CONFETTI[k % CONFETTI.length] ?? WHITE)
  }
}
const drawSparks = (s: Stage, { sparks, theme }: SceneState) => {
  for (const { x, at } of sparks) {
    const u = s.now.time - at
    for (let k = 0; k < 7; k++) {
      const angle = -Math.PI * (0.2 + 0.6 * noise(k + at))
      s.canvas.set(x + Math.cos(angle) * u * 18, s.height + sin(angle) * u * 24 + u * u * 40, mix(hex(theme.accent[k % 2 === 1 ? 1 : 0]), WHITE, 0.4), 1 - u * 1.4)
    }
  }
}
const drawDanger = (s: Stage) => {
  for (let y = 0; y < s.height; y++) s.canvas.rect(0, y, [s.width, 1], [200, 20, 40], (0.3 + 0.12 * sin(s.now.time * 3)) * (1 - y / s.height))
}

const newStage = (state: SceneState, height: number): Stage => {
  const { theme } = state
  // A theme that borrows a scene brings its own scenery.
  const props = SCENE_THEMES.has(theme.name) ? [] : [theme.icons[1], theme.icons[2]]
  return new Stage(state.columns, height, state, state.spriteOf, props)
}
const groundColor = (state: SceneState, x: number): Rgb => {
  const { movement, ground } = SCENES[state.theme.scene]
  const isRoad = movement === 'drive'
  const isDark = mod(floor((x + state.distance * (isRoad ? 1.6 : 0.6)) / (isRoad ? 4 : 3)), 2) === 1
  return mix(hex(ground[0]), hex(ground[1]), isDark ? (isRoad ? 0.9 : 0.22) : 0)
}
const writeLabel = (cells: Cell[], at: number, fill: number) => {
  Array.from(`${round(fill * 100)}%`).forEach((char, i) => {
    if (cells[at + i]) cells[at + i] = { char, color: fill >= DANGER_FILL ? [255, 154, 154] : WHITE, back: [12, 12, 20] }
  })
}

/** The scene in the band above the prompt, as the `cells` of a Raster. */
export const sceneCells = (state: SceneState, rows: number): string => {
  // The last half row is the ground.
  const s = newStage(state, rows * 2)
  const { movement, back, front } = SCENES[state.theme.scene]
  const size = s.spriteSize
  const rest = s.height - size - (size < s.height ? 1 : 0)
  const goal = s.width - size - 2
  s.heroX = 2 + min(1, state.fill) * max(0, goal - size - 5)
  back(s)
  if (state.fill >= DANGER_FILL) drawDanger(s)
  for (let x = 0; x < s.width; x++) s.canvas.set(x, s.height - 1, groundColor(state, x))
  const isParty = state.party > 0
  s.icon(state.theme.icons[state.theme.goal], goal, rest - (isParty ? abs(sin(state.time * 9)) * 2 : 0), { size })
  const { y, turn } = heroPose(movement, s, rest)
  if (movement === 'fly') drawFlame(s, y)
  s.icon(state.theme.icons[state.theme.hero], s.heroX, y - (isParty ? abs(sin(state.time * 8)) * 3 : 0), { turn, size })
  front?.(s)
  if (isParty) drawConfetti(s, state.party)
  drawSparks(s, state)
  const cells = s.canvas.cells()
  const label = round(s.heroX) > 6 ? round(s.heroX) - 4 : round(s.heroX) + size + 1
  writeLabel(cells, label, state.fill)
  return encodeCells(cells)
}

const STRIP_HEIGHT = 14
/** The scene pressed into one row: its middle over its ground. */
export const stripRow = (state: SceneState): FrameRow => {
  const { theme, columns, party, time } = state
  const s = newStage(state, STRIP_HEIGHT)
  const goal = columns - 3
  const hero = 1 + round(min(1, state.fill) * max(0, goal - 7))
  s.heroX = hero
  SCENES[theme.scene].back(s)
  const cells = Array.from({ length: columns }, (_, x): Cell => {
    const band = [5, 6, 7, 8, 9, 10].map(y => s.canvas.get(x, y))
    const mean = (k: 0 | 1 | 2) => band.reduce((sum, color) => sum + color[k], 0) / band.length
    const isConfetti = party > 0 && noise(x + floor(time * 12)) > 0.75
    return { char: '▀', color: isConfetti ? (CONFETTI[x % CONFETTI.length] ?? WHITE) : [mean(0), mean(1), mean(2)], back: groundColor(state, x) }
  })
  for (const left of [hero, hero + 1, goal, goal + 1]) if (cells[left]) cells[left] = { char: ' ' }
  writeLabel(cells, hero > 6 ? hero - 4 : hero + 3, state.fill)
  return { cells, icons: [{ icon: theme.icons[theme.hero], left: hero }, { icon: theme.icons[theme.goal], left: goal }] }
}
