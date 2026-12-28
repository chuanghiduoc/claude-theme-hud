import { describe, expect, test } from 'claude-code/testing'

import { RINGS, ringBottom, ringGlow, ringTop } from '../hooks/ring'
import { draftRows, frameRow } from '../hooks/frame'
import { bandRows, sceneCells, stripRow } from '../hooks/scene'
import type { SceneState } from '../hooks/scene'
import { THEMES } from '../hooks/themes'

const state = (i: number, over: Partial<SceneState> = {}): SceneState => ({
  theme: THEMES[i] ?? THEMES[0], columns: 100, fill: 0.46, isWorking: true, time: 3.2, distance: 40, speed: 0.6,
  party: 0, sparks: [], spriteOf: () => undefined, ...over,
})
const BYTES_PER_CELL = 12
const base64Length = (bytes: number) => Math.ceil(bytes / 3) * 4

describe('the frame', () => {
  test('each style fills the row for each theme and fill', () => {
    for (const frame of ['trip', 'wave', 'tags'] as const) {
      for (const theme of THEMES) {
        for (const fill of [0, 0.5, 1, 1.3]) {
          for (const columns of [50, 160]) {
            const { cells, icons } = frameRow(frame, { theme, columns, fill, isWorking: true, time: 1.5 })
            expect(cells, `${frame} ${theme.name} ${fill} ${columns}`).toHaveLength(columns)
            for (const { left } of icons) expect(left >= 0 && left + 2 <= columns, `${frame} ${theme.name} ${left}`).toBe(true)
          }
        }
      }
    }
  })

  test('neon: each style fills its rows, with the name and the tag on the upper line', () => {
    for (const theme of THEMES) {
      for (const columns of [50, 160]) {
        for (const time of [0, 3.3, 9.1]) {
          const ring = { theme, columns, isWorking: true, time, phase: time * 18, colorAt: () => [200, 80, 90] as const, tag: '\u001b[38;2;80;250;123m♨ 97%\u001b[0m' }
          for (const style of RINGS) {
            const { cells, icons } = ringTop(style, ring)
            const text = cells.map(cell => cell.char).join('')
            expect(cells, theme.name).toHaveLength(columns)
            expect(text).toContain(theme.name.normalize('NFC'))
            expect(text).toContain('♨ 97%')
            for (const { left } of icons) expect(left >= 0 && left + 2 <= columns, theme.name).toBe(true)
          }
          expect(ringBottom(ring)).toHaveLength(columns)
          expect(ringGlow(ring, 3)).toHaveLength(columns * 3)
        }
      }
    }
  })

  test('draftRows counts the rows of the prompt box', () => {
    for (const [text, want] of [['', 1], ['abc', 1], ['a\nb', 2], ['x'.repeat(10), 1], ['x'.repeat(11), 2], ['aaaa bbbb cccc', 2], ['a\n\nb', 3]] as const) {
      expect(draftRows(text, 10), JSON.stringify(text)).toBe(want)
    }
  })
})

describe('the scenes', () => {
  test('rows for each mode', () => {
    expect([bandRows('off', true), bandRows('slim', true), bandRows('auto', false), bandRows('auto', true), bandRows('big', false)]).toEqual([0, 0, 0, 4, 7])
  })

  test('all 30 draw in both heights and as a strip', () => {
    for (let i = 0; i < 30; i++) {
      for (const rows of [4, 7]) expect(sceneCells(state(i, { party: 0.5, sparks: [{ x: 9, at: 3 }] }), rows)).toHaveLength(base64Length(100 * rows * BYTES_PER_CELL))
      expect(stripRow(state(i, { fill: 0.9 })).cells).toHaveLength(100)
    }
  })
})
