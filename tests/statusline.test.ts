import { describe, expect, mock, test } from 'claude-code/testing'
import type { RenderElement } from 'claude-code'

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

describe('status line text', () => {
  test('all figures', () => {
    const text = statusText({ usage: USAGE, model: 'claude-opus-5-6', folder: 'my-app', branch: 'main', effort: 'medium', cacheHit: 0.97 }, THEMES[0], T0, 140)
    expect(strip(text)).toBe(
      '🎅 Opus 5.6 | medium | my-app | main | $1.23 | 1h 15m\n' +
      '⛄ Context ━━━━──────── 32% | 🔔 Session ━━━━━━━───── 61% 2h 05m | 🎁 Weekly ━━━━━━━━━━── 85% | cache 97%',
    )
    expect(text).toContain('\u001b[38;2;255;85;85m85%')
  })

  test('a figure that is not known is left out; a narrow terminal gets short bars', () => {
    const text = statusText({ usage: { startedAt: T0, context: { window: 200_000 }, rateLimits: [] }, model: 'x', folder: 'a' }, THEMES[0], T0, 80)
    expect(strip(text)).toBe('🎅 x | a | 0m\n⛄ Context ────── 0%')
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
