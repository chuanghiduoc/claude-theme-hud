import { describe, expect, test } from 'claude-code/testing'

import { SCENES } from '../hooks/scenes'
import { THEMES, THEME_SECS, findThemes, formatDuration, formatTokPerSec, parsePinText, parseStyle, parseTheme, pick, shortVerbs, spinnerPhrase, themeIndex } from '../hooks/themes'
import { DID, JOKES, SPICY, TAILS, WHEN, WHO } from '../hooks/verbs'

// [epoch seconds, theme index] with THEME_SECS=10, 500 themes and a step of 211.
const EPOCHS: ReadonlyArray<readonly [number, number]> = [
  [0, 0], [9, 0], [10, 211], [20, 422], [30, 133], [4999, 289], [5000, 0],
  [1791234610, 271], [1791234619, 271], [1791234620, 482],
]

describe('theme index', () => {
  test('500 themes, 10 s; icons of one character, and a scene for each', () => {
    expect(THEME_SECS).toBe(10)
    expect(THEMES).toHaveLength(500)
    expect(new Set(THEMES.map(t => t.name)).size).toBe(THEMES.length)
    for (const t of THEMES) {
      expect(new Set(t.icons).size).toBe(4)
      for (const icon of t.icons) expect(Array.from(icon)).toHaveLength(1) // no U+FE0F
      expect(SCENES[t.scene]).toBeDefined()
      for (const c of t.accent) expect(c).toMatch(/^#[0-9a-f]{6}$/)
    }
  })

  test('each theme gets its turn', () => {
    expect(new Set(THEMES.map((_, i) => themeIndex(i * THEME_SECS * 1000))).size).toBe(THEMES.length)
  })

  test('the clock selects the theme (any millisecond within the second)', () => {
    for (const [sec, want] of EPOCHS) {
      expect(themeIndex(sec * 1000), `epoch ${sec}`).toBe(want)
      expect(themeIndex(sec * 1000 + 999), `epoch ${sec}.999`).toBe(want)
    }
  })

  test('a valid pin overrides the clock; an invalid one is ignored', () => {
    for (const [sec, want] of EPOCHS) {
      expect(themeIndex(sec * 1000, 5)).toBe(5)
      expect(themeIndex(sec * 1000, null)).toBe(want)
      expect(themeIndex(sec * 1000, THEMES.length)).toBe(want)
      expect(themeIndex(sec * 1000, -1)).toBe(want)
      expect(themeIndex(sec * 1000, 1.5)).toBe(want)
    }
  })

  test('pin text parses with the status line rule', () => {
    expect(parsePinText('0')).toBe(0)
    expect(parsePinText('6\n')).toBe(6)
    expect(parsePinText('06')).toBe(6)
    for (const bad of ['', '500', '-1', ' 2', 'abc', '1234567890', '2 ']) expect(parsePinText(bad), bad).toBeNull()
  })

  test('Date is available in the hooks environment', () => {
    expect(typeof Date.now()).toBe('number')
  })
})

describe('helpers', () => {
  test('parseTheme takes numbers and accent-free names', () => {
    expect(parseTheme('1')).toBe(0)
    expect(parseTheme('7')).toBe(6)
    expect(parseTheme('0')).toBeUndefined()
    expect(parseTheme('501')).toBeUndefined()
    expect(parseTheme('ca phe')).toBe(10)
    expect(parseTheme('Tết')).toBe(2)
    expect(parseTheme('tet')).toBe(2)
    expect(parseTheme('trung thu')).toBe(3)
    expect(parseTheme('MUA HE')).toBe(5)
    expect(parseTheme('vũ trụ')).toBe(6)
    expect(parseTheme('xyz')).toBeUndefined()
  })

  test('parseStyle', () => {
    expect(parseStyle(' Rainbow\n')).toBe('rainbow')
    expect(parseStyle('')).toBeUndefined()
  })

  test('pick is stable for a seed', () => {
    const verbs = THEMES[0].verbs
    expect(pick(verbs, 'Sauteing')).toBe(pick(verbs, 'Sauteing'))
    expect(verbs).toContain(pick(verbs, 'Baking', 7))
  })

  test('findThemes ignores accents', () => {
    expect(findThemes('ca phe')).toContain(10)
    expect(findThemes('zzzz')).toHaveLength(0)
  })

  test('phrases: no duplicate, more than 8,500 written by hand', () => {
    const everything = [...JOKES, ...SPICY, ...THEMES.flatMap(t => t.verbs)]
    expect(new Set(everything).size).toBe(everything.length)
    expect(everything.length).toBeGreaterThan(8_500)
    expect(WHO.length * DID.length * WHEN.length).toBeGreaterThan(100_000)
    for (const t of THEMES) expect(shortVerbs(t).length, t.name).toBeGreaterThan(0)
    for (const tail of TAILS) expect(tail).toMatch(/^[, ]/)
  })

  const shown = (i: number, isSpicy: boolean, turns = 20_000) => {
    const all = new Set<string>()
    for (let turn = 0; turn < turns; turn++) all.add(spinnerPhrase(THEMES[i] ?? THEMES[0], 'Baking', { turnStartMs: turn * 61_237, nowMs: turn * 61_237, isSpicy }))
    return all
  }
  const isSpicyShown = (all: Set<string>) => SPICY.some(phrase => all.has(phrase))

  test('each written phrase can be shown', () => {
    const all = shown(0, true, 150_000)
    for (const phrase of [...THEMES[0].verbs, ...JOKES, ...SPICY]) expect(all.has(phrase), phrase).toBe(true)
  })

  test('innuendo: never when off, never in a theme about school or children', () => {
    expect(isSpicyShown(shown(0, false))).toBe(false)
    for (const name of ['truong hoc', 'em be', 'lop mau giao']) expect(isSpicyShown(shown(parseTheme(name) ?? 0, true)), name).toBe(false)
  })

  test('a phrase stays for 10 s, then changes', () => {
    const at = (ms: number) => spinnerPhrase(THEMES[0], 'Baking', { turnStartMs: 5_000, nowMs: 5_000 + ms, isSpicy: true })
    expect(at(9_999)).toBe(at(0))
    expect(new Set([0, 1, 2, 3, 4, 5].map(i => at(i * 10_000))).size).toBeGreaterThan(3)
  })

  test('formatDuration', () => {
    expect(formatDuration(3000)).toBe('3s')
    expect(formatDuration(64000)).toBe('1m 4s')
    expect(formatDuration(192000)).toBe('3m 12s')
    expect(formatDuration(3723000)).toBe('1h 2m 3s')
  })

  test('formatTokPerSec', () => {
    // 4619 output tokens over 54.4 s ≈ 84.9 tok/s (the reference UI's number).
    expect(formatTokPerSec(4619, 54400)).toBe('84.9')
    expect(formatTokPerSec(100, 1000)).toBe('100.0')
    expect(formatTokPerSec(50, 2000)).toBe('25.0')
    // Not computable → null (so the row just shows the duration).
    expect(formatTokPerSec(0, 1000)).toBeNull()
    expect(formatTokPerSec(100, 0)).toBeNull()
    expect(formatTokPerSec(-5, 1000)).toBeNull()
    expect(formatTokPerSec(Number.NaN, 1000)).toBeNull()
    expect(formatTokPerSec(100, Number.POSITIVE_INFINITY)).toBeNull()
  })
})
