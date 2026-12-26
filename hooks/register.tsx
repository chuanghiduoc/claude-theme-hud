import { atom, read, update } from 'claude-code'
import type { EngineInterface, Register, Timer } from 'claude-code'

import { setUpMinttyEmojis } from './mintty'
import { animate } from './rainbow'
import { addSample, calibrate, liveSpeed, measuredSpeed, speedText } from './speed'
import type { Sample } from './speed'
import { folderName, statusText } from './statusline'
import type { Figures } from './statusline'
import { DEFAULT_STYLE, THEME_SECS, THEMES, formatDuration, formatTokPerSec, parsePinText, parseStyle, parseTheme, pick, spinnerPhrase, STYLES, themeAt, themeIndex } from './themes'
import type { Style } from './themes'

// `/theme` is a built-in of Claude Code (its color theme picker): registering
// it is refused, so the mod's command is `/theme-hud`.
const COMMAND = 'theme-hud'

// The single source of truth for the pin is this file, shared by all sessions:
// a theme index (0-based), or empty/missing for auto.
const PIN_FILE = '/.claude/theme-hud/pin'
const STYLE_FILE = '/.claude/theme-hud/style'
// A shorter turn raises no toast: the person is still at the screen.
const MIN_TOAST_TURN_MS = 30_000
const BEAT_MS = 250
const PERIOD_MS = THEME_SECS * 1000
const MAX_FROZEN = 500

// Windows toast through Windows PowerShell 5.1 (WinRT ToastNotificationManager,
// PowerShell's own AppUserModelID, gone after 6 s). The script is this fixed
// text, written to ~/.claude/theme-hud/toast.ps1 and run with -File; text and
// title go in as argv, base64 UTF-8, never spliced into a command: PowerShell
// splits a `-name:value` argument even under -File, and base64 cannot start
// with `-`. Everything the script prints goes to $null; it exits 1 on failure.
const NOTIFY_TITLE = 'Claude Code'
const TOAST_FILE = '/.claude/theme-hud/toast.ps1'
export const TOAST_SCRIPT = [
  '# theme-hud: Windows toast. Text and title arrive as base64 UTF-8 argv, never as code.',
  'try {',
  '  & {',
  "    $ErrorActionPreference = 'Stop'",
  '    $u = [Text.Encoding]::UTF8',
  '    $text = $u.GetString([Convert]::FromBase64String($args[0]))',
  '    $title = $u.GetString([Convert]::FromBase64String($args[1]))',
  '    $null = [Windows.UI.Notifications.ToastNotificationManager, Windows.UI.Notifications, ContentType = WindowsRuntime]',
  '    $xml = [Windows.UI.Notifications.ToastNotificationManager]::GetTemplateContent([Windows.UI.Notifications.ToastTemplateType]::ToastText02)',
  "    $nodes = $xml.GetElementsByTagName('text')",
  '    $null = $nodes.Item(0).AppendChild($xml.CreateTextNode($title))',
  '    $null = $nodes.Item(1).AppendChild($xml.CreateTextNode($text))',
  '    $toast = [Windows.UI.Notifications.ToastNotification]::new($xml)',
  '    $toast.ExpirationTime = [DateTimeOffset]::Now.AddSeconds(6)',
  "    $app = '{1AC14E77-02E7-4E5D-B744-2EB1AE5198B7}\\WindowsPowerShell\\v1.0\\powershell.exe'",
  '    [Windows.UI.Notifications.ToastNotificationManager]::CreateToastNotifier($app).Show($toast)',
  '  } @args *> $null',
  '} catch { exit 1 }',
  '',
].join('\r\n')
const b64 = (s: string) => {
  const bytes = new TextEncoder().encode(s)
  let bin = ''
  for (const b of bytes) bin += String.fromCharCode(b)
  return btoa(bin)
}
export const toastArgv = (systemRoot: string, script: string, text: string): string[] => [
  systemRoot + '\\System32\\WindowsPowerShell\\v1.0\\powershell.exe',
  '-NoProfile', '-NonInteractive', '-ExecutionPolicy', 'Bypass', '-WindowStyle', 'Hidden',
  '-File', script, b64(text), b64(NOTIFY_TITLE),
]

// The theme on screen. Only the sites that show "the current theme"
// (PromptHint, SessionMode) read this atom, so writing it redraws exactly
// those, nothing in the transcript.
const shownAtom = atom({ plugin: 'theme-hud', key: 'shown' } as const, themeIndex(Date.now()))

