// The one table of themes. Use only two-column emoji with no U+FE0F.

import { CATALOG } from './catalog'
import { DID, JOKES, SPICY, TAILS, VERBS, WHEN, WHO } from './verbs'

/** The pixel scenes, by the name of the theme each one was drawn for. */
export type SceneName = keyof typeof VERBS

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
  scene: SceneName
  /** Icons (by position) of the one who walks along the context bar, and of its goal. */
  hero: 0 | 1 | 2 | 3
  goal: 0 | 1 | 2 | 3
}

export const THEME_SECS = 10

const FIRST_THEMES: readonly [Theme, ...Theme[]] = [
  {
    name: 'Noel',
    icons: ['🎅', '⛄', '🔔', '🎁'],
    accent: ['#e63946', '#2a9d8f'],
    verbs: VERBS['Noel'],
    done: 'Gói xong',
    notify: '🎁 Xong việc rồi! Quà đã gói.',
    hint: 'ho ho ho',
    scene: 'Noel',
    hero: 0,
    goal: 3,
  },
  {
    name: 'Halloween',
    icons: ['🎃', '👻', '🦇', '💀'],
    accent: ['#ff7518', '#9d4edd'],
    verbs: VERBS['Halloween'],
    done: 'Hú hồn xong',
    notify: '👻 Xong rồi! Không con bug nào dọa được ta.',
    hint: 'boo!',
    scene: 'Halloween',
    hero: 1,
    goal: 0,
  },
  {
    name: 'Tết',
    icons: ['🧧', '🏮', '🎆', '🐉'],
    accent: ['#d62828', '#fcbf49'],
    verbs: VERBS['Tết'],
    done: 'Ăn Tết xong',
    notify: '🧧 Xong rồi! Lì xì một build xanh.',
    hint: 'chúc mừng năm mới',
    scene: 'Tết',
    hero: 3,
    goal: 0,
  },
  {
    name: 'Trung thu',
    icons: ['🥮', '🌕', '🏮', '🐰'],
    accent: ['#f4a261', '#e9c46a'],
    verbs: VERBS['Trung thu'],
    done: 'Phá cỗ xong',
    notify: '🥮 Xong rồi, mời miếng bánh nướng!',
    hint: 'rước đèn ông sao',
    scene: 'Trung thu',
    hero: 3,
    goal: 0,
  },
  {
    name: 'Valentine',
    icons: ['💘', '🌹', '💌', '🍫'],
    accent: ['#ff4d6d', '#c9184a'],
    verbs: VERBS['Valentine'],
    done: 'Tỏ tình xong',
    notify: '💌 Xong rồi! Code này viết bằng cả trái tim.',
    hint: 'thả thính compiler',
    scene: 'Valentine',
    hero: 2,
    goal: 0,
  },
  {
    name: 'Mùa hè',
    icons: ['🌴', '🌞', '🌊', '🍉'],
    accent: ['#00b4d8', '#ffb703'],
    verbs: VERBS['Mùa hè'],
    done: 'Tắm biển xong',
    notify: '🍉 Xong rồi, nghỉ tay ăn miếng dưa!',
    hint: 'đi biển thôi',
    scene: 'Mùa hè',
    hero: 3,
    goal: 0,
  },
  {
    name: 'Vũ trụ',
    icons: ['🚀', '🌙', '⭐', '🪐'],
    accent: ['#9d4edd', '#4cc9f0'],
    verbs: VERBS['Vũ trụ'],
    done: 'Hạ cánh xong',
    notify: '🚀 Xong rồi! Houston, không có vấn đề gì.',
    hint: 'tới vô cực và xa hơn',
    scene: 'Vũ trụ',
    hero: 0,
    goal: 3,
  },
  {
    name: 'Hacker',
    icons: ['💻', '👾', '🤖', '🔋'],
    accent: ['#00ff9c', '#00b3ff'],
    verbs: VERBS['Hacker'],
    done: 'Hack xong',
    notify: '💻 Xong rồi! Đã vào được mainframe.',
    hint: 'sudo make me a sandwich',
    scene: 'Hacker',
    hero: 1,
    goal: 0,
  },
  {
    name: 'Mèo',
    icons: ['🐱', '🐾', '🐟', '🧶'],
    accent: ['#ffb3c6', '#b8a1ff'],
    verbs: VERBS['Mèo'],
    done: 'Meo xong',
    notify: '🐱 Meo! Xong rồi, cho xin miếng pate.',
    hint: 'meo meo meo',
    scene: 'Mèo',
    hero: 0,
    goal: 2,
  },
  {
    name: 'Phở',
    icons: ['🍜', '🥢', '🍲', '🥖'],
    accent: ['#ff9f1c', '#ffe066'],
    verbs: VERBS['Phở'],
    done: 'Húp xong',
    notify: '🍜 Xong rồi! Phở nóng, mời ra ăn.',
    hint: 'một tô tái nạm gầu',
    scene: 'Phở',
    hero: 1,
    goal: 0,
  },
  {
    name: 'Cà phê',
    icons: ['☕', '🍩', '🍪', '🥐'],
    accent: ['#d99a6c', '#f3d5b5'],
    verbs: VERBS['Cà phê'],
    done: 'Uống xong',
    notify: '☕ Xong rồi! Nghỉ tay làm ly nâu đá.',
    hint: 'thêm một ly nữa',
    scene: 'Cà phê',
    hero: 1,
    goal: 0,
  },
  {
    name: 'Bóng đá',
    icons: ['⚽', '🥅', '🏆', '🥇'],
    accent: ['#38d430', '#ffd60a'],
    verbs: VERBS['Bóng đá'],
    done: 'Ghi bàn',
    notify: '⚽ VÀOOO! Xong rồi, 1-0 cho đội nhà.',
    hint: 'vô địch!',
    scene: 'Bóng đá',
    hero: 0,
    goal: 1,
  },
  {
    name: 'Đại dương',
    icons: ['🐙', '🐬', '🐳', '🦀'],
    accent: ['#0077b6', '#48cae4'],
    verbs: VERBS['Đại dương'],
    done: 'Lặn xong',
    notify: '🐙 Xong rồi! Vớt được ngọc rồi nè.',
    hint: 'cá mập cắn cáp',
    scene: 'Đại dương',
    hero: 1,
    goal: 0,
  },
  {
    name: 'Nông trại',
    icons: ['🐮', '🐷', '🐔', '🌾'],
    accent: ['#8ac926', '#ffca3a'],
    verbs: VERBS['Nông trại'],
    done: 'Gặt xong',
    notify: '🐮 Ụm bò! Xong rồi, mời ra thu hoạch.',
    hint: 'được mùa bug',
    scene: 'Nông trại',
    hero: 1,
    goal: 3,
  },
  {
    name: 'Chó',
    icons: ['🐶', '🦴', '🐕', '🐩'],
    accent: ['#e09f3e', '#fff3b0'],
    verbs: VERBS['Chó'],
    done: 'Gâu xong',
    notify: '🐶 Gâu! Xong rồi, xoa đầu đi.',
    hint: 'ai là bé ngoan',
    scene: 'Chó',
    hero: 2,
    goal: 1,
  },
  {
    name: 'Game',
    icons: ['🎮', '👑', '🎯', '🎲'],
    accent: ['#7209b7', '#f72585'],
    verbs: VERBS['Game'],
    done: 'Phá đảo',
    notify: '🎮 Xong rồi! Qua màn, đã save game.',
    hint: 'bấm Start',
    scene: 'Game',
    hero: 0,
    goal: 1,
  },
  {
    name: 'Âm nhạc',
    icons: ['🎸', '🎹', '🥁', '🎤'],
    accent: ['#ff006e', '#8338ec'],
    verbs: VERBS['Âm nhạc'],
    done: 'Diễn xong',
    notify: '🎤 Xong rồi! Xin một tràng pháo tay.',
    hint: 'một hai ba bốn',
    scene: 'Âm nhạc',
    hero: 0,
    goal: 3,
  },
  {
    name: 'Công trường',
    icons: ['🚧', '🧱', '🔨', '🚜'],
    accent: ['#ffb703', '#fb8500'],
    verbs: VERBS['Công trường'],
    done: 'Xây xong',
    notify: '🚧 Xong rồi! Mời chủ nhà nghiệm thu.',
    hint: 'đội mũ bảo hộ vào',
    scene: 'Công trường',
    hero: 3,
    goal: 1,
  },
  {
    name: 'Đi phượt',
    icons: ['🛵', '🎒', '🗻', '⛺'],
    accent: ['#43aa8b', '#f9c74f'],
    verbs: VERBS['Đi phượt'],
    done: 'Tới nơi',
    notify: '🛵 Xong rồi! Tới nơi, gạt chân chống.',
    hint: 'còn 5 cây nữa',
    scene: 'Đi phượt',
    hero: 0,
    goal: 3,
  },
  {
    name: 'Phim ảnh',
    icons: ['🎬', '🍿', '🎥', '🎭'],
    accent: ['#e63946', '#f1faee'],
    verbs: VERBS['Phim ảnh'],
    done: 'Đóng máy',
    notify: '🎬 Cắt! Xong rồi, đúp này đạt.',
    hint: 'diễn sâu vào',
    scene: 'Phim ảnh',
    hero: 1,
    goal: 0,
  },
  {
    name: 'Khủng long',
    icons: ['🦖', '🌋', '🦕', '🥚'],
    accent: ['#55a630', '#ff5400'],
    verbs: VERBS['Khủng long'],
    done: 'Gầm xong',
    notify: '🦖 Gràooo! Xong trước khi tuyệt chủng.',
    hint: 'tay ngắn code dài',
    scene: 'Khủng long',
    hero: 0,
    goal: 3,
  },
  {
    name: 'Cổ tích',
    icons: ['🦄', '🏰', '🧚', '🐸'],
    accent: ['#ff99c8', '#a9def9'],
    verbs: VERBS['Cổ tích'],
    done: 'Hoá phép xong',
    notify: '🧚 Xong rồi! Hạnh phúc mãi mãi về sau.',
    hint: 'ngày xửa ngày xưa',
    scene: 'Cổ tích',
    hero: 0,
    goal: 1,
  },
  {
    name: 'Cướp biển',
    icons: ['🦜', '⚓', '💎', '💣'],
    accent: ['#e9c46a', '#e76f51'],
    verbs: VERBS['Cướp biển'],
    done: 'Cướp xong',
    notify: '💎 Xong rồi! Kho báu đã lên tàu.',
    hint: 'arrr!',
    scene: 'Cướp biển',
    hero: 0,
    goal: 2,
  },
  {
    name: 'Phòng gym',
    icons: ['💪', '🥊', '🥗', '🏃'],
    accent: ['#ef476f', '#06d6a0'],
    verbs: VERBS['Phòng gym'],
    done: 'Tập xong',
    notify: '💪 Xong rồi! Nghỉ giữa hiệp nào.',
    hint: 'thêm một cái nữa',
    scene: 'Phòng gym',
    hero: 3,
    goal: 1,
  },
  {
    name: 'Trường học',
    icons: ['🎓', '📚', '📝', '🏫'],
    accent: ['#4895ef', '#f9dc5c'],
    verbs: VERBS['Trường học'],
    done: 'Nộp bài',
    notify: '🎓 Xong rồi! Mời cô chấm điểm.',
    hint: 'còn năm phút',
    scene: 'Trường học',
    hero: 2,
    goal: 0,
  },
  {
    name: 'Nhậu',
    icons: ['🍺', '🥜', '🍻', '🍗'],
    accent: ['#f6aa1c', '#fff1d0'],
    verbs: VERBS['Nhậu'],
    done: 'Cạn ly',
    notify: '🍻 Dzô! Xong rồi, trăm phần trăm.',
    hint: 'một hai ba dzô',
    scene: 'Nhậu',
    hero: 3,
    goal: 2,
  },
  {
    name: 'Đám cưới',
    icons: ['💍', '👰', '🥂', '💒'],
    accent: ['#ffafcc', '#ffd700'],
    verbs: VERBS['Đám cưới'],
    done: 'Rước dâu xong',
    notify: '💍 Xong rồi! Trăm năm hạnh phúc.',
    hint: 'bao giờ tới lượt',
    scene: 'Đám cưới',
    hero: 1,
    goal: 3,
  },
  {
    name: 'Vườn cây',
    icons: ['🌻', '🌱', '🐝', '🦋'],
    accent: ['#70e000', '#ffd60a'],
    verbs: VERBS['Vườn cây'],
    done: 'Hái xong',
    notify: '🌻 Xong rồi! Cây đã ra hoa.',
    hint: 'đừng tưới nhiều quá',
    scene: 'Vườn cây',
    hero: 2,
    goal: 0,
  },
  {
    name: 'Thám tử',
    icons: ['🔍', '👣', '🔦', '🔒'],
    accent: ['#90a4ae', '#ffb74d'],
    verbs: VERBS['Thám tử'],
    done: 'Phá án xong',
    notify: '🔍 Xong rồi! Hung thủ là DNS.',
    hint: 'sự thật chỉ có một',
    scene: 'Thám tử',
    hero: 2,
    goal: 3,
  },
  {
    name: 'Rừng xanh',
    icons: ['🐯', '🐵', '🐘', '🦁'],
    accent: ['#2d9d4f', '#ff9f1c'],
    verbs: VERBS['Rừng xanh'],
    done: 'Săn xong',
    notify: '🐯 Xong rồi! Vua rừng đã duyệt.',
    hint: 'khỉ đang gõ phím',
    scene: 'Rừng xanh',
    hero: 0,
    goal: 3,
  },
]

