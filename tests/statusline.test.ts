import { describe, expect, mock, test } from 'claude-code/testing'
import type { RenderElement } from 'claude-code'

import { DEFAULT_LAYOUT, PARTS, changeLayout, formatLayout, parseLayout, savedLayout } from '../hooks/layout'
import { folderName, modelName, statusText } from '../hooks/statusline'
import { THEMES } from '../hooks/themes'

const T0 = 1791234610_000 // Halloween
const strip = (s: string) => s.replace(/\u001b\[[0-9;]*m/g, '')
const USAGE = {
  startedAt: T0 - 75 * 60_000,
  context: { window: 200_000, tokens: 64_000, percent: 32 },
  rateLimits: [{ kind: 'five_hour', percentUsed: 61, resetsAt: new Date(T0 + 125 * 60_000).toISOString() }, { kind: 'seven_day', percentUsed: 85 }],
  cost: { usd: 1.234 },
}
const WIDE = { nowMs: T0, columns: 140, layout: DEFAULT_LAYOUT }
const MIN = 60_000

describe('status line text', () => {
  test('all figures', () => {
    const text = statusText({ usage: USAGE, model: 'claude-opus-5-6', folder: 'my-app', branch: 'main', effort: 'medium', cacheHit: 0.97 }, THEMES[0], WIDE)
    expect(strip(text)).toBe(
      '🎅 Opus 5.6 | medium | my-app | main | $1.23 | 1h 15m\n' +
      '⛄ Context ━━━━──────── 32% | 🔔 Session ━━━━━━━───── 61% 2h 05m | 🎁 Weekly ━━━━━━━━━━── 85% | ♨ 97%',
    )
    expect(text).toContain('\u001b[38;2;255;85;85m85%')
  })

  test('a figure that is not known is left out; a narrow terminal gets short bars', () => {
    const text = statusText({ usage: { startedAt: T0, context: { window: 200_000 }, rateLimits: [] }, model: 'x', folder: 'a' }, THEMES[0], { ...WIDE, columns: 80 })
    expect(strip(text)).toBe('🎅 x | a | 0m\n⛄ Context ────── 0% | ♨ --')
  })

  test('cache: the share and the time left, then cold', () => {
    const cache = (leftMs: number | undefined, cacheHit?: number) => strip(statusText(
      { usage: { ...USAGE, promptCache: { isWarm: true, ttl: '1h', expiresAt: leftMs === undefined ? undefined : T0 + leftMs } }, model: 'x', folder: 'a', cacheHit },
      THEMES[0], { ...WIDE, layout: [['cache']] },
    ))
    expect(cache(58 * MIN, 0.97)).toBe('♨ 97% · 58m')
    expect(cache(58 * MIN)).toBe('♨ 58m')
    expect(cache(42_000, 0.5)).toBe('♨ 50% · 42s')
    expect(cache(0, 0.97)).toBe('♨ nguội')
    expect(cache(undefined, 0)).toBe('♨ nguội')
  })

  test('a layout sets the order and the rows; a row with no figure is left out', () => {
    const layout = [['cache', 'model'], ['speed'], ['folder']] as const
    expect(strip(statusText({ usage: USAGE, model: 'x', folder: 'a', cacheHit: 1 }, THEMES[0], { ...WIDE, layout }))).toBe('♨ 100% | 🎅 x\na')
  })

  test('one row gets shorter with the terminal, then wraps; no figure is lost', () => {
    const figures = { usage: USAGE, model: 'claude-opus-5-6', folder: 'my-app', branch: 'main', effort: 'medium', speed: '60 tok/s', cacheHit: 0.97 }
    const at = (columns: number) => strip(statusText(figures, THEMES[0], { ...WIDE, columns, layout: [DEFAULT_LAYOUT.flat()] }))
    expect(at(200)).toContain('⛄ Context ━━━━──────── 32%')
    expect(at(160)).toContain('⛄ Context ━━──── 32%')
    expect(at(135)).toContain('⛄ ━━──── 32%')
    expect(at(112)).toContain('⛄ 32% | 🔔 61% 2h 05m')
    for (const columns of [200, 160, 135, 112]) expect(at(columns)).not.toContain('\n')
    expect(at(60).split('\n').length).toBeGreaterThan(1)
    for (const columns of [200, 112, 60]) for (const figure of ['Opus 5.6', 'my-app', '32%', '61%', '85%', '97%']) expect(at(columns)).toContain(figure)
  })

  test('layout commands', () => {
    const after = (args: string, from = DEFAULT_LAYOUT) => {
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
    expect(strip(texts[0] ?? '')).toContain('🎃 Opus 5.6 | my-app | $1.23 | 1h 15m\n👻 Context')
    expect(runs).toBe(0)
  })
})
