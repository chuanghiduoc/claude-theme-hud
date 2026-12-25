// The one table of themes. Use only two-column emoji with no U+FE0F.

import { JOKES, VERBS } from './verbs'

export type Theme = {
  name: string
  /** The status line's four icons, same order. */
  icons: readonly [string, string, string, string]
  /** Two accent colors (hex). */
  accent: readonly [string, string]
  /** Spinner phrases of the theme, from verbs.ts. */
  verbs: readonly [string, ...string[]]
  /** Past-tense phrase for the turn's closing line: "<done> trong 3m 12s". */
  done: string
  /** Windows notification when a turn finishes. */
  notify: string
  /** Short tail on the prompt hint line. */
  hint: string
}

export const THEME_SECS = 10

export const THEMES: readonly [Theme, ...Theme[]] = [
  {
    name: 'Noel',
    icons: ['🎅', '⛄', '🔔', '🎁'],
    accent: ['#e63946', '#2a9d8f'],
    verbs: VERBS['Noel'],
    done: 'Gói xong',
    notify: '🎁 Xong việc rồi! Quà đã gói.',
    hint: 'ho ho ho',
  },
  {
    name: 'Halloween',
    icons: ['🎃', '👻', '🦇', '💀'],
    accent: ['#ff7518', '#9d4edd'],
    verbs: VERBS['Halloween'],
    done: 'Hú hồn xong',
    notify: '👻 Xong rồi! Không con bug nào dọa được ta.',
    hint: 'boo!',
  },
  {
    name: 'Tết',
    icons: ['🧧', '🏮', '🎆', '🐉'],
    accent: ['#d62828', '#fcbf49'],
    verbs: VERBS['Tết'],
    done: 'Ăn Tết xong',
    notify: '🧧 Xong rồi! Lì xì một build xanh.',
    hint: 'chúc mừng năm mới',
  },
  {
    name: 'Trung thu',
    icons: ['🥮', '🌕', '🏮', '🐰'],
    accent: ['#f4a261', '#e9c46a'],
    verbs: VERBS['Trung thu'],
    done: 'Phá cỗ xong',
    notify: '🥮 Xong rồi, mời miếng bánh nướng!',
    hint: 'rước đèn ông sao',
  },
  {
    name: 'Valentine',
    icons: ['💘', '🌹', '💌', '🍫'],
    accent: ['#ff4d6d', '#c9184a'],
    verbs: VERBS['Valentine'],
    done: 'Tỏ tình xong',
    notify: '💌 Xong rồi! Code này viết bằng cả trái tim.',
    hint: 'thả thính compiler',
  },
  {
    name: 'Mùa hè',
    icons: ['🌴', '🌞', '🌊', '🍉'],
    accent: ['#00b4d8', '#ffb703'],
    verbs: VERBS['Mùa hè'],
    done: 'Tắm biển xong',
    notify: '🍉 Xong rồi, nghỉ tay ăn miếng dưa!',
    hint: 'đi biển thôi',
  },
  {
    name: 'Vũ trụ',
    icons: ['🚀', '🌙', '⭐', '🪐'],
    accent: ['#9d4edd', '#4cc9f0'],
    verbs: VERBS['Vũ trụ'],
    done: 'Hạ cánh xong',
    notify: '🚀 Xong rồi! Houston, không có vấn đề gì.',
    hint: 'tới vô cực và xa hơn',
  },
  {
    name: 'Hacker',
    icons: ['💻', '👾', '🤖', '🔋'],
    accent: ['#00ff9c', '#00b3ff'],
    verbs: VERBS['Hacker'],
    done: 'Hack xong',
    notify: '💻 Xong rồi! Đã vào được mainframe.',
    hint: 'sudo make me a sandwich',
  },
  {
    name: 'Mèo',
    icons: ['🐱', '🐾', '🐟', '🧶'],
    accent: ['#ffb3c6', '#b8a1ff'],
    verbs: VERBS['Mèo'],
    done: 'Meo xong',
    notify: '🐱 Meo! Xong rồi, cho xin miếng pate.',
    hint: 'meo meo meo',
  },
  {
    name: 'Phở',
    icons: ['🍜', '🥢', '🍲', '🥖'],
    accent: ['#ff9f1c', '#ffe066'],
    verbs: VERBS['Phở'],
    done: 'Húp xong',
    notify: '🍜 Xong rồi! Phở nóng, mời ra ăn.',
    hint: 'một tô tái nạm gầu',
  },
  {
    name: 'Cà phê',
    icons: ['☕', '🍩', '🍪', '🥐'],
    accent: ['#d99a6c', '#f3d5b5'],
    verbs: VERBS['Cà phê'],
    done: 'Uống xong',
    notify: '☕ Xong rồi! Nghỉ tay làm ly nâu đá.',
    hint: 'thêm một ly nữa',
  },
  {
    name: 'Bóng đá',
    icons: ['⚽', '🥅', '🏆', '🥇'],
    accent: ['#38d430', '#ffd60a'],
    verbs: VERBS['Bóng đá'],
    done: 'Ghi bàn',
    notify: '⚽ VÀOOO! Xong rồi, 1-0 cho đội nhà.',
    hint: 'vô địch!',
  },
]