/** The themes that the scenes were drawn for. */
export const SCENE_THEMES: ReadonlySet<string> = new Set(FIRST_THEMES.map(theme => theme.name))

const isSceneName = (name: string): name is SceneName => Object.hasOwn(VERBS, name)

const parseThemeLine = (line: string): Theme => {
  const [name, iconText = '', colors = '', done, news, hint, scene = '', phrases = ''] = line.split('|')
  const [a, b, c, d] = Array.from(iconText)
  const [from, to] = colors.split(' ')
  const [verb, ...verbs] = phrases.split(';')
  if (!name || !a || !b || !c || !d || !from || !to || !done || !news || !hint || !verb || !isSceneName(scene)) {
    throw new Error(`theme-hud: a bad line in catalog.ts: ${line.slice(0, 60)}`)
  }
  return { name, icons: [a, b, c, d], accent: [from, to], verbs: [verb, ...verbs], done, notify: `${a} ${news}`, hint, scene, hero: 0, goal: 3 }
}

export const THEMES: readonly [Theme, ...Theme[]] = [...FIRST_THEMES, ...CATALOG.trim().split('\n').map(parseThemeLine)]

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

// Neighbors in the table are alike, so the clock steps over it. A prime, so each theme gets its turn.
const THEME_STEP = 211

