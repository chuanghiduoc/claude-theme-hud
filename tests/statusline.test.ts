import { describe, expect, mock, test } from 'claude-code/testing'
import type { RenderElement } from 'claude-code'

import { DEFAULT_LAYOUT, PARTS, TWO_ROWS, changeLayout, formatLayout, parseLayout, savedLayout } from '../hooks/layout'
import type { Layout } from '../hooks/layout'
import { folderName, modelName, statusText } from '../hooks/statusline'
import { THEMES, themeAt, themeIndex } from '../hooks/themes'

const T0 = 1791234610_000
const strip = (s: string) => s.replace(/\u001b\[[0-9;]*m/g, '')
const USAGE = {
  startedAt: T0 - 75 * 60_000,
  context: { window: 200_000, tokens: 64_000, percent: 32 },
  rateLimits: [{ kind: 'five_hour', percentUsed: 61, resetsAt: new Date(T0 + 125 * 60_000).toISOString() }, { kind: 'seven_day', percentUsed: 85 }],
  cost: { usd: 1.234 },
}
const WIDE = { nowMs: T0, columns: 140, layout: TWO_ROWS }
const MIN = 60_000

describe('status line text', () => {
  test('all figures', () => {
    const text = statusText({ usage: USAGE, model: 'claude-opus-5-6', folder: 'my-app', branch: 'main', effort: 'medium', cacheHit: 0.97 }, THEMES[0], WIDE)
    expect(strip(text)).toBe(
      '🎅 Opus 5.6 | medium | my-app | main | $1.23 | 1h 15m\n' +
      '⛄ ctx ━━━━──────── 32% | 5h ━━━━━━━───── 61% (còn 2h 05m) | 7d ━━━━━━━━━━── 85% | 💾 Cache 97%',
    )
    expect(text).toContain('\u001b[38;2;255;85;85m85%')
  })

  test('a figure that is not known is left out; a narrow terminal gets short bars', () => {
    const text = statusText({ usage: { startedAt: T0, context: { window: 200_000 }, rateLimits: [] }, model: 'x', folder: 'a' }, THEMES[0], { ...WIDE, columns: 80 })
    expect(strip(text)).toBe('🎅 x | a | 0m\n⛄ ctx ────── 0% | 💾 Cache --')
  })

  test('cache: the share and the time left, then cold', () => {
    const cache = (leftMs: number | undefined, cacheHit?: number) => strip(statusText(
      { usage: { ...USAGE, promptCache: { isWarm: true, ttl: '1h', expiresAt: leftMs === undefined ? undefined : T0 + leftMs } }, model: 'x', folder: 'a', cacheHit },
      THEMES[0], { ...WIDE, layout: [['cache']] },
    ))
    expect(cache(58 * MIN, 0.97)).toBe('💾 Cache 97% · còn 58m')
    expect(cache(58 * MIN)).toBe('💾 Cache còn 58m')
    expect(cache(42_000, 0.5)).toBe('💾 Cache 50% · còn 42s')
    expect(cache(0, 0.97)).toBe('💾 Cache nguội')
    expect(cache(undefined, 0)).toBe('💾 Cache nguội')
  })

  test('a layout sets the order and the rows; a row with no figure is left out', () => {
    const layout = [['cache', 'model'], ['speed'], ['folder']] as const
    expect(strip(statusText({ usage: USAGE, model: 'x', folder: 'a', cacheHit: 1 }, THEMES[0], { ...WIDE, layout }))).toBe('💾 Cache 100% | 🎅 x\na')
  })

  test('the default: one row of figures, with no bar', () => {
    const text = statusText({ usage: USAGE, model: 'claude-opus-5-6', folder: 'my-app', branch: 'main', effort: 'medium', speed: '60 tok/s', cacheHit: 0.97 }, THEMES[0], { ...WIDE, columns: 200, layout: DEFAULT_LAYOUT })
    expect(strip(text)).toBe('🎅 Opus 5.6 | medium | my-app | main | 60 tok/s | ⛄ ctx 32% | 5h 61% (còn 2h 05m) | 7d 85%')
    // Narrower: the reset times go, then the row wraps; the names stay.
    const at = (columns: number) => strip(statusText({ usage: USAGE, model: 'x', folder: 'a', cacheHit: 0.97 }, THEMES[0], { ...WIDE, columns, layout: DEFAULT_LAYOUT }))
    expect(at(50)).toBe('🎅 x | a | ⛄ ctx 32% | 5h 61% | 7d 85%')
    expect(at(32)).toBe('🎅 x | a | ⛄ ctx 32%\n5h 61% | 7d 85%')
  })

  test('the weekly limit names the day, the date and the time of its reset', () => {
    const week = (day: number) => strip(statusText(
      { usage: { ...USAGE, rateLimits: [{ kind: 'seven_day', percentUsed: 5, resetsAt: new Date(2026, 1, day, 12, 0).toISOString() }] }, model: 'x', folder: 'a' },
      THEMES[0], { ...WIDE, layout: [['week']] },
    ))
    expect(week(4)).toBe('7d 5% (Thứ 4 04/02 12:00)')
    expect(week(1)).toBe('7d 5% (Chủ nhật 01/02 12:00)')
  })

  test('two rows get shorter with the terminal, then wrap; no figure is lost', () => {
    const figures = { usage: USAGE, model: 'claude-opus-5-6', folder: 'my-app', branch: 'main', effort: 'medium', speed: '60 tok/s', cacheHit: 0.97 }
    const at = (columns: number) => strip(statusText(figures, THEMES[0], { ...WIDE, columns, layout: TWO_ROWS }))
    expect(at(200)).toContain('⛄ ctx ━━━━──────── 32%')
    expect(at(110)).toContain('⛄ ctx ━━──── 32%')
    expect(at(76)).toContain('⛄ ━━──── 32%')
    for (const columns of [200, 110, 76]) expect(at(columns).split('\n')).toHaveLength(2)
    expect(at(40).split('\n').length).toBeGreaterThan(2)
    for (const columns of [200, 110, 76, 40]) for (const figure of ['Opus 5.6', 'my-app', '32%', '61%', '85%', '97%']) expect(at(columns)).toContain(figure)
  })

  test('layout commands', () => {
    const after = (args: string, from: Layout = DEFAULT_LAYOUT) => {
      const result = changeLayout(from, args)
      return typeof result === 'string' ? result : formatLayout(result)
    }
    const small = savedLayout('model folder / context')
    expect(after('model, Folder / context cache')).toBe('model folder / context cache')
    expect(after('move cache 1 2', small)).toBe('model cache folder / context')
    expect(after('move folder 3', small)).toBe('model / context / folder')
    expect(after('move context 1', small)).toBe('model folder context')
    expect(after('hide folder', small)).toBe('model / context')
    expect(after('show cache', small)).toBe('model folder / context cache')
    expect(after('show model', small)).toBe('model folder / context')
    expect(after('two', small)).toBe(formatLayout(TWO_ROWS))
    expect(after('show effort', small)).toBe('model folder effort / context')
    expect(after('one', small)).toBe('model folder context')
    expect(after('reset', small)).toBe(formatLayout(DEFAULT_LAYOUT))
    for (const part of PARTS) expect(after('')).toContain(part)
    for (const bad of ['nope', 'model model', 'hide nope', 'move cache', 'move cache 0', 'move cache 5', 'move cache 1 x', 'a/b']) expect(typeof changeLayout(small, bad)).toBe('string')
    expect(typeof changeLayout([['model']], 'hide model')).toBe('string')
    expect(typeof parseLayout('model/effort/folder/branch/cost')).toBe('string')
    for (const damaged of ['', 'x y', '///']) expect(savedLayout(damaged)).toEqual(DEFAULT_LAYOUT)
  })

  test('names', () => {
    expect(modelName('claude-opus-5-6[1m]')).toBe('Opus 5.6')
    expect(modelName('claude-sonnet-4-20250514')).toBe('Sonnet 4')
    expect(modelName('opus')).toBe('opus')
    expect(folderName('C:\\work\\my-app')).toBe('my-app')
    expect(folderName('/work/my-app/')).toBe('my-app')
  })

  test('drawn with no statusLine setting; the row moves at each beat and starts no process', async ($, on) => {
    const clock = mock.clock(on, { now: T0 })
    const texts: string[] = []
    let runs = 0
    on('env.get', () => ({ value: '/home/t' }))
    on('fs.read', () => ({ value: '' }))
    on('session.start', ($, e) => ({ cwd: e.cwd }))
    on('session.usage', () => ({ value: USAGE }))
    on('session.model', () => ({ value: 'claude-opus-5-6' }))
    on('session.cwd', () => ({ value: '/work/my-app' }))
    on('vcs.detect', () => null)
    on('command.register', ($, e) => ({ value: { command: e.name } }))
    on('process.run', () => { runs++; throw new Error('no process expected') })
    on('ui.render', ($, e) => {
      if (e.component === 'StatusLine') texts.push(String(e.props.text))
      const { Text } = $.ui.resolve(e)
      return h(Text, {}, 'ENGINE') as RenderElement
    })
    await $.session.start({ cwd: '/work/my-app', surface: 'terminal', isInteractive: true })
    await clock.settle()
    await $.ui.mount({ plugin: 'theme-hud', surface: 'terminal', component: 'StatusLine', props: { text: null, isManaged: false, isWorking: false, maxRows: 5, columns: 140 } })
    for (let i = 0; i < 3; i++) await clock.advance(250)
    expect(new Set(texts).size).toBeGreaterThanOrEqual(4)
    const [model, context] = themeAt(themeIndex(T0)).icons
    expect(strip(texts[0] ?? '')).toContain(`${model} Opus 5.6 | my-app | ${context} ctx 32%`)
    expect(runs).toBe(0)
  })
})
