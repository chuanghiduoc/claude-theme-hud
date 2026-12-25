import { describe, expect, test } from 'claude-code/testing'

import { THEMES, THEME_SECS, formatDuration, formatTokPerSec, liveTokPerSecValue, parsePinText, parseStyle, parseTheme, pick, spinnerPhrase, themeIndex } from '../hooks/themes'
import { JOKES } from '../hooks/verbs'

// [epoch seconds, theme index] with THEME_SECS=10 and 12 themes.
const EPOCHS: ReadonlyArray<readonly [number, number]> = [
  [0, 0], [9, 0], [10, 1], [119, 11], [120, 0],
  [1791234610, 1], [1791234619, 1], [1791234620, 2],
]

describe('theme index', () => {
  test('12 themes, 10 s; icons the status line can swap', () => {
    expect(THEME_SECS).toBe(10)
    expect(THEMES).toHaveLength(12)
    expect(new Set(THEMES.map(t => t.icons[0])).size).toBe(THEMES.length)
    for (const t of THEMES) {
      expect(new Set(t.icons).size).toBe(4)
      for (const icon of t.icons) expect(Array.from(icon)).toHaveLength(1) // no U+FE0F
      for (const c of t.accent) expect(c).toMatch(/^#[0-9a-f]{6}$/)
    }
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
      expect(themeIndex(sec * 1000, 12)).toBe(want)
      expect(themeIndex(sec * 1000, -1)).toBe(want)
      expect(themeIndex(sec * 1000, 1.5)).toBe(want)
    }
  })

  test('pin text parses with the status line rule', () => {
    expect(parsePinText('0')).toBe(0)
    expect(parsePinText('6\n')).toBe(6)
    expect(parsePinText('06')).toBe(6)
    for (const bad of ['', '12', '-1', ' 2', 'abc', '1234567890', '2 ']) expect(parsePinText(bad), bad).toBeNull()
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
    expect(parseTheme('13')).toBeUndefined()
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

  test('phrases: no duplicate, and each one can be shown', () => {
    const everything = [...JOKES, ...THEMES.flatMap(t => t.verbs)]
    expect(new Set(everything).size).toBe(everything.length)
    const shown = new Set<string>()
    for (let turn = 0; turn < 6000; turn++) shown.add(spinnerPhrase(THEMES[0], 'Baking', turn * 61_237, turn * 61_237))
    expect(shown.size).toBe(JOKES.length + THEMES[0].verbs.length)
  })

  test('a phrase stays for 10 s, then changes', () => {
    const at = (ms: number) => spinnerPhrase(THEMES[0], 'Baking', 5_000, 5_000 + ms)
    expect(at(9_999)).toBe(at(0))
    expect(new Set([0, 1, 2, 3, 4, 5].map(i => at(i * 10_000))).size).toBeGreaterThan(3)
  })

  test('formatDuration', () => {
    expect(formatDuration(3000)).toBe('3s')
    expect(formatDuration(64000)).toBe('1m 4s')
    expect(formatDuration(192000)).toBe('3m 12s')
    expect(formatDuration(3723000)).toBe('1h 2m 3s')
  })

  test('liveTokPerSecValue', () => {
    // 400 chars ≈ 100 tokens over 2 s -> 50 (raw; the spinner rounds it).
    expect(liveTokPerSecValue(400, 2000)).toBe(50)
    expect(liveTokPerSecValue(4000, 10000)).toBe(100)
    expect(liveTokPerSecValue(410, 2000)).toBe(51.25)
    // Not computable -> null.
    expect(liveTokPerSecValue(0, 1000)).toBeNull()
    expect(liveTokPerSecValue(400, 0)).toBeNull()
    expect(liveTokPerSecValue(Number.NaN, 1000)).toBeNull()
    expect(liveTokPerSecValue(400, Number.POSITIVE_INFINITY)).toBeNull()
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
