import { atom, read, update } from 'claude-code'
import type { EngineInterface, RenderElement, RenderInput } from 'claude-code'

import { encodeCells, min, readSprite } from './canvas'
import type { Rgb, Sprite } from './canvas'
import { MIN_COLUMNS, draftRows, frameRow } from './frame'
import type { Frame, FrameRow } from './frame'
import { isRing, ringBottom, ringGlow, ringTop } from './ring'
import type { RingState } from './ring'
import { SPARK_SECS, bandRows, sceneCells, stripRow } from './scene'
import type { SceneMode, SceneState } from './scene'
import type { Theme } from './themes'

// Draws the frame and the scenes in Claude Code. The row lies in the blank line that the
// engine keeps above the prompt, on the underlay: it takes no space and never covers text.
// The tall scene is a row of the band. Movement is a blit of the cells, not a redraw.

/** What the drawings show now. */
export type Live = {
  theme: Theme
  frame: Frame
  scene: SceneMode
  fill: number
  tokensPerSec: number
  /** The moving color of the status line at a position. */
  colorAt: (position: number) => Rgb
  /** What the neon frame shows at its right end. */
  tag: string
}

export const PAINT_MS = 100
// Idle, the row moves slowly, so it needs fewer pictures.
const IDLE_BEATS = 2
const WORKING_COLUMNS_PER_SEC = 18
const IDLE_COLUMNS_PER_SEC = 5
const UNDERLAY = 'site:underlay'
const ROW_KEY = 'theme-hud-row'
const BOTTOM_KEY = 'theme-hud-bottom'
const GLOW_KEY = 'theme-hud-glow'
const BAND_KEY = 'theme-hud-band'
const MAX_RASTER_COLUMNS = 512
// From the window's foot: the hint line, the prompt's two rules, and the line above them.
const FIXED_ROWS = 3
const PROMPT_MARGIN = 3
const PARTY_SECS = 3
const SPRITES_FILE = '/assets/sprites.json'

// Moved when a blit is not enough: an icon, the size or the place changed.
const redrawAtom = atom({ plugin: 'theme-hud', key: 'overlay' } as const, 0)

/** Whether the neon frame is on screen: the name and the cache are on it then. */
const ringAtom = atom({ plugin: 'theme-hud', key: 'ring' } as const, false)
let hasRing = false
export const isRingShown = (): boolean => hasRing

const motion = { time: 0, phase: 0, distance: 0, party: 0, isWorking: false, sparks: [] as Array<{ x: number; at: number }> }
const place = { statusRows: 1, draft: '', columns: 0 }
let row: { columns: number; shape: string } | undefined
let band: { requestId: string; columns: number; rows: number } | undefined
// The row takes the blank line under the transcript, so the band gives one back.
// This is what the band was last asked for.
let hasGap = false
let beats = 0
let isPainting = false

let packed: Record<string, string> = {}
let isLoading = false
const sprites = new Map<string, Sprite>()

const spriteOf = (icon: string, size: 8 | 12): Sprite | undefined => {
  const key = icon + size
  const known = sprites.get(key)
  if (known) return known
  const data = packed[icon]
  if (data === undefined) return undefined
  const sprite = readSprite(data, size)
  sprites.set(key, sprite)
  return sprite
}
/** Reads the pixel images when a scene first needs them. */
async function loadSprites($: EngineInterface): Promise<void> {
  if (isLoading) return
  isLoading = true
  try {
    packed = JSON.parse(await $.fs.read($.plugin.root + SPRITES_FILE)) as Record<string, string>
  } catch (err) {
    $.ui.toast(`theme-hud: không đọc được ảnh pixel, cảnh sẽ thiếu nhân vật: ${String(err)}`)
  }
}

