import { describe, expect, mock, test } from 'claude-code/testing'
import type { Plugin } from 'claude-code/testing'
import type { On, RenderElement } from 'claude-code'

import { cardData } from '../hooks/card'
import { DEFAULT_IDENTITY, SOUNDS, TOAST_SCRIPT, parseIdentity, toastArgv } from '../hooks/notify'
import { THEMES, spinnerPhrase, themeAt, themeIndex } from '../hooks/themes'

const PLUGIN = 'theme-hud'
const COMMAND = 'theme-hud'
const HOME = '/home/tester'
const STYLE_PATH = `${HOME}/.claude/theme-hud/style`
const PIN_PATH = `${HOME}/.claude/theme-hud/pin`
const TOAST_PATH = `${HOME}/.claude/theme-hud/toast.ps1`
const SYSROOT = 'C:\\Windows'
// On Windows the engine's fs makes `/home/tester/x` into `C:\home\tester\x`;
// keying the in-memory files by this form keeps the tests the same on any OS.
const norm = (p: string) => p.replace(/\\/g, '/').replace(/^[A-Za-z]:/, '')
const T0 = 1791234610_000
// The themes that the clock selects at T0, then 10 s and 20 s later.
const [NOW, NEXT, THIRD] = [themeIndex(T0), themeIndex(T0 + 10_000), themeIndex(T0 + 20_000)]
const SURFACES = ['terminal', 'desktop'] as const

type World = {
  files: Record<string, string>
  writes: Array<{ path: string; text: string }>
  toasts: string[]
  runs: string[][]
  logs: string[]
  reads: number
  seen: Record<string, any>
  draws: Record<string, number>
  clock: ReturnType<typeof mock.clock>
}

type WorldOptions = { files?: Record<string, string>; now?: number; failWrite?: boolean; refuseRegister?: boolean; failRun?: boolean; toastExit?: number; toastHangs?: boolean }

// The engine beneath the plugin: an in-memory file system, HOME, a mocked
// clock, recorded toasts and debug logs, and the engine's own drawing of each
// component replaced by a marker tree that records the props handed down.
const world = (on: On, opts: WorldOptions = {}): World => {
  const w: World = {
    files: { ...opts.files }, writes: [], toasts: [], runs: [], logs: [], reads: 0, seen: {}, draws: {},
    clock: mock.clock(on, { now: opts.now ?? T0 }),
  }
  on('env.get', ($, e) => ({ value: e.name === 'HOME' ? HOME : e.name === 'SystemRoot' ? SYSROOT : undefined }))
  // The plugin's own images are on the disk.
  on('fs.exists', ($, e) => ({ value: norm(e.path) in w.files || /\/assets\/emojis\/noto\/emoji_u1f(525|680)\.png$/.test(norm(e.path)) }))
  on('fs.read', ($, e) => {
    w.reads++
    const text = w.files[norm(e.path)]
    if (text === undefined) throw new Error(`ENOENT: ${e.path}`)
    return { value: text }
  })
  on('fs.write', ($, e) => {
    if (opts.failWrite) throw new Error('EACCES: permission denied')
    w.files[norm(e.path)] = e.text
    w.writes.push({ path: norm(e.path), text: e.text })
    return { value: undefined }
  })
  on('fs.copy', ($, e: any) => { w.files[norm(e.to)] = 'image'; return { value: undefined } })
  on('session.start', ($, e) => ({ cwd: e.cwd }))
  on('command.register', ($, e) => {
    if (opts.refuseRegister) throw new Error(`"/${e.name}" refused: it is a built-in`)
    return { value: { command: e.name } }
  })
  on('command.run', ($, e) => ({ text: `ENGINE /${e.command}` }))
  on('ui.toast', ($, e) => { w.toasts.push(e.text); return { value: undefined } })
  on('process.run', ($, e) => {
    w.runs.push([...e.argv])
    if (opts.failRun) throw new Error('spawn failed')
    if (e.argv[0]?.endsWith('powershell.exe')) {
      if (opts.toastHangs) throw new Error('process.run: still running after 10000 ms')
      return { value: { exitCode: opts.toastExit ?? 0, stdout: '', stderr: '', isStdoutTruncated: false, isStderrTruncated: false } }
    }
    return { value: { exitCode: 0, stdout: '', stderr: '', isStdoutTruncated: false, isStderrTruncated: false } }
  })
  on('ui.log', ($, e) => { w.logs.push(e.text); return { value: undefined } })
  on('turn.complete', ($, e) => ({ text: e.answer }))
  on('ui.render', ($, e) => {
    w.seen[e.component] = e.props
    w.draws[e.component] = (w.draws[e.component] ?? 0) + 1
    const { Text } = $.ui.resolve(e)
    return h(Text, {}, `ENGINE ${e.component}`) as RenderElement
  })
  return w
}

