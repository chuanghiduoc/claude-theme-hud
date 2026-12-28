import { atom, read, update } from 'claude-code'
import type { EngineInterface, Register, Timer } from 'claude-code'

import { DEFAULT_FRAME, FRAMES } from './frame'
import type { Frame } from './frame'
import { DEFAULT_LAYOUT, changeLayout, formatLayout, savedLayout } from './layout'
import type { Layout } from './layout'
import { setUpMinttyEmojis } from './mintty'
import { notify, notifyCommand } from './notify'
import { PAINT_MS, drawBand, drawRow, isRingShown, noteDraft, noteKey, noteStatusRows, paintOverlay, resetOverlay, startParty } from './overlay'
import type { Live } from './overlay'
import { animate, colorAt } from './rainbow'
import { DEFAULT_SCENE, SCENE_MODES } from './scene'
import type { SceneMode } from './scene'
import { addSample, calibrate, liveSpeed, measuredSpeed, speedText } from './speed'
import type { Sample } from './speed'
import { cacheText, folderName, statusText } from './statusline'
import type { Figures } from './statusline'
import { DEFAULT_STYLE, THEME_SECS, THEMES, findThemes, formatDuration, formatTokPerSec, parsePinText, parseStyle, parseTheme, pick, spinnerPhrase, STYLES, themeAt, themeIndex } from './themes'
import type { Style } from './themes'

// `/theme` is a built-in of Claude Code (its color theme picker): registering
// it is refused, so the mod's command is `/theme-hud`.
const COMMAND = 'theme-hud'

// The single source of truth for the pin is this file, shared by all sessions:
// a theme index (0-based), or empty/missing for auto.
const PIN_FILE = '/.claude/theme-hud/pin'
const STYLE_FILE = '/.claude/theme-hud/style'
const LAYOUT_FILE = '/.claude/theme-hud/layout'
const FRAME_FILE = '/.claude/theme-hud/frame'
const SCENE_FILE = '/.claude/theme-hud/scene'
const SPICY_FILE = '/.claude/theme-hud/spicy'
const SWITCH = ['on', 'off'] as const
const THEMES_PER_LINE = 6
// The free first row of the status line, where the neon frame draws its lower line.
const RING_ROW = ' \n'
// A shorter turn raises no toast: the person is still at the screen.
const MIN_TOAST_TURN_MS = 30_000
// The figures on the card of `/theme-hud notify test`.
const SAMPLE_STATS = ['3m 12s', '84 tok/s'] as const
const BEAT_MS = 250
const PERIOD_MS = THEME_SECS * 1000
const MAX_FROZEN = 500

// The theme on screen. Only the sites that show "the current theme"
// (PromptHint, SessionMode) read this atom, so writing it redraws exactly
// those, nothing in the transcript.
const shownAtom = atom({ plugin: 'theme-hud', key: 'shown' } as const, themeIndex(Date.now()))

// Bumped once per finished turn so the TurnDuration rows re-read `tokPerSec`.
// It never carries the value, only the change: it moves on turn.complete, not
// on the theme tick, so the rotation never repaints the transcript.
const tpsTickAtom = atom({ plugin: 'theme-hud', key: 'tpsTick' } as const, 0)

// Moved by overlay.tsx when the neon frame appears or leaves: the theme's name is on it then.
const ringAtom = atom({ plugin: 'theme-hud', key: 'ring' } as const, false)

// The time the status line's rainbow is drawn for. Only the StatusLine hook
// reads it, so the beat redraws that row alone.
const beatAtom = atom({ plugin: 'theme-hud', key: 'beat' } as const, 0)