/** The pinned theme, or the one the clock selects. */
export const themeIndex = (epochMs: number, pin?: number | null): number =>
  isPin(pin) ? pin : (Math.floor(Math.floor(epochMs / 1000) / THEME_SECS) * THEME_STEP) % THEMES.length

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

const MIX_WORDS = 7
/** The phrases of the theme that can take an ending of `TAILS`. */
export const shortVerbs = (theme: Theme): readonly string[] => theme.verbs.filter(verb => !verb.includes(',') && verb.split(' ').length <= MIX_WORDS)

const withTail = (theme: Theme, seed: string): string => {
  const [first = theme.verbs[0], ...rest] = shortVerbs(theme)
  return pick([first, ...rest], seed, 7) + pick(TAILS, seed, 13)
}
const absurd = (seed: string): string => `${pick(WHO, seed, 7)} ${pick(DID, seed, 13)} ${pick(WHEN, seed, 29)}`

// Themes about children and school never show a double meaning.
const CHILD_THEMES: ReadonlySet<string> = new Set([
  'Em bé', 'Tuổi dậy thì', 'Anh em trong nhà', 'Lớp mẫu giáo', 'Ra chơi', 'Tiết thể dục', 'Quốc tế Thiếu nhi', 'Cầu trượt', 'Lì xì',
  'Nhảy dây', 'Trốn tìm', 'Bắn bi', 'Ô ăn quan', 'Thả diều', 'Con quay', 'Cúp học', 'Bánh sinh nhật', 'Lego', 'Doraemon', 'Hoạt hình',
  'Naruto', 'Bắt Pokemon', 'Conan', 'Mẹ', 'Bố', 'Bà ngoại', 'Tấm Cám', 'Công viên giải trí', 'Sở thú',
])
const isForChildren = (theme: Theme) => theme.scene === 'Trường học' || CHILD_THEMES.has(theme.name)