export const resetOverlay = (): void => {
  row = undefined
  band = undefined
  hasGap = false
  hasRing = false
  isPainting = false
  Object.assign(motion, { party: 0, isWorking: false, sparks: [] })
}
export const noteStatusRows = (rows: number): void => { place.statusRows = rows }
export const noteDraft = (text: string): void => { place.draft = text }
export const noteKey = (): void => {
  const line = place.draft.split('\n').at(-1) ?? ''
  motion.sparks.push({ x: min(place.columns - 4, PROMPT_MARGIN + line.length), at: motion.time })
}
export const startParty = (): void => { motion.party = 1 }

const sceneState = (live: Live, columns: number): SceneState => ({
  theme: live.theme, columns, fill: live.fill, spriteOf, time: motion.time, distance: motion.distance,
  party: motion.party, sparks: motion.sparks, isWorking: motion.isWorking,
  speed: motion.isWorking ? min(1, 0.15 + live.tokensPerSec / 160) : 0.08,
})

const ringState = (live: Live, columns: number): RingState => ({
  theme: live.theme, columns, colorAt: live.colorAt, tag: live.tag, isWorking: motion.isWorking, time: motion.time, phase: motion.phase,
})
// A frame has one color in each cell; a pressed scene has two.
const rowColorStep = (live: Live) => (live.scene === 'off' ? 1 : 8)
const wantsRing = (live: Live) => live.scene === 'off' && isRing(live.frame)

/** The row above the prompt: the frame, or the pressed scene unless the tall one is on screen. */
const currentRow = (live: Live, columns: number): FrameRow | undefined => {
  if (live.scene !== 'off') return band ? undefined : stripRow(sceneState(live, columns))
  if (live.frame === 'off') return undefined
  if (isRing(live.frame)) return ringTop(live.frame, ringState(live, columns))
  return frameRow(live.frame, { theme: live.theme, columns, fill: live.fill, isWorking: motion.isWorking, time: motion.time })
}
const boxRows = (columns: number) => draftRows(place.draft, columns - PROMPT_MARGIN)
const rowBottom = (columns: number) => FIXED_ROWS + place.statusRows + boxRows(columns)
const shapeOf = ({ icons }: FrameRow, columns: number) => `${rowBottom(columns)} ${place.statusRows} ${hasRing} ${icons.map(({ icon, left }) => icon + left).join(' ')}`

type Site<C extends 'Underlay' | 'AbovePrompt'> = RenderInput<C, 'terminal'>

export async function drawRow($: EngineInterface, e: Site<'Underlay'>, live: Live): Promise<RenderElement | null> {
  await read($, redrawAtom)
  motion.isWorking = e.props.isWorking
  const columns = min(MAX_RASTER_COLUMNS, e.props.columns)
  place.columns = columns
  const drawn = columns < MIN_COLUMNS ? undefined : currentRow(live, columns)
  if (live.scene !== 'off') void loadSprites($)
  if (!drawn) {
    row = undefined
    return null
  }
  row = { columns, shape: shapeOf(drawn, columns) }
  const { Box, Raster, Text } = $.ui.resolve(e)
  const bottom = rowBottom(columns)
  const rows = boxRows(columns)
  const ring = ringState(live, columns)
  return (
    <Box>
      {/* The status line leaves its first row free for the line under the box. */}
      {hasRing && (
        <Box position="absolute" left={0} bottom={place.statusRows} width={columns} height={1}>
          <Raster key={BOTTOM_KEY} columns={columns} rows={1} cells={encodeCells(ringBottom(ring), 1)} />
        </Box>
      )}
      {hasRing && live.frame === 'glow' && (
        <Box position="absolute" left={0} bottom={place.statusRows + 2} width={columns} height={rows}>
          <Raster key={GLOW_KEY} columns={columns} rows={rows} cells={encodeCells(ringGlow(ring, rows), 1)} />
        </Box>
      )}
      <Box position="absolute" left={0} bottom={bottom} width={columns} height={1}>
        <Raster key={ROW_KEY} columns={columns} rows={1} cells={encodeCells(drawn.cells, rowColorStep(live))} />
      </Box>
      {drawn.icons.map(({ icon, left }) => (
        <Box key={`${icon}${left}`} position="absolute" left={left} bottom={bottom} width={2} height={1}>
          <Text>{icon}</Text>
        </Box>
      ))}
    </Box>
  )
}

