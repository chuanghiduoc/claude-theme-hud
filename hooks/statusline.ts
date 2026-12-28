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
const WIDE_BAR = 12
const NARROW_BAR = 6
const SEPARATOR = ' | '
const WEEKDAYS = ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7']
const RED = '255;85;85'
const TRACK = '100;100;110'

const paint = (rgb: string, text: string) => `\u001b[38;2;${rgb}m${text}\u001b[0m`
const pad = (n: number) => String(n).padStart(2, '0')
const row = (parts: ReadonlyArray<string | undefined>) => parts.filter(part => part !== undefined && part !== '').join(SEPARATOR)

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
  return `${label} ${'━'.repeat(filled)}${paint(TRACK, '─'.repeat(cells - filled))} ${pct >= DANGER_PCT ? paint(RED, figure) : figure}`
}

/** "cache 97% · 58m": the share read from the cache, and the time until it expires. */
const cacheText = (cacheHit: number | undefined, cache: SessionUsage['promptCache'], nowMs: number): string => {
  const left = (cache?.expiresAt ?? 0) - nowMs
  if (cache && left <= 0) return 'cache nguội'
  const figures = [
    cacheHit === undefined ? undefined : `${Math.round(cacheHit * 100)}%`,
    cache && (left < 60_000 ? `${Math.ceil(left / 1000)}s` : duration(left)),
  ].filter(Boolean)
  return `cache ${figures.join(' · ') || '--'}`
}

/** What the row is drawn on. */
export type Screen = { nowMs: number; columns: number; layout: Layout }

export const statusText = (figures: Figures, theme: Theme, { nowMs, columns, layout }: Screen): string => {
  const { usage } = figures
  const [modelIcon, contextIcon, sessionIcon, weekIcon] = theme.icons
  const cells = columns >= WIDE_COLUMNS ? WIDE_BAR : NARROW_BAR
  const session = usage.rateLimits.find(limit => limit.kind === 'five_hour')
  const week = usage.rateLimits.find(limit => limit.kind === 'seven_day')
  const texts: Record<Part, string | undefined> = {
    model: `${modelIcon} ${modelName(figures.model)}`,
    effort: figures.effort,
    folder: figures.folder,
    branch: figures.branch,
    cost: usage.cost && `$${usage.cost.usd.toFixed(2)}`,
    time: duration(nowMs - usage.startedAt),
    speed: figures.speed,
    context: bar(`${contextIcon} Context`, usage.context.percent ?? 0, cells),
    session: session && `${bar(`${sessionIcon} Session`, session.percentUsed, cells)}${session.resetsAt ? ` ${duration(Date.parse(session.resetsAt) - nowMs)}` : ''}`,
    week: week && `${bar(`${weekIcon} Weekly`, week.percentUsed, cells)}${week.resetsAt ? ` ${resetDay(week.resetsAt)}` : ''}`,
    cache: cacheText(figures.cacheHit, usage.promptCache, nowMs),
  }
  return layout.map(parts => row(parts.map(part => texts[part]))).filter(Boolean).join('\n')
}
