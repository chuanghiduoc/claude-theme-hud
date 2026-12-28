import type { SessionUsage } from 'claude-code'

import type { Layout, Part } from './layout'
import type { Theme } from './themes'

// The text of the status line. It holds no time-dependent color: rainbow.ts paints it.

export type Figures = {
  usage: SessionUsage
  model: string
  folder: string
  branch?: string
  effort?: string
  /** Output speed, as speed.ts writes it. */
  speed?: string
  /** Share of the last response's input that the prompt cache served, 0 to 1. */
  cacheHit?: number
}

const DANGER_PCT = 80
const WIDE_COLUMNS = 120
// How much a row shows, from full to short; the first that fits every row is used.
const DETAILS = [
  { cells: 12, hasLabels: true, hasResets: true },
  { cells: 6, hasLabels: true, hasResets: true },
  { cells: 6, hasLabels: false, hasResets: true },
  { cells: 0, hasLabels: false, hasResets: true },
  { cells: 0, hasLabels: false, hasResets: false },
] as const
const SHORTEST = DETAILS[4]
type Detail = (typeof DETAILS)[number]
// The footer's own padding, on both sides.
const PADDING = 4
const CACHE_ICON = '♨'
const GOOD_HIT_PCT = 70
const FAIR_HIT_PCT = 40
const EXPIRES_SOON_MS = 5 * 60_000
const SEPARATOR = ' | '
const WEEKDAYS = ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7']
const RED = '255;85;85'
const GREEN = '80;250;123'
const YELLOW = '255;209;102'
const DIM = '150;150;165'
const TRACK = '100;100;110'

const paint = (rgb: string, text: string) => `\u001b[38;2;${rgb}m${text}\u001b[0m`
const pad = (n: number) => String(n).padStart(2, '0')
/** The columns that a text takes: no escape sequence, two for an emoji. */
const width = (text: string): number => {
  const plain = text.replace(/\u001b\[[0-9;]*m/g, '')
  return Array.from(plain).length + (plain.match(/\p{Emoji_Presentation}/gu)?.length ?? 0)
}

/** `claude-opus-5-6[1m]` -> `Opus 5.6`; another spelling stays as it is. */
export const modelName = (id: string): string => {
  const match = /^claude-([a-z]+)-(\d+)(?:-(\d{1,2}))?(?!\d)/.exec(id)
  if (!match) return id
  const [, family = '', major = '', minor] = match
  return `${family.charAt(0).toUpperCase()}${family.slice(1)} ${major}${minor === undefined ? '' : `.${minor}`}`
}

/** The last folder of a Windows or POSIX path. */
export const folderName = (path: string): string => path.split(/[\\/]/).filter(Boolean).at(-1) ?? path

const duration = (ms: number): string => {
  const min = Math.max(0, Math.floor(ms / 60_000))
  const h = Math.floor(min / 60)
  return h > 0 ? `${h}h ${pad(min % 60)}m` : `${min}m`
}

const resetDay = (iso: string): string => {
  const d = new Date(iso)
  return `R:${WEEKDAYS[d.getDay()]} ${pad(d.getHours())}:${pad(d.getMinutes())}`
}

/** "⛄ Context ━━━━──────── 32%": the figure turns red near the limit. */
const bar = (label: string, pct: number, cells: number): string => {
  const filled = Math.round((Math.min(100, Math.max(0, pct)) / 100) * cells)
  const figure = `${Math.round(pct)}%`
  const line = cells === 0 ? '' : `${'━'.repeat(filled)}${paint(TRACK, '─'.repeat(cells - filled))} `
  return `${label} ${line}${pct >= DANGER_PCT ? paint(RED, figure) : figure}`
}

const hitColor = (pct: number) => (pct >= GOOD_HIT_PCT ? GREEN : pct >= FAIR_HIT_PCT ? YELLOW : RED)

/** "♨ 97% · 58m": the share read from the cache, and the time until it expires. */
export const cacheText = (cacheHit: number | undefined, cache: SessionUsage['promptCache'], nowMs: number): string => {
  const left = (cache?.expiresAt ?? 0) - nowMs
  if (cache && left <= 0) return paint(DIM, `${CACHE_ICON} nguội`)
  const pct = cacheHit === undefined ? undefined : Math.round(cacheHit * 100)
  const time = cache && paint(left < EXPIRES_SOON_MS ? YELLOW : DIM, left < 60_000 ? `${Math.ceil(left / 1000)}s` : duration(left))
  if (pct === undefined) return time ? `${paint(GREEN, CACHE_ICON)} ${time}` : paint(DIM, `${CACHE_ICON} --`)
  const hit = paint(hitColor(pct), `${CACHE_ICON} ${pct}%`)
  return time ? `${hit} ${paint(DIM, '·')} ${time}` : hit
}

/** What the row is drawn on. */
export type Screen = { nowMs: number; columns: number; layout: Layout }

const partTexts = (figures: Figures, theme: Theme, nowMs: number, { cells, hasLabels, hasResets }: Detail): Record<Part, string | undefined> => {
  const { usage } = figures
  const [modelIcon, contextIcon, sessionIcon, weekIcon] = theme.icons
  const session = usage.rateLimits.find(limit => limit.kind === 'five_hour')
  const week = usage.rateLimits.find(limit => limit.kind === 'seven_day')
  const label = (icon: string, name: string) => (hasLabels ? `${icon} ${name}` : icon)
  const reset = (text: string | undefined) => (hasResets && text ? ` ${text}` : '')
  return {
    model: `${modelIcon} ${modelName(figures.model)}`,
    effort: figures.effort,
    folder: figures.folder,
    branch: figures.branch,
    cost: usage.cost && `$${usage.cost.usd.toFixed(2)}`,
    time: duration(nowMs - usage.startedAt),
    speed: figures.speed,
    context: bar(label(contextIcon, 'Context'), usage.context.percent ?? 0, cells),
    session: session && bar(label(sessionIcon, 'Session'), session.percentUsed, cells) + reset(session.resetsAt && duration(Date.parse(session.resetsAt) - nowMs)),
    week: week && bar(label(weekIcon, 'Weekly'), week.percentUsed, cells) + reset(week.resetsAt && resetDay(week.resetsAt)),
    cache: cacheText(figures.cacheHit, usage.promptCache, nowMs),
  }
}

/** Break a row that is still too wide, so that no figure is cut off. */
const wrap = (parts: readonly string[], columns: number): string[] => {
  const rows: string[] = []
  for (const part of parts) {
    const last = rows.at(-1)
    const joined = last === undefined ? part : last + SEPARATOR + part
    if (last === undefined || width(joined) > columns) rows.push(part)
    else rows[rows.length - 1] = joined
  }
  return rows
}

export const statusText = (figures: Figures, theme: Theme, { nowMs, columns, layout }: Screen): string => {
  const room = columns - PADDING
  const rowsAt = (detail: Detail) => {
    const texts = partTexts(figures, theme, nowMs, detail)
    return layout.map(parts => parts.map(part => texts[part]).filter((text): text is string => text !== undefined && text !== ''))
  }
  // One row holds figures alone; the bars and their labels need the room of a second one.
  const details = layout.length === 1 ? DETAILS.slice(3) : columns >= WIDE_COLUMNS ? DETAILS : DETAILS.slice(1)
  const fitting = details.map(rowsAt).find(rows => rows.every(parts => width(parts.join(SEPARATOR)) <= room))
  return (fitting ?? rowsAt(SHORTEST)).flatMap(parts => wrap(parts, room)).join('\n')
}