export async function drawBand($: EngineInterface, e: Site<'AbovePrompt'>, live: Live): Promise<RenderElement | null> {
  await read($, redrawAtom)
  motion.isWorking = e.props.isWorking
  const rows = bandRows(live.scene, e.props.isWorking)
  const columns = min(MAX_RASTER_COLUMNS, e.props.bodyColumns)
  const { Box, Raster } = $.ui.resolve(e)
  if (rows === 0 || e.props.hasSurvey || e.props.isCollapsed || rows > e.props.maxRows || columns < MIN_COLUMNS) {
    band = undefined
    return row && !e.props.hasSurvey ? <Box height={1} /> : null
  }
  await loadSprites($)
  band = { requestId: e.requestId, columns, rows }
  return <Raster key={BAND_KEY} columns={columns} rows={rows} cells={sceneCells(sceneState(live, columns), rows)} />
}

const advance = (live: Live, secs: number) => {
  motion.time += secs
  motion.phase += secs * (motion.isWorking ? WORKING_COLUMNS_PER_SEC : IDLE_COLUMNS_PER_SEC)
  motion.distance += secs * (motion.isWorking ? 3 + live.tokensPerSec * 0.13 : 1.2)
  motion.party = Math.max(0, motion.party - secs / PARTY_SECS)
  motion.sparks = motion.sparks.filter(({ at }) => motion.time - at < SPARK_SECS)
}

async function blitRow($: EngineInterface, live: Live): Promise<void> {
  const mounted = row
  const next = currentRow(live, mounted?.columns ?? place.columns)
  const shape = next && shapeOf(next, mounted?.columns ?? place.columns)
  if (shape !== mounted?.shape) {
    if (place.columns >= MIN_COLUMNS) await update($, redrawAtom, n => n + 1)
    return
  }
  if (!next || !mounted) return
  await $.ui.blit({ requestId: UNDERLAY, key: ROW_KEY, cells: encodeCells(next.cells, rowColorStep(live)) })
  if (!hasRing) return
  const ring = ringState(live, mounted.columns)
  await $.ui.blit({ requestId: UNDERLAY, key: BOTTOM_KEY, cells: encodeCells(ringBottom(ring), 1) })
  if (live.frame === 'glow') await $.ui.blit({ requestId: UNDERLAY, key: GLOW_KEY, cells: encodeCells(ringGlow(ring, boxRows(mounted.columns)), 1) })
}

/** The row and the band are drawn apart: redraw when one appeared without the other. */
async function matchGap($: EngineInterface): Promise<void> {
  const wantsGap = row !== undefined && !band
  if (wantsGap === hasGap) return
  hasGap = wantsGap
  await update($, redrawAtom, n => n + 1)
}

/** Tells the status line and the label when the neon frame appeared or left. */
async function matchRing($: EngineInterface, live: Live): Promise<void> {
  const isShown = row !== undefined && wantsRing(live)
  if (isShown === hasRing) return
  hasRing = isShown
  await update($, ringAtom, () => isShown)
}

/** One beat of the movement. A picture that cannot be shown is dropped: the next beat draws again. */
export async function paintOverlay($: EngineInterface, live: Live): Promise<void> {
  advance(live, PAINT_MS / 1000)
  const isLively = motion.isWorking || motion.party > 0 || motion.sparks.length > 0
  if (isPainting || (!isLively && beats++ % IDLE_BEATS !== 0)) return
  isPainting = true
  try {
    await blitRow($, live)
    await matchGap($)
    await matchRing($, live)
    if (band) await $.ui.blit({ requestId: band.requestId, key: BAND_KEY, cells: sceneCells(sceneState(live, band.columns), band.rows) })
  } catch {
    // The site closed between the drawing and the blit.
  } finally {
    isPainting = false
  }
}