// Module state, rebuilt at session.start after every load or reload (a reload
// re-evaluates this module and cancels the old environment's timers).
let pin: number | null = null
let style: Style = DEFAULT_STYLE
let layout: Layout = DEFAULT_LAYOUT
let frame: Frame = DEFAULT_FRAME
let scene: SceneMode = DEFAULT_SCENE
let spicy: (typeof SWITCH)[number] = 'on'
let pinGeneration = 0 // bumped by /theme-hud, so a tick's older file read can't undo it
let current = themeIndex(Date.now())
let timer: Timer | undefined
let beatTimer: Timer | undefined
let paintTimer: Timer | undefined
let notifiedTurn: string | undefined
const frozen = new Map<string, number>() // TurnDuration requestId -> theme index
// A finished main-loop turn's tok/s, keyed by its durationMs (the one field
// both turn.complete and the TurnDuration row carry, since the render gives no
// turnId). Bounded like `frozen`.
const tokPerSec = new Map<number, string>()
// Each row's tok/s, chosen once at the first draw that finds it and never
// changed after, so a later turn with the same durationMs cannot rewrite an
// older row's number. Keyed by requestId, bounded like `frozen`.
const frozenTps = new Map<string, string>()

let turnStartMs: number | undefined

// Output speed of the main loop (speed.ts). `beat` samples `streamedChars`; each
// response of the model replaces `measured` when it ends.
let streamedChars = 0
let samples: Sample[] = []
let measured: number | null = null
let charsPerToken: number | undefined

// What the status line shows. Read again by `collect`, never while drawing.
let figures: Figures | undefined
let effort: string | undefined
let cacheHit: number | undefined

async function collect($: EngineInterface) {
  const [usage, model, cwd] = await Promise.all([$.session.usage(), $.session.model(), $.session.cwd()])
  // No version control, or a session with no disk: the row has no branch.
  const copy = await $.vcs.detect({ path: cwd }).catch(() => null)
  figures = { usage, model, folder: folderName(cwd), branch: copy?.branch ?? undefined, effort, cacheHit }
}
// Not awaited by the hooks: a figure that cannot be read keeps its last value.
const collectSoon = ($: EngineInterface) => void collect($).catch(() => undefined)

// HOME is set when Claude Code starts from Git Bash; plain Windows has only USERPROFILE.
async function homeDir($: EngineInterface) {
  const home = (await $.env.get('HOME')) || (await $.env.get('USERPROFILE'))
  if (!home) throw new Error('HOME/USERPROFILE chưa đặt')
  return home
}

async function pinPath($: EngineInterface) {
  return (await homeDir($)) + PIN_FILE
}

async function readPin($: EngineInterface) {
  const path = await pinPath($)
  const text = await $.fs.read(path).catch(() => '')
  return parsePinText(typeof text === 'string' ? text : '')
}

async function readStyle($: EngineInterface): Promise<Style> {
  const text = await $.fs.read((await homeDir($)) + STYLE_FILE).catch(() => '')
  return parseStyle(typeof text === 'string' ? text : '') ?? DEFAULT_STYLE
}

async function readLayout($: EngineInterface): Promise<Layout> {
  const text = await $.fs.read((await homeDir($)) + LAYOUT_FILE).catch(() => '')
  return savedLayout(typeof text === 'string' ? text : '')
}

const parseChoice = <T extends string>(choices: readonly T[], text: string): T | undefined => choices.find(choice => choice === text.trim().toLowerCase())

async function readChoice<T extends string>($: EngineInterface, file: string, choices: readonly T[], fallback: T): Promise<T> {
  const text = await $.fs.read((await homeDir($)) + file).catch(() => '')
  return parseChoice(choices, typeof text === 'string' ? text : '') ?? fallback
}

async function readLook($: EngineInterface) {
  return {
    style: await readStyle($),
    layout: await readLayout($),
    frame: await readChoice($, FRAME_FILE, FRAMES, DEFAULT_FRAME),
    scene: await readChoice($, SCENE_FILE, SCENE_MODES, DEFAULT_SCENE),
    spicy: await readChoice($, SPICY_FILE, SWITCH, 'on'),
  }
}
type Look = Awaited<ReturnType<typeof readLook>>
const applyLook = (look: Look) => { ({ style, layout, frame, scene, spicy } = look) }

type Choice<T extends string> = { title: string; file: string; choices: readonly T[]; now: T; apply: (value: T) => void }

async function choose<T extends string>($: EngineInterface, { title, file, choices, now, apply }: Choice<T>, text: string): Promise<string> {
  const wanted = parseChoice(choices, text)
  if (wanted === undefined) return `${title}: ${choices.join(' | ')}. Đang dùng: ${now}.`
  try {
    await $.fs.write((await homeDir($)) + file, wanted)
  } catch (err) {
    return `Không ghi được file, ${title} giữ nguyên: ${String(err)}`
  }
  apply(wanted)
  pinGeneration++
  return `Đã đổi ${title}: ${wanted}.`
}

