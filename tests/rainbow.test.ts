import { describe, expect, test } from 'claude-code/testing'

import { animate, colorAt } from '../hooks/rainbow'

const strip = (s: string) => s.replace(/\u001b\[[0-9;]*m/g, '')
const LINE = '🎅 Opus 5.6 | medium | $1.23'

describe('status line colors', () => {
  test('the rainbow goes on below position 0', () => {
    const [before, after] = [colorAt('rainbow', 0, -5, 0), colorAt('rainbow', 0, 35, 0)].map(color => color.map(Math.round))
    expect(before).toEqual(after)
  })

  test('rainbow: starts at soft red, spaces uncolored but counted, wraps after 40 characters', () => {
    const red = '\u001b[38;2;237;110;110ma\u001b[0m'
    expect(animate('a', 0, 0, 'rainbow')).toBe(red)
    expect(animate(`${' '.repeat(40)}a`, 0, 0, 'rainbow')).toBe(`${' '.repeat(40)}${red}`)
  })

  test('only colors are added, at any time', () => {
    for (const sec of [0, 9.25, 1791234610.75]) expect(strip(animate(LINE, 0, sec, 'rainbow'))).toBe(LINE)
  })

  test('accent: starts at the first accent of the theme, half a wave later the second', () => {
    expect(animate('a', 0, 0, 'accent')).toBe('\u001b[38;2;230;57;70ma\u001b[0m')
    expect(animate('a'.repeat(17), 0, 0, 'accent')).toContain('\u001b[38;2;42;157;143ma')
  })

  test('colored text keeps its color', () => {
    const figure = '\u001b[38;2;255;85;85m85%\u001b[0m'
    expect(animate(figure, 0, 5, 'rainbow')).toBe(figure)
  })
})