// Bumped once per finished turn so the TurnDuration rows re-read `tokPerSec`.
// It never carries the value, only the change: it moves on turn.complete, not
// on the theme tick, so the rotation never repaints the transcript.
const tpsTickAtom = atom({ plugin: 'theme-hud', key: 'tpsTick' } as const, 0)

// The time the status line's rainbow is drawn for. Only the StatusLine hook
// reads it, so the beat redraws that row alone.
const beatAtom = atom({ plugin: 'theme-hud', key: 'beat' } as const, 0)

// Module state, rebuilt at session.start after every load or reload (a reload
// re-evaluates this module and cancels the old environment's timers).
let pin: number | null = null
let style: Style = DEFAULT_STYLE
let pinGeneration = 0 // bumped by /theme-hud, so a tick's older file read can't undo it
let current = themeIndex(Date.now())
let timer: Timer | undefined
let beatTimer: Timer | undefined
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

// The script file is (re)written once per module load, so it always matches
// TOAST_SCRIPT. One try, no retry: a timeout may already have shown the toast.
let toastWritten = false
async function notify($: EngineInterface, text: string) {
  const script = (await homeDir($)) + TOAST_FILE
  if (!toastWritten) {
    await $.fs.write(script, TOAST_SCRIPT)
    toastWritten = true
  }
  const root = (await $.env.get('SystemRoot')) || 'C:\\Windows'
  await $.process.run(toastArgv(root, script, text), { timeoutMs: 10000 })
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
    const [filePin, fileStyle] = [await readPin($), await readStyle($)]
    if (generation === pinGeneration) {
      pin = filePin
      style = fileStyle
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
}

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    turnStartMs = undefined
    samples = []
    measured = null
    try {
      pin = await readPin($)
      style = await readStyle($)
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
        argumentHint: '[tên|số|auto|style accent|rainbow]',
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
          ...THEMES.map(
            (t, i) => `${i === current ? '▶' : ' '} ${i + 1}. ${t.icons.join(' ')}  ${t.name}${i === current ? '  ← đang hiện' : ''}`,
          ),
          `Dùng: /${COMMAND} <tên|số> để ghim · /${COMMAND} auto để xoay lại`,
          `Màu: ${style} · /${COMMAND} style <${STYLES.join('|')}> để đổi`,
        ].join('\n'),
      }
    }

    const styleArg = /^style(?:\s+(.*))?$/i.exec(arg)
    if (styleArg) return { text: await setStyle($, styleArg[1] ?? '') }

    const wanted = arg.toLowerCase() === 'auto' ? null : parseTheme(arg)
    if (wanted === undefined) return { text: `Không có chủ đề "${arg}". Gõ /${COMMAND} để xem danh sách.` }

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
    }
    return response
  })

  // 1. Spinner: themed icon + phrase. Time, token count and suffix stay the engine's.
  // Terminal only: on the desktop `word` is the step's real description.
  on('ui.render', { component: 'Spinner', surface: 'terminal' }, async ($, e, next) => {
    if (e.props.message !== null) return next(e)
    const t = themeAt(current)
    const now = await $.clock.now()
    const word = `${pick(t.icons, e.props.word)} ${spinnerPhrase(t, e.props.word, turnStartMs ?? now, now)}`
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
    const text = statusText({ ...figures, speed: speedText(e.props.isWorking ? liveSpeed(samples, charsPerToken) : null, measured) }, themeAt(current), now, e.props.columns)
    return next({ ...e, props: { ...e.props, text: animate(text, current, now / 1000, style) } })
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
    if (e.agentId === undefined && e.usage) {
      const { input_tokens, cache_read_input_tokens, cache_creation_input_tokens } = e.usage
      const input = input_tokens + cache_read_input_tokens + cache_creation_input_tokens
      cacheHit = input > 0 ? cache_read_input_tokens / input : undefined
      collectSoon($)
    }
    if (tps) {
      tokPerSec.set(e.durationMs, tps)
      const oldest = tokPerSec.keys().next()
      if (tokPerSec.size > MAX_FROZEN && !oldest.done) tokPerSec.delete(oldest.value)
      await update($, tpsTickAtom, n => n + 1)
    }
    if (e.agentId === undefined && e.reason === 'answer' && e.durationMs >= MIN_TOAST_TURN_MS && e.turnId !== notifiedTurn) {
      notifiedTurn = e.turnId
      void notify($, themeAt(current).notify).catch(() => undefined)
    }
    return done
  })
}