const hasCachePart = () => layout.some(row => row.includes('cache'))
const ringParts = (nowMs: number): Pick<Live, 'colorAt' | 'tag'> => ({
  colorAt: position => colorAt(style, current, position, nowMs / 1000),
  tag: figures && hasCachePart() ? cacheText(figures.cacheHit, figures.usage.promptCache, nowMs) : '',
})
const live = (): Live => ({ theme: themeAt(current), frame, scene, fill: (figures?.usage.context.percent ?? 0) / 100, tokensPerSec: liveSpeed(samples, charsPerToken) ?? measured ?? 0, ...ringParts(Date.now()) })

const themeLabel = (i: number) => `${i + 1} ${themeAt(i).icons[0]} ${themeAt(i).name}`
const themeLines = (indexes: readonly number[]): string => {
  const lines: string[] = []
  for (let i = 0; i < indexes.length; i += THEMES_PER_LINE) lines.push(indexes.slice(i, i + THEMES_PER_LINE).map(themeLabel).join(' · '))
  return lines.join('\n')
}
const searchText = (words: string): string => {
  const found = findThemes(words)
  return found.length > 0 ? `Tìm thấy ${found.length} chủ đề:\n${themeLines(found)}` : `Không có chủ đề nào chứa "${words}".`
}

async function setLayout($: EngineInterface, args: string): Promise<string> {
  const wanted = changeLayout(layout, args)
  if (typeof wanted === 'string') return wanted
  try {
    await $.fs.write((await homeDir($)) + LAYOUT_FILE, formatLayout(wanted))
  } catch (err) {
    return `Không ghi được file layout, bố cục giữ nguyên: ${String(err)}`
  }
  layout = wanted
  pinGeneration++
  return `Đã đổi bố cục: ${formatLayout(wanted)}`
}

async function setStyle($: EngineInterface, name: string): Promise<string> {
  const wanted = parseStyle(name)
  if (wanted === undefined) return `Kiểu màu phải là: ${STYLES.join(' | ')}. Đang dùng: ${style}.`
  try {
    await $.fs.write((await homeDir($)) + STYLE_FILE, wanted)
  } catch (err) {
    return `Không ghi được file style, kiểu màu giữ nguyên: ${String(err)}`
  }
  style = wanted
  pinGeneration++
  return `Đã đổi kiểu màu: ${wanted}.`
}

async function setLook($: EngineInterface, name: string, text: string): Promise<string> {
  if (name === 'frame') return choose($, { title: 'khung ô nhập', file: FRAME_FILE, choices: FRAMES, now: frame, apply: value => { frame = value } }, text)
  if (name === 'scene') return choose($, { title: 'cảnh pixel', file: SCENE_FILE, choices: SCENE_MODES, now: scene, apply: value => { scene = value } }, text)
  return choose($, { title: 'câu ẩn ý', file: SPICY_FILE, choices: SWITCH, now: spicy, apply: value => { spicy = value } }, text)
}

// Recompute the theme; write the atom only when it changes.
async function refresh($: EngineInterface) {
  const next = themeIndex(await $.clock.now(), pin)
  if (next === current) return
  current = next
  await update($, shownAtom, () => next)
}

// One timer at a time (cancelled before re-arming, so a repeated session.start
// can't start a second chain), set for the next multiple of 10 s each time so
// it never drifts.
async function schedule($: EngineInterface) {
  const now = await $.clock.now()
  timer?.cancel()
  timer = $.clock.after(PERIOD_MS - (now % PERIOD_MS), () => void tick($))
}

async function tick($: EngineInterface) {
  try {
    const generation = pinGeneration
    // Picks up a /theme-hud from another session.
    const [filePin, look] = [await readPin($), await readLook($)]
    if (generation === pinGeneration) {
      pin = filePin
      applyLook(look)
    }
    await refresh($)
    collectSoon($) // the branch and the countdowns move without a turn
  } catch {
    // keep ticking; the next fire retries
  } finally {
    await schedule($)
  }
}