type Source = 'verbs' | 'jokes' | 'tail' | 'absurd' | 'spicy'
// How often each kind of phrase comes: the written ones first.
const SOURCES: readonly [Source, ...Source[]] = ['verbs', 'verbs', 'verbs', 'verbs', 'jokes', 'jokes', 'jokes', 'jokes', 'tail', 'absurd', 'absurd', 'spicy']

export type PhraseTime = { turnStartMs: number; nowMs: number; isSpicy: boolean }

/**
 * The spinner phrase: one of the theme or a joke. It is stable for PHRASE_MS,
 * then another one follows. `turnStartMs` makes each turn different.
 */
export const spinnerPhrase = (theme: Theme, word: string, { turnStartMs, nowMs, isSpicy }: PhraseTime): string => {
  const seed = `${Math.floor((nowMs - turnStartMs) / PHRASE_MS)}:${turnStartMs}:${word}`
  const source = pick(SOURCES, seed, 3)
  switch (source) {
    case 'verbs': return pick(theme.verbs, seed, 7)
    case 'jokes': return pick(JOKES, seed, 7)
    case 'tail': return withTail(theme, seed)
    case 'absurd': return absurd(seed)
    case 'spicy': return pick(isSpicy && !isForChildren(theme) ? SPICY : JOKES, seed, 7)
  }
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

/** The themes whose name holds the text, by index: `banh` finds each cake. */
export const findThemes = (text: string): readonly number[] => {
  const wanted = fold(text)
  return THEMES.flatMap((theme, i) => (fold(theme.name).includes(wanted) ? [i] : []))
}
