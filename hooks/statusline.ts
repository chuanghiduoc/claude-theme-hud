import type { SessionUsage } from 'claude-code'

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
  /** Share of the last turn's input that the prompt cache served, 0 to 1. */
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

export const statusText = (figures: Figures, theme: Theme, nowMs: number, columns: number): string => {
  const { usage, model, folder, branch, effort, speed, cacheHit } = figures
  const [modelIcon, contextIcon, sessionIcon, weekIcon] = theme.icons
  const cells = columns >= WIDE_COLUMNS ? WIDE_BAR : NARROW_BAR
  const session = usage.rateLimits.find(limit => limit.kind === 'five_hour')
  const week = usage.rateLimits.find(limit => limit.kind === 'seven_day')
  return [
    row([
      `${modelIcon} ${modelName(model)}`,
      effort,
      folder,
      branch,
      usage.cost && `$${usage.cost.usd.toFixed(2)}`,
      duration(nowMs - usage.startedAt),
      speed,
    ]),
    row([
      bar(`${contextIcon} Context`, usage.context.percent ?? 0, cells),
      session && `${bar(`${sessionIcon} Session`, session.percentUsed, cells)}${session.resetsAt ? ` ${duration(Date.parse(session.resetsAt) - nowMs)}` : ''}`,
      week && `${bar(`${weekIcon} Weekly`, week.percentUsed, cells)}${week.resetsAt ? ` ${resetDay(week.resetsAt)}` : ''}`,
      cacheHit === undefined ? undefined : `cache ${Math.round(cacheHit * 100)}%`,
    ]),
  ].join('\n')
}