// Four beats a second for the rainbow; cancelled before re-arming, like `schedule`.
async function beat($: EngineInterface) {
  const now = await $.clock.now()
  samples = addSample(samples, { atMs: now, chars: streamedChars })
  await update($, beatAtom, () => now)
}
function startBeat($: EngineInterface) {
  beatTimer?.cancel()
  beatTimer = $.clock.every(BEAT_MS, () => void beat($).catch(() => undefined))
  paintTimer?.cancel()
  paintTimer = $.clock.every(PAINT_MS, () => void paintOverlay($, live()).catch(() => undefined))
}

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    turnStartMs = undefined
    samples = []
    measured = null
    resetOverlay()
    try {
      pin = await readPin($)
      applyLook(await readLook($))
      current = themeIndex(await $.clock.now(), pin)
      await update($, shownAtom, () => current)
    } finally {
      await schedule($)
      startBeat($)
      collectSoon($)
    }
    // Not awaited: the session does not wait for the emoji images.
    void homeDir($).then(home => setUpMinttyEmojis($, home)).catch(err => $.ui.toast(`theme-hud: chưa cài được emoji màu: ${String(err)}`))
    try {
      await $.command.register({
        name: COMMAND,
        description: 'Liệt kê / ghim chủ đề theme-hud',
        argumentHint: '[tên|số|auto|list|find|frame|scene|spicy|style|layout|notify]',
      })
    } catch {
      // a refused name must not cost the session its themes
    }
    return next(e)
  })

  on('command.run', { command: COMMAND }, async ($, e) => {
    const arg = e.args.trim()
    if (arg === '') {
      return {
        text: [
          `Chủ đề: ${pin === null ? `tự xoay mỗi ${THEME_SECS}s` : `ghim ${themeAt(pin).name}`}`,
          `Đang hiện: ${themeLabel(current)} (${themeAt(current).icons.join(' ')})`,
          `Có ${THEMES.length} chủ đề: /${COMMAND} list để xem hết · /${COMMAND} find <từ> để tìm`,
          `Dùng: /${COMMAND} <tên|số> để ghim · /${COMMAND} auto để xoay lại`,
          `Màu: ${style} · /${COMMAND} style <${STYLES.join('|')}> để đổi`,
          `Khung ô nhập: ${frame} · /${COMMAND} frame <${FRAMES.join('|')}>`,
          'Hai đường kẻ xám: gõ /theme rồi chọn theme-hud neon để ẩn',
          `Cảnh pixel: ${scene} · /${COMMAND} scene <${SCENE_MODES.join('|')}>`,
          `Câu ẩn ý: ${spicy} · /${COMMAND} spicy <${SWITCH.join('|')}>`,
          `Status line: /${COMMAND} layout để đổi chỗ, ẩn, hiện từng thành phần`,
          `Thông báo Windows: /${COMMAND} notify để đổi tên, tiêu đề, icon, kiểu`,
        ].join('\n'),
      }
    }

    if (arg.toLowerCase() === 'list') return { text: themeLines(THEMES.map((_, i) => i)) }
    const findArg = /^find\s+(.+)$/i.exec(arg)
    if (findArg) return { text: searchText(findArg[1] ?? '') }
    const lookArg = /^(frame|scene|spicy)(?:\s+(.*))?$/i.exec(arg)
    if (lookArg) return { text: await setLook($, (lookArg[1] ?? '').toLowerCase(), lookArg[2] ?? '') }

    const styleArg = /^style(?:\s+(.*))?$/i.exec(arg)
    if (styleArg) return { text: await setStyle($, styleArg[1] ?? '') }

    const layoutArg = /^layout(?:\s+([\s\S]*))?$/i.exec(arg)
    if (layoutArg) return { text: await setLayout($, layoutArg[1] ?? '') }

    const notifyArg = /^notify(?:\s+([\s\S]*))?$/i.exec(arg)
    if (notifyArg) return { text: await notifyCommand($, await homeDir($), notifyArg[1] ?? '', { theme: themeAt(current), style, stats: SAMPLE_STATS }) }

    const wanted = arg.toLowerCase() === 'auto' ? null : parseTheme(arg)
    if (wanted === undefined) return { text: searchText(arg) }

    try {
      await $.fs.write(await pinPath($), wanted === null ? '' : String(wanted))
    } catch (err) {
      return { text: `Không ghi được file pin, chủ đề giữ nguyên: ${String(err)}` }
    }
    pin = wanted
    pinGeneration++
    await refresh($)
    return {
      text:
        wanted === null
          ? `Đã bỏ ghim: chủ đề tự xoay mỗi ${THEME_SECS}s.`
          : `Đã ghim ${themeAt(wanted).icons[0]} ${themeAt(wanted).name}.`,
    }
  })

  // Mark the turn's start (main loop only; a subagent raises no turn.start).
  on('turn.start', async ($, e, next) => {
    turnStartMs = await $.clock.now()
    return next(e)
  })

  // Count the characters that the main loop streams, and measure each response from
  // its request, so tool time does not lower the speed. Not from its first chunk: a
  // response that arrives in one burst would then seem to take a few milliseconds.
  // A pass-through streaming hook: observe each chunk, yield it unchanged.
  on('turn.step', async function* ($, e, next) {
    const main = e.agentId === undefined
    if (main) effort = e.effort === undefined ? undefined : String(e.effort)
    const charsBefore = streamedChars
    const requestMs = await $.clock.now()
    const stream = next(e)
    for await (const c of stream) {
      if (main) {
        if (c.kind === 'text' || c.kind === 'thinking') streamedChars += c.text.length
        else if (c.kind === 'input') streamedChars += c.json.length
      }
      yield c
    }
    const response = await stream.result
    if (main && response.usage) {
      const tokens = response.usage.output_tokens
      measured = measuredSpeed(tokens, (await $.clock.now()) - requestMs) ?? measured
      charsPerToken = calibrate(streamedChars - charsBefore, tokens, charsPerToken)
      // Per response, not per turn: a long turn shows its cache at once.
      const { input_tokens, cache_read_input_tokens, cache_creation_input_tokens } = response.usage
      const input = input_tokens + cache_read_input_tokens + cache_creation_input_tokens
      cacheHit = input > 0 ? cache_read_input_tokens / input : undefined
      collectSoon($)
    }
    return response
  })

  // 1. Spinner: themed icon + phrase. Time, token count and suffix stay the engine's.
  // Terminal only: on the desktop `word` is the step's real description.
  on('ui.render', { component: 'Spinner', surface: 'terminal' }, async ($, e, next) => {
    if (e.props.message !== null) return next(e)
    const t = themeAt(current)
    const now = await $.clock.now()
    const word = `${pick(t.icons, e.props.word)} ${spinnerPhrase(t, e.props.word, { turnStartMs: turnStartMs ?? now, nowMs: now, isSpicy: spicy === 'on' })}`
    return next({ ...e, props: { ...e.props, word } })
  })

  // 2. TurnDuration: theme frozen at the row's first draw. Reading tpsTickAtom
  // subscribes the row to turn.complete (not the theme tick), so a finished
  // turn repaints the duration rows once to pick up their tok/s, and the
  // rotation still never repaints history.
  on('ui.render', { component: 'TurnDuration' }, async ($, e) => {
    await read($, tpsTickAtom)
    let i = frozen.get(e.requestId)
    if (i === undefined) {
      i = current
      frozen.set(e.requestId, i)
      const oldest = frozen.keys().next()
      if (frozen.size > MAX_FROZEN && !oldest.done) frozen.delete(oldest.value)
    }
    const t = themeAt(i)
    // Freeze tok/s per row the first draw it is known, so a later turn sharing
    // this durationMs cannot change an older row's number on a repaint.
    let tps = frozenTps.get(e.requestId)
    if (tps === undefined) {
      const found = tokPerSec.get(e.props.durationMs)
      if (found !== undefined) {
        tps = found
        frozenTps.set(e.requestId, found)
        const oldest = frozenTps.keys().next()
        if (frozenTps.size > MAX_FROZEN && !oldest.done) frozenTps.delete(oldest.value)
      }
    }
    const { Text } = $.ui.resolve(e)
    return (
      <Text dimColor>
        {t.icons[3]} {t.done} trong {formatDuration(e.props.durationMs)}
        {tps ? ` · ${tps} tok/s` : ''}
      </Text>
    )
  })

  // 3. PromptHint: tail only; `hint` (and its live pills) untouched.
  // Hidden in the desktop app, where the prompt box has its own backdrop.
  on('ui.render', { component: 'PromptHint' }, async ($, e, next) => {
    if (e.surface === 'desktop') return next(e)
    const t = themeAt(await read($, shownAtom))
    return next({ ...e, props: { ...e.props, tail: `  ${t.icons[1]} ${t.hint}` } })
  })

  // 4. SessionMode: one extra label with the theme's name.
  on('ui.render', { component: 'SessionMode' }, async ($, e, next) => {
    if (e.surface === 'desktop') return next(e)
    const t = themeAt(await read($, shownAtom))
    if (await read($, ringAtom)) return next(e)
    return next({ ...e, props: { ...e.props, modes: [...e.props.modes, `${t.icons[0]} ${t.name}`] } })
  })

  // The engine measured the session: a new context fill, limit or cost.
  on('session.measure', async ($, e, next) => {
    collectSoon($)
    return next(e)
  })

  // StatusLine: drawn here, painted at each beat; no settings key and no process.
  // It takes the place of a `statusLine` command of the person's settings.
  on('ui.render', { component: 'StatusLine' }, async ($, e, next) => {
    await read($, beatAtom)
    if (!figures) return next(e)
    const now = await $.clock.now()
    const isRinged = isRingShown()
    const rows = isRinged ? layout.map(parts => parts.filter(part => part !== 'cache')) : layout
    const figuresText = statusText({ ...figures, speed: speedText(e.props.isWorking ? liveSpeed(samples, charsPerToken) : null, measured) }, themeAt(current), { nowMs: now, columns: e.props.columns, layout: rows })
    const text = isRinged ? RING_ROW + figuresText : figuresText
    noteStatusRows(text.split('\n').length)
    return next({ ...e, props: { ...e.props, text: animate(text, current, now / 1000, style) } })
  })

  // The frame and the pixel scenes around the prompt (overlay.tsx).
  on('ui.render', { component: 'Underlay', surface: 'terminal' }, async ($, e, next) => (await drawRow($, e, live())) ?? next(e))
  on('ui.render', { component: 'AbovePrompt', surface: 'terminal' }, async ($, e, next) => (await drawBand($, e, live())) ?? next(e))
  // The row stands on the prompt box, so it must know how tall the draft is.
  on('prompt.edit', async ($, e, next) => {
    const box = await next(e)
    noteDraft(box.text)
    noteKey()
    return box
  })
  on('prompt.change', async ($, e, next) => {
    noteDraft(e.text)
    return next(e)
  })

  // 5. Windows toast once per finished main-loop turn that
  // answered (no in-terminal toast). A failure to notify is ignored.
  // Not awaited: the turn's end never waits on a notification.
  on('turn.complete', async ($, e, next) => {
    const done = await next(e)
    // Record tok/s only for a main-loop turn that answered: a subagent's turn
    // would pollute the durationMs map and repaint every row, and an aborted or
    // errored turn's rate is meaningless. Keyed by durationMs (the row carries
    // no turnId); the tick bump then repaints the matching row.
    const tps = e.agentId === undefined && e.reason === 'answer' && e.usage ? formatTokPerSec(e.usage.output_tokens, e.durationMs) : null
    if (e.agentId === undefined) collectSoon($)
    if (e.agentId === undefined && e.reason === 'answer') startParty()
    if (tps) {
      tokPerSec.set(e.durationMs, tps)
      const oldest = tokPerSec.keys().next()
      if (tokPerSec.size > MAX_FROZEN && !oldest.done) tokPerSec.delete(oldest.value)
      await update($, tpsTickAtom, n => n + 1)
    }
    if (e.agentId === undefined && e.reason === 'answer' && e.durationMs >= MIN_TOAST_TURN_MS && e.turnId !== notifiedTurn) {
      notifiedTurn = e.turnId
      const stats = [formatDuration(e.durationMs), ...(tps ? [`${tps} tok/s`] : [])]
      const finish = { theme: themeAt(current), style, stats }
      void homeDir($).then(home => notify($, home, finish)).catch(() => undefined)
    }
    return done
  })
}