// Sits above theme-hud and logs every TurnDuration draw it passes down, so a
// test can count the plugin's TurnDuration redraws (theme-hud never calls next there).
const SPY: Plugin = {
  name: 'spy',
  tier: 'prepend',
  register(on) {
    on('ui.render', { component: 'TurnDuration' }, ($, e, next) => {
      $.ui.log(`spy TurnDuration ${e.requestId}`, { to: 'debug' })
      return next(e)
    })
  },
}

const start = ($: any) => $.session.start({ cwd: '/tmp/x', surface: 'terminal', isInteractive: true })
const run = ($: any, command: string, args: string) => $.command.run({ command, args })
const theme = ($: any, args: string) => run($, COMMAND, args)
const label = (i: number) => `${themeAt(i).icons[0]} ${themeAt(i).name}`
const mode = ($: any) => $.ui.mount({ plugin: PLUGIN, surface: 'terminal', component: 'SessionMode', props: { modes: [] } })

const SPINNER = { word: 'Sauteing', message: null, suffix: '…', mode: 'responding' } as const
const VIEWPORT = { columns: 85, rows: 30 }
const HINT = '⏵⏵ accept edits on (shift+tab to cycle) · ? for shortcuts'

describe('/theme-hud command and the pin file', () => {
  test('bare /theme-hud shows the settings; list and find show themes', async ($, on) => {
    world(on)
    await start($)
    const { text } = await theme($, '')
    expect(text).toContain('tự xoay')
    expect(text).toContain(`Đang hiện: ${NOW + 1} ${label(NOW)}`)
    expect(text.split('\n').length).toBeLessThan(16)
    const list = (await theme($, 'list')).text
    for (const t of THEMES) expect(list).toContain(t.name)
    expect((await theme($, 'find noel')).text).toContain('1 🎅 Noel')
  })

  test('the built-in /theme is left to the engine', async ($, on) => {
    const w = world(on)
    await start($)
    expect((await run($, 'theme', 'auto')).text).toBe('ENGINE /theme')
    expect(w.writes).toHaveLength(0)
  })

  test('pin by number and name, auto: one-line answers, the file is the only store', async ($, on) => {
    const w = world(on)
    await start($)

    expect((await theme($, '3')).text).toBe('Đã ghim 🧧 Tết.')
    expect(w.files[PIN_PATH]).toBe('2')
    await mode($)
    expect(w.seen.SessionMode.modes).toEqual([label(2)])

    expect((await theme($, 'trung thu')).text).toBe('Đã ghim 🥮 Trung thu.')
    expect(w.files[PIN_PATH]).toBe('3')

    const auto = await theme($, 'auto')
    expect(auto.text).toBe('Đã bỏ ghim: chủ đề tự xoay mỗi 10s.')
    expect(w.files[PIN_PATH]).toBe('')
    expect(w.writes.map(x => x.text)).toEqual(['2', '3', ''])
  })

  test('an unknown theme writes nothing', async ($, on) => {
    const w = world(on)
    await start($)
    expect((await theme($, 'nope')).text).toContain('Không có chủ đề nào chứa "nope"')
    expect(w.writes).toHaveLength(0)
  })

  test('style: saved, listed, an unknown one is refused', async ($, on) => {
    const w = world(on)
    await start($)
    expect((await theme($, 'style rainbow')).text).toBe('Đã đổi kiểu màu: rainbow.')
    expect(w.files[STYLE_PATH]).toBe('rainbow')
    expect((await theme($, '')).text).toContain('Màu: rainbow')
    expect((await theme($, 'style neon')).text).toContain('accent | rainbow')
    expect((await theme($, 'style')).text).toContain('Đang dùng: rainbow')
    expect(w.writes).toHaveLength(1)
  })

  test('layout: saved, used by the status line, reset', async ($, on) => {
    const w = world(on)
    on('session.usage', () => ({ value: { startedAt: T0, context: { window: 200_000 }, rateLimits: [] } }))
    on('session.model', () => ({ value: 'claude-opus-5-6' }))
    on('session.cwd', () => ({ value: '/work/my-app' }))
    on('vcs.detect', () => null)
    await start($)
    await w.clock.settle()
    expect((await theme($, 'layout cache / folder')).text).toBe('Đã đổi bố cục: cache / folder')
    expect(w.files[`${HOME}/.claude/theme-hud/layout`]).toBe('cache / folder')
    await $.ui.mount({ plugin: PLUGIN, surface: 'terminal', component: 'StatusLine', props: { text: null, isManaged: false, isWorking: false, maxRows: 5, columns: 140 } })
    expect(String(w.seen.StatusLine.text).replace(/\u001b\[[0-9;]*m/g, '')).toBe('💾 Cache --\nmy-app')
    expect((await theme($, 'layout nope')).text).toContain('Không có thành phần')
    expect((await theme($, 'layout reset')).text).toBe('Đã đổi bố cục: model effort folder branch speed context session week')
  })

  test('a failed write reports it and keeps the theme', async ($, on) => {
    const w = world(on, { failWrite: true })
    await start($)
    expect((await theme($, 'noel')).text).toContain('Không ghi được file pin')
    await mode($)
    expect(w.seen.SessionMode.modes).toEqual([label(NOW)])
  })

  for (const [content, want] of [['4', 4], ['4\n', 4], ['0', 0], ['499', 499], ['500', NOW], ['abc', NOW], ['', NOW], [' 2', NOW], ['1234567890', NOW]] as const) {
    test(`pin file ${JSON.stringify(content)} read at session.start -> ${themeAt(want).name}`, async ($, on) => {
      const w = world(on, { files: { [PIN_PATH]: content } })
      await start($)
      await mode($)
      expect(w.seen.SessionMode.modes).toEqual([label(want)])
    })
  }

  test('no pin file at session.start -> the clock decides', async ($, on) => {
    const w = world(on)
    await start($)
    await mode($)
    expect(w.seen.SessionMode.modes).toEqual([label(themeIndex(T0))])
  })
})

describe('the 10 s tick (mocked clock)', () => {
  test('crossing a boundary redraws hint and mode, never TurnDuration', { plugins: [SPY] }, async ($, on) => {
    const w = world(on, { now: T0 + 9_000 })
    await start($)
    await mode($)
    await $.ui.mount({ plugin: PLUGIN, surface: 'terminal', component: 'PromptHint', props: { isDraft: false, isWorking: false, hint: HINT } })
    const turn = await $.ui.mount({ plugin: PLUGIN, surface: 'terminal', component: 'TurnDuration', props: { word: 'Baked', durationMs: 3000 }, requestId: 'turn-1' })
    expect(w.seen.SessionMode.modes).toEqual([label(NOW)])
    const modeDraws = w.draws.SessionMode ?? 0
    const turnDraws = () => w.logs.filter(l => l === 'spy TurnDuration turn-1').length
    expect(turnDraws()).toBe(1)

    await w.clock.advance(999)
    expect(w.draws.SessionMode).toBe(modeDraws)

    await w.clock.advance(1)
    expect(w.seen.SessionMode.modes).toEqual([label(NEXT)])
    expect(w.seen.PromptHint.tail).toBe(`  ${themeAt(NEXT).icons[1]} ${themeAt(NEXT).hint}`)
    expect(w.draws.SessionMode).toBe(modeDraws + 1)

    await w.clock.advance(10_000)
    expect(w.seen.SessionMode.modes).toEqual([label(THIRD)])
    expect(turnDraws()).toBe(1)
    expect(await turn.find({ type: 'Text', text: `${themeAt(NOW).done} trong 3s` })).toBeDefined()
  })

  test('the timer runs even when the command registration is refused', async ($, on) => {
    const w = world(on, { now: T0 + 9_000, refuseRegister: true })
    await start($)
    await mode($)
    expect(w.seen.SessionMode.modes).toEqual([label(NOW)])
    await w.clock.advance(1_000)
    expect(w.seen.SessionMode.modes).toEqual([label(NEXT)])
  })

  test('a repeated session.start keeps a single timer chain', async ($, on) => {
    const w = world(on, { now: T0 + 9_000 })
    await start($)
    await start($)
    await mode($)
    const reads = w.reads
    await w.clock.advance(1_000)
    expect(w.reads).toBe(reads + 4) // the pin and the three settings
    await w.clock.advance(10_000)
    expect(w.reads).toBe(reads + 8)
  })

  test('the tick picks up a pin written by another session', async ($, on) => {
    const w = world(on)
    await start($)
    w.files[PIN_PATH] = '6'
    await w.clock.advance(10_000)
    await mode($)
    expect(w.seen.SessionMode.modes).toEqual([label(6)])
    w.files[PIN_PATH] = ''
    await w.clock.advance(10_000)
    expect(w.seen.SessionMode.modes).toEqual([label(themeIndex(T0 + 20_000))])
  })
})

describe('components (pinned to Noel)', () => {
  test('Spinner on the terminal: themed icon + verb, suffix and mode kept, stable per word', async ($, on) => {
    const w = world(on)
    await start($)
    await theme($, 'noel')
    const ui = await $.ui.mount({ plugin: PLUGIN, surface: 'terminal', component: 'Spinner', props: SPINNER, viewport: VIEWPORT })
    const word: string = w.seen.Spinner.word
    const [icon, ...rest] = word.split(' ')
    expect(themeAt(0).icons).toContain(icon)
    expect(rest.join(' ')).toBe(spinnerPhrase(themeAt(0), 'Sauteing', { turnStartMs: T0, nowMs: T0, isSpicy: true }))
    expect(w.seen.Spinner.suffix).toBe('…')
    expect(w.seen.Spinner.mode).toBe('responding')
    await ui.redraw({ ...SPINNER, mode: 'tool-use' })
    expect(w.seen.Spinner.word).toBe(word)
  })

  test('Spinner: an engine message is left alone; desktop is left alone', async ($, on) => {
    const w = world(on)
    await start($)
    await theme($, '1')
    await $.ui.mount({ plugin: PLUGIN, surface: 'terminal', component: 'Spinner', props: { ...SPINNER, message: 'Compacting' } })
    expect(w.seen.Spinner.word).toBe('Sauteing')
    await $.ui.mount({ plugin: PLUGIN, surface: 'desktop', component: 'Spinner', props: { ...SPINNER, word: 'Creating notes.md' } })
    expect(w.seen.Spinner.word).toBe('Creating notes.md')
  })

  test('TurnDuration: themed past tense with the engine duration, frozen across a pin change', async ($, on) => {
    world(on)
    await start($)
    await theme($, 'noel')
    const first = await $.ui.mount({ plugin: PLUGIN, surface: 'terminal', component: 'TurnDuration', props: { word: 'Baked', durationMs: 192000 }, requestId: 'turn-1' })
    expect(await first.find({ type: 'Text', text: '🎁 Gói xong trong 3m 12s' })).toBeDefined()

    await theme($, 'tet')
    await first.redraw()
    expect(await first.find({ type: 'Text', text: '🎁 Gói xong trong 3m 12s' })).toBeDefined()

    const second = await $.ui.mount({ plugin: PLUGIN, surface: 'terminal', component: 'TurnDuration', props: { word: 'Baked', durationMs: 4000 }, requestId: 'turn-2' })
    expect(await second.find({ type: 'Text', text: '🐉 Ăn Tết xong trong 4s' })).toBeDefined()
  })

  const BAND = { hasSurvey: false, isWorking: false, maxRows: 10, bodyColumns: 80, isCollapsed: false, scroll: { offset: 0, bodyRows: 9 }, view: {} }

  test('nothing is drawn above the prompt', async ($, on) => {
    world(on)
    await start($)
    const ui = await $.ui.mount({ plugin: PLUGIN, surface: 'terminal', component: 'AbovePrompt', props: BAND })
    expect(await ui.drawn()).toMatchObject({ type: 'Text', children: ['ENGINE AbovePrompt'] })
  })

  for (const surface of SURFACES) {
    test(`PromptHint on ${surface}: tail on terminal only, hint untouched`, async ($, on) => {
      const w = world(on)
      await start($)
      await theme($, 'noel')
      await $.ui.mount({ plugin: PLUGIN, surface, component: 'PromptHint', props: { isDraft: false, isWorking: false, hint: HINT } })
      expect(w.seen.PromptHint.hint).toBe(HINT)
      expect(w.seen.PromptHint.tail).toBe(surface === 'desktop' ? undefined : '  ⛄ ho ho ho')
    })

    test(`SessionMode on ${surface}: label on terminal only, keeps the engine ones`, async ($, on) => {
      const w = world(on)
      await start($)
      await theme($, 'noel')
      await $.ui.mount({ plugin: PLUGIN, surface, component: 'SessionMode', props: { modes: ['focus'] } })
      expect(w.seen.SessionMode.modes).toEqual(surface === 'desktop' ? ['focus'] : ['focus', '🎅 Noel'])
    })
  }
})

describe('tok/s on the duration line', () => {
  const USAGE = { input_tokens: 10, output_tokens: 100, cache_read_input_tokens: 0, cache_creation_input_tokens: 0, model: 'claude' } as const
  const TC = { answer: 'ok', isAborted: false, reason: 'answer' } as const
  const dur = ($: any, durationMs: number, requestId: string) =>
    $.ui.mount({ plugin: PLUGIN, surface: 'terminal', component: 'TurnDuration', props: { word: 'Baked', durationMs }, requestId })

  test('turn.complete records the speed and the matching duration row shows it', async ($, on) => {
    const w = world(on)
    await start($)
    await theme($, 'noel')
    // 100 output tokens over 2 s -> 50.0 tok/s.
    await $.turn.complete({ ...TC, durationMs: 2000, turnId: 'a1', usage: USAGE })
    await w.clock.settle()
    const row = await dur($, 2000, 'r1')
    expect(await row.find({ type: 'Text', text: '🎁 Gói xong trong 2s · 50.0 tok/s' })).toBeDefined()
  })

  test('a row drawn before turn.complete picks up the speed once it arrives (order-proof)', async ($, on) => {
    const w = world(on)
    await start($)
    await theme($, 'noel')
    const row = await dur($, 4000, 'r2')
    // Before the turn completes: duration only, no tok/s appended.
    expect(await row.find({ type: 'Text', text: '🎁 Gói xong trong 4s' })).toBeDefined()
    // 200 output tokens over 4 s -> 50.0 tok/s; the atom bump repaints the row.
    await $.turn.complete({ ...TC, durationMs: 4000, turnId: 'b1', usage: { ...USAGE, output_tokens: 200 } })
    await w.clock.settle()
    expect(await row.find({ type: 'Text', text: '🎁 Gói xong trong 4s · 50.0 tok/s' })).toBeDefined()
  })

  test('a turn with no usage leaves the row as duration only', async ($, on) => {
    const w = world(on)
    await start($)
    await theme($, 'noel')
    await $.turn.complete({ ...TC, durationMs: 3000, turnId: 'c1' })
    await w.clock.settle()
    const row = await dur($, 3000, 'r3')
    expect(await row.find({ type: 'Text', text: '🎁 Gói xong trong 3s' })).toBeDefined()
  })

  test('a subagent turn sets no tok/s, even for a matching duration', async ($, on) => {
    const w = world(on)
    await start($)
    await theme($, 'noel')
    await $.turn.complete({ ...TC, durationMs: 5000, turnId: 's1', agentId: 'sub-1', usage: USAGE })
    await w.clock.settle()
    const row = await dur($, 5000, 'rs')
    expect(await row.find({ type: 'Text', text: '🎁 Gói xong trong 5s' })).toBeDefined()
  })

  test('two turns sharing a durationMs keep each row\'s own number', async ($, on) => {
    const w = world(on)
    await start($)
    await theme($, 'noel')
    // Turn A: 100 tok / 2 s -> 50.0; row A drawn and frozen at 50.0.
    await $.turn.complete({ ...TC, durationMs: 2000, turnId: 'A', usage: USAGE })
    await w.clock.settle()
    const rowA = await dur($, 2000, 'rA')
    expect(await rowA.find({ type: 'Text', text: '🎁 Gói xong trong 2s · 50.0 tok/s' })).toBeDefined()
    // Turn B: 200 tok / 2 s -> 100.0 overwrites the durationMs key.
    await $.turn.complete({ ...TC, durationMs: 2000, turnId: 'B', usage: { ...USAGE, output_tokens: 200 } })
    await w.clock.settle()
    const rowB = await dur($, 2000, 'rB')
    expect(await rowB.find({ type: 'Text', text: '🎁 Gói xong trong 2s · 100.0 tok/s' })).toBeDefined()
    // Row A must still read its own 50.0 after the overwrite, not 100.0.
    await rowA.redraw()
    expect(await rowA.find({ type: 'Text', text: '🎁 Gói xong trong 2s · 50.0 tok/s' })).toBeDefined()
  })
})

describe('effort on the status line', () => {
  test('from the logo before any request, then from /effort', async ($, on) => {
    const w = world(on)
    on('session.usage', () => ({ value: { startedAt: T0, context: { window: 200_000 }, rateLimits: [] } }))
    on('session.model', () => ({ value: 'claude-opus-5-6' }))
    on('session.cwd', () => ({ value: '/work/my-app' }))
    on('settings.read', () => ({ value: { modelSettings: { 'claude-opus-5-6': { effortLevel: 'low' } } } }))
    on('vcs.detect', () => null)
    await start($)
    await w.clock.settle()
    const props = { text: null, isManaged: false, isWorking: false, maxRows: 5, columns: 140 }
    const ui = await $.ui.mount({ plugin: PLUGIN, surface: 'terminal', component: 'StatusLine', props })
    const shown = async () => {
      await ui.redraw(props)
      return String(w.seen.StatusLine.text).replace(/\u001b\[[0-9;]*m/g, '')
    }
    await $.ui.mount({ plugin: PLUGIN, surface: 'terminal', component: 'Welcome', props: { version: '1', model: 'Opus 5.6 with high effort', plan: '', cwd: '', agent: null, isLive: true } })
    expect(await shown()).toContain('Opus 5.6 | high | my-app')
    await run($, 'effort', 'max')
    expect(await shown()).toContain('Opus 5.6 | max | my-app')
  })
})

describe('output speed on the status line', () => {
  test('live while text streams, measured when the response ended', async ($, on) => {
    const w = world(on)
    on('session.usage', () => ({ value: { startedAt: T0, context: { window: 200_000 }, rateLimits: [] } }))
    on('session.model', () => ({ value: 'claude-opus-5-6' }))
    on('session.cwd', () => ({ value: '/work/my-app' }))
    on('vcs.detect', () => null)
    on('turn.start', (_$: any, e: any) => ({ turnId: e.turnId }))
    // 400 characters in the first second; 120 tokens in 2 s in total.
    on('turn.step', async function* (_$: any, e: any) {
      yield { kind: 'text', index: 0, text: '' }
      await w.clock.advance(1000)
      yield { kind: 'text', index: 0, text: 'x'.repeat(400) }
      await w.clock.advance(1000)
      yield { kind: 'text', index: 0, text: '' }
      return { turnId: e.turnId, index: e.index, answer: 'x', toolUses: [], stopReason: 'end_turn', usage: { input_tokens: 1, output_tokens: 120, cache_read_input_tokens: 3, cache_creation_input_tokens: 0, model: 'm' } }
    })
    await start($)
    await w.clock.settle()
    await theme($, 'layout show cache')
    const props = { text: null, isManaged: false, isWorking: true, maxRows: 5, columns: 140 }
    const ui = await $.ui.mount({ plugin: PLUGIN, surface: 'terminal', component: 'StatusLine', props })
    const shown = () => String(w.seen.StatusLine.text).replace(/\u001b\[[0-9;]*m/g, '')
    expect(shown()).not.toContain('tok/s')
    await $.turn.start({ text: 'hi', turnId: 't1' })
    const live: string[] = []
    for await (const _c of $.turn.step({ turnId: 't1', index: 0, model: 'm', messageCount: 1 })) live.push(shown())
    expect(live.at(-1)).toMatch(/\| ~\d+ tok\/s \|/)
    await ui.redraw({ ...props, isWorking: false })
    expect(shown()).toContain('| 60 tok/s |')
    expect(shown()).toContain('| 💾 Cache 75%')
    // A reload of the mod raises session.start again.
    await $.turn.complete({ answer: 'x', isAborted: false, reason: 'answer', durationMs: 2000, turnId: 't1', usage: { input_tokens: 1, output_tokens: 120, cache_read_input_tokens: 3, cache_creation_input_tokens: 0, model: 'm' } })
    await start($)
    await w.clock.settle()
    await ui.redraw({ ...props, isWorking: false })
    expect(shown()).toContain('| 60 tok/s |')
  })
})

describe('output speed of a response that arrives in one burst', () => {
  test('512 tokens in 24 ms after an 8 s wait: 64 tok/s, not 21333', async ($, on) => {
    const w = world(on)
    on('session.usage', () => ({ value: { startedAt: T0, context: { window: 200_000 }, rateLimits: [] } }))
    on('session.model', () => ({ value: 'claude-opus-5-6' }))
    on('session.cwd', () => ({ value: '/work/my-app' }))
    on('vcs.detect', () => null)
    on('turn.step', async function* (_$: any, e: any) {
      await w.clock.advance(7_976)
      yield { kind: 'text', index: 0, text: 'x'.repeat(420) }
      await w.clock.advance(24)
      yield { kind: 'text', index: 0, text: 'x'.repeat(421) }
      return { turnId: e.turnId, index: e.index, answer: 'x', toolUses: [], stopReason: 'end_turn', usage: { input_tokens: 1, output_tokens: 512, cache_read_input_tokens: 0, cache_creation_input_tokens: 0, model: 'm' } }
    })
    await start($)
    await w.clock.settle()
    for await (const _c of $.turn.step({ turnId: 't1', index: 0, model: 'm', messageCount: 1 })) { /* drain */ }
    await $.ui.mount({ plugin: PLUGIN, surface: 'terminal', component: 'StatusLine', props: { text: null, isManaged: false, isWorking: false, maxRows: 5, columns: 140 } })
    expect(String(w.seen.StatusLine.text).replace(/\u001b\[[0-9;]*m/g, '')).toContain('| 64 tok/s |')
  })
})

describe('turn-end notification', () => {
  const TURN = { answer: 'ok', durationMs: 30_000, isAborted: false, turnId: 't1', reason: 'answer' } as const
  const PS = 'C:\\Windows\\System32\\WindowsPowerShell\\v1.0\\powershell.exe'
  const unb64 = (s: string) => new TextDecoder().decode(Uint8Array.from(atob(s), c => c.charCodeAt(0)))
  // What the toast argv looks like once the engine's fs has normalized the script path.
  const runsFor = (w: World) => w.runs.map(a => a.map((x, i) => (i === 8 ? norm(x) : x)))
  const ICONS = `${HOME}/.claude/theme-hud/icons`
  const IDENTITY_PATH = `${HOME}/.claude/theme-hud/notify.json`
  const WINDOWS = '{"style":"windows"}'
  const FIRE = { ...DEFAULT_IDENTITY, icon: `${ICONS}/emoji_u1f525.png` }

  test('text and title go in as base64 argv to -File, never inside a script', () => {
    const tricky = '-Foo:bar "hi" \\ & $(calc); 🎅 Ông già Noel'
    const argv = toastArgv('C:\\Windows', 'C:\\h\\toast.ps1', tricky, { name: 'Tèo', title: 'Claude Code', icon: 'C:\\a.png' })
    expect(argv.slice(0, 9)).toEqual([PS, '-NoProfile', '-NonInteractive', '-ExecutionPolicy', 'Bypass', '-WindowStyle', 'Hidden', '-File', 'C:\\h\\toast.ps1'])
    expect(argv).toHaveLength(14)
    expect(unb64(argv[9]!)).toBe(tricky)
    expect(unb64(argv[10]!)).toBe('Claude Code')
    expect(unb64(argv[11]!)).toBe('Tèo')
    expect(unb64(argv[12]!)).toBe('C:\\a.png')
    expect(unb64(argv[13]!)).toBe('popup')
    for (const a of argv.slice(9)) expect(a).toMatch(/^[A-Za-z0-9+/]*={0,2}$/)
    expect(TOAST_SCRIPT).not.toContain(tricky)
    expect(TOAST_SCRIPT).toContain('*> $null')
  })

  test('once per main-loop answered turn as a Windows toast; none for subagents, interrupts, errors, refusals; no in-terminal toast', async ($, on) => {
    const w = world(on, { files: { [IDENTITY_PATH]: WINDOWS } })
    await start($)
    await theme($, 'noel')
    await $.turn.complete(TURN)
    await $.turn.complete(TURN)
    await w.clock.settle()
    expect(runsFor(w)).toEqual([toastArgv(SYSROOT, TOAST_PATH, themeAt(0).notify, FIRE)])
    expect(w.files[TOAST_PATH]).toBe(TOAST_SCRIPT)
    await $.turn.complete({ ...TURN, turnId: 't2', agentId: 'sub-1' })
    await $.turn.complete({ ...TURN, turnId: 't3', reason: 'aborted', isAborted: true })
    await $.turn.complete({ ...TURN, turnId: 't4', reason: 'error' })
    await $.turn.complete({ ...TURN, turnId: 't5', reason: 'refusal', refusal: { category: null, explanation: null } })
    await w.clock.settle()
    expect(w.runs).toHaveLength(1)
    await $.turn.complete({ ...TURN, turnId: 't6' })
    await w.clock.settle()
    expect(w.runs).toHaveLength(2)
    expect(w.toasts).toEqual([])
  })

  test('name, title and icon: saved, listed, used by the next toast, reset', async ($, on) => {
    const w = world(on, { files: { [IDENTITY_PATH]: WINDOWS } })
    await start($)
    expect((await theme($, 'notify')).text).toContain('Trùm Đốt Token')
    expect((await theme($, 'notify name Thợ Gõ Thuê')).text).toContain('Đã đổi name')
    await theme($, 'notify title Xong nha sếp')
    await theme($, 'notify icon 🚀')
    expect(JSON.parse(w.files[IDENTITY_PATH]!)).toEqual({ name: 'Thợ Gõ Thuê', title: 'Xong nha sếp', icon: '🚀', style: 'windows', sound: 'lofi' })
    expect((await theme($, 'notify test')).text).toContain('Đã gửi')
    expect(runsFor(w)[0]!.slice(10, 13).map(unb64)).toEqual(['Xong nha sếp', 'Thợ Gõ Thuê', `${ICONS}/emoji_u1f680.png`])
    await theme($, 'notify reset')
    await theme($, 'notify style windows')
    await theme($, 'notify test')
    expect(runsFor(w)[1]!.slice(10, 13).map(unb64)).toEqual([FIRE.title, FIRE.name, FIRE.icon])
  })

  test('an image file as icon; when it is gone the default icon is used', async ($, on) => {
    const w = world(on, { files: { '/anh/logo.png': '', [IDENTITY_PATH]: WINDOWS } })
    await start($)
    expect((await theme($, 'notify icon "C:\\anh\\logo.png"')).text).toContain('Đã đổi icon')
    await theme($, 'notify test')
    expect(unb64(w.runs[0]![12]!)).toBe('C:\\anh\\logo.png')
    delete w.files['/anh/logo.png']
    await theme($, 'notify test')
    expect(unb64(w.runs[1]![12]!)).toBe(FIRE.icon)
  })

  test('a bad value or command saves nothing; a failed toast is said', async ($, on) => {
    const w = world(on, { toastExit: 1, files: { [IDENTITY_PATH]: WINDOWS } })
    await start($)
    for (const bad of ['icon abc', 'icon 🫠', 'icon C:\\khong\\co.png', 'name', 'style neon', 'sound', 'sound moo', 'sound C:\\khong\\co.mp3', `name ${'x'.repeat(61)}`, 'nope']) await theme($, `notify ${bad}`)
    expect(w.files[IDENTITY_PATH]).toBe(WINDOWS)
    expect((await theme($, 'notify test')).text).toContain('bị lỗi')
  })

  test('a damaged file gives the defaults, value by value', () => {
    for (const bad of ['', '{', 'null', '3']) expect(parseIdentity(bad)).toEqual(DEFAULT_IDENTITY)
    expect(parseIdentity('{"name":"A\\nB","title":5,"icon":" "}')).toEqual({ ...DEFAULT_IDENTITY, name: 'A B' })
  })

  test('a turn under 30 s raises no toast', async ($, on) => {
    const w = world(on)
    await start($)
    await $.turn.complete({ ...TURN, durationMs: 29_999 })
    await w.clock.settle()
    expect(w.runs).toHaveLength(0)
  })

  for (const [what, opts] of [['exits non-zero', { toastExit: 1 }], ['times out', { toastHangs: true }]] as const) {
    test(`no retry when the toast ${what} (it may already be showing)`, async ($, on) => {
      const w = world(on, { ...opts, files: { [IDENTITY_PATH]: WINDOWS } })
      await start($)
      await theme($, 'noel')
      expect((await $.turn.complete(TURN)).text).toBe('ok')
      await w.clock.settle()
      expect(w.runs).toHaveLength(1)
    })
  }

  test('the card is the default: one JSON value to card.ps1, then a quiet toast for the notification center', async ($, on) => {
    const w = world(on)
    await start($)
    await theme($, 'noel')
    await $.turn.complete(TURN)
    await w.clock.settle()
    expect(w.runs).toHaveLength(2)
    expect(runsFor(w)[1]).toEqual(toastArgv(SYSROOT, TOAST_PATH, themeAt(0).notify, FIRE, 'quiet'))
    const argv = w.runs[0]!
    expect(argv[8]).toMatch(/[\\/]scripts[\\/]card\.ps1$/)
    expect(argv).toHaveLength(10)
    const card = JSON.parse(unb64(argv[9]!))
    expect(card).toMatchObject({ name: FIRE.name, title: FIRE.title, text: 'Xong việc rồi! Quà đã gói.', accent: [...themeAt(0).accent] })
    expect(card.stats.length).toBeGreaterThan(0)
  })

  test('sound: one of the mod, a file, the Windows one, or none', async ($, on) => {
    const w = world(on, { files: { '/nhac/ting.mp3': '' } })
    await start($)
    const played = async (sound: string) => {
      expect((await theme($, `notify sound ${sound}`)).text).toContain('Đã đổi sound')
      w.runs.length = 0
      await $.turn.complete({ ...TURN, turnId: sound })
      await w.clock.settle()
      return JSON.parse(unb64(w.runs[0]![9]!)).sound as string
    }
    expect(await played('drop')).toMatch(/[\\/]assets[\\/]sounds[\\/]drop\.wav$/)
    expect(await played('RANDOM')).toMatch(new RegExp(`(${SOUNDS.join('|')})\\.wav$`))
    expect(await played('C:\\nhac\\ting.mp3')).toBe('C:\\nhac\\ting.mp3')
    delete w.files['/nhac/ting.mp3']
    await $.turn.complete({ ...TURN, turnId: 'gone' })
    await w.clock.settle()
    expect(JSON.parse(unb64(w.runs[2]![9]!)).sound).toBe('windows')
    expect(await played('windows')).toBe('windows')
    expect(await played('off')).toBe('')
  })

  test('sound off: the standard toast is silent too', async ($, on) => {
    const w = world(on, { files: { [IDENTITY_PATH]: '{"style":"windows","sound":"off"}' } })
    await start($)
    await theme($, 'noel')
    await $.turn.complete(TURN)
    await w.clock.settle()
    expect(runsFor(w)[0]).toEqual(toastArgv(SYSROOT, TOAST_PATH, themeAt(0).notify, FIRE, 'silent'))
  })

  test('a card that cannot show becomes a Windows toast', async ($, on) => {
    const w = world(on, { toastExit: 2 })
    await start($)
    await theme($, 'noel')
    await $.turn.complete(TURN)
    await w.clock.settle()
    expect(w.runs).toHaveLength(2)
    expect(runsFor(w)[1]).toEqual(toastArgv(SYSROOT, TOAST_PATH, themeAt(0).notify, FIRE))
  })

  test('card data: every theme has a big image; the rim follows the color style', () => {
    for (const t of THEMES) {
      const card = cardData('/p', FIRE, { theme: t, style: 'accent', stats: [] })
      expect(card.hero).toMatch(/^\/p\/assets\/emojis\/noto\/emoji_u[0-9a-f]+\.png$/)
      expect(t.notify.endsWith(card.text)).toBe(true)
      expect(card.text).not.toMatch(/^\p{Extended_Pictographic}/u)
      expect(card.rim).toEqual([t.accent[0], t.accent[1], t.accent[0]])
      expect(cardData('/p', FIRE, { theme: t, style: 'rainbow', stats: [] }).rim).toHaveLength(7)
    }
  })

  test('a failing toast does not break or delay the turn', async ($, on) => {
    world(on, { failRun: true })
    await start($)
    expect((await $.turn.complete(TURN)).text).toBe('ok')
  })
})