/** The theme at `i` (always defined: out-of-range falls back to the first). */
export const themeAt = (i: number): Theme => THEMES[i] ?? THEMES[0]

export const isPin = (v: unknown): v is number =>
  typeof v === 'number' && Number.isInteger(v) && v >= 0 && v < THEMES.length

/**
 * The pin file's text read the way the status line reads it: `$(<file)` drops
 * trailing newlines, then `^[0-9]{1,9}$` and `< THEMES.length`. Anything else (empty
 * included) means auto: null.
 */
export const parsePinText = (text: string): number | null => {
  const t = text.replace(/\n+$/, '')
  if (!/^[0-9]{1,9}$/.test(t)) return null
  const n = Number(t)
  return n < THEMES.length ? n : null
}

export const STYLES = ['accent', 'rainbow'] as const
/** Status line colors: the accents of the theme, or the full rainbow. */
export type Style = (typeof STYLES)[number]

export const DEFAULT_STYLE: Style = 'rainbow'

export const parseStyle = (text: string): Style | undefined => STYLES.find(s => s === text.trim().toLowerCase())

/** The pinned theme, or the one the clock selects. */
export const themeIndex = (epochMs: number, pin?: number | null): number =>
  isPin(pin) ? pin : Math.floor(Math.floor(epochMs / 1000) / THEME_SECS) % THEMES.length

/** Stable pick from `list` for a seed string (the engine's per-turn word). */
export const pick = <T,>(list: readonly [T, ...T[]], seed: string, salt = 0): T => {
  let h = salt
  for (let i = 0; i < seed.length; i++) h = (h * 31 + seed.charCodeAt(i)) >>> 0
  // Mix the bits. Without this, two picks from one seed are related, and some
  // entries can never be selected.
  h = Math.imul(h ^ (h >>> 15), 0x2c1b3c6d)
  h = Math.imul(h ^ (h >>> 12), 0x297a2d39)
  h = (h ^ (h >>> 15)) >>> 0
  return list[h % list.length] ?? list[0]
}

const PHRASE_MS = 10_000

/**
 * The spinner phrase: a joke or a phrase of the theme, half each. It is stable for
 * PHRASE_MS, then another one follows. `turnStartMs` makes each turn different.
 */
export const spinnerPhrase = (theme: Theme, word: string, turnStartMs: number, nowMs: number): string => {
  const seed = `${Math.floor((nowMs - turnStartMs) / PHRASE_MS)}:${turnStartMs}:${word}`
  return pick([theme.verbs, JOKES], seed, 3) === JOKES ? pick(JOKES, seed, 7) : pick(theme.verbs, seed, 7)
}

/**
 * Output-token generation speed as `84.9` (tok/s), one decimal like the
 * reference UI. null when it cannot be computed (no tokens, no time).
 */
export const formatTokPerSec = (outputTokens: number, durationMs: number): string | null => {
  if (!Number.isFinite(outputTokens) || !Number.isFinite(durationMs)) return null
  if (outputTokens <= 0 || durationMs <= 0) return null
  return (outputTokens / (durationMs / 1000)).toFixed(1)
}

/**
 * The LIVE tok/s while a turn streams: the engine exposes no running token
 * count to a plugin, so output tokens are estimated from the streamed
 * characters (~4 chars/token) over the elapsed time. Returns the raw rate (the
 * spinner rounds it); null when it cannot be computed. Note: the spinner hook
 * fires only when the engine's props change (~0.3-1x/s, not per frame), so this
 * number updates a few times per turn and cannot be smoothly animated.
 */
export const liveTokPerSecValue = (chars: number, elapsedMs: number): number | null => {
  if (!Number.isFinite(chars) || !Number.isFinite(elapsedMs)) return null
  if (chars <= 0 || elapsedMs <= 0) return null
  return chars / 4 / (elapsedMs / 1000)
}

/** `3s`, `1m 4s`, `1h 2m 3s`. */
export const formatDuration = (ms: number): string => {
  const total = Math.max(0, Math.round(ms / 1000))
  const h = Math.floor(total / 3600)
  const m = Math.floor((total % 3600) / 60)
  const s = total % 60
  if (h > 0) return `${h}h ${m}m ${s}s`
  if (m > 0) return `${m}m ${s}s`
  return `${s}s`
}

const fold = (s: string) =>
  s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/\s+/g, '')

/** "3" -> 2, "tet" / "Tết" -> 2, "trung thu" -> 3; undefined when unknown. */
export const parseTheme = (arg: string): number | undefined => {
  const a = arg.trim()
  if (/^\d+$/.test(a)) {
    const n = Number(a) - 1
    return isPin(n) ? n : undefined
  }
  const i = THEMES.findIndex(t => fold(t.name) === fold(a))
  return i < 0 ? undefined : i
}
