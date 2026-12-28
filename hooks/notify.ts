import type { EngineInterface } from 'claude-code'

import { cardData } from './card'
import type { Finish } from './card'
import { imageName } from './mintty'

// The Windows notification at the end of a turn, and the name, title, icon and style that
// the person gives it with `/theme-hud notify`. The style `card` is the animated card
// (card.ts); `windows` is a standard toast, which also replaces a card that cannot show.
//
// Windows shows a toast under a registered app identity (AppUserModelID). The script
// registers one for this mod in HKCU, so the toast has its own name and icon. When that
// fails there is no toast: one under PowerShell's identity looks like another program's.
//
// The script is this fixed text, written to ~/.claude/theme-hud/toast.ps1 and run with
// -File; every value goes in as argv, base64 UTF-8, never spliced into a command:
// PowerShell splits a `-name:value` argument even under -File, and base64 cannot start
// with `-`. Everything the script prints goes to $null; it exits 1 on failure.

export type Identity = {
  /** The app name above the notification. */
  name: string
  /** The bold first line. */
  title: string
  /** An emoji, or the absolute path of an image. */
  icon: string
  style: NotifyStyle
  /** A name of SOUNDS, `random`, `windows`, `off`, or the absolute path of a .wav or .mp3 file. */
  sound: string
}

/** The sounds in assets/sounds. */
export const SOUNDS = ['kalimba', 'marimba', 'lofi', 'bowl', 'harp', 'dream', 'drop'] as const
const SOUND_CHOICES: readonly string[] = [...SOUNDS, 'random', 'windows', 'off']

export const NOTIFY_STYLES = ['card', 'windows'] as const
export type NotifyStyle = (typeof NOTIFY_STYLES)[number]

export const DEFAULT_IDENTITY: Identity = { name: 'Trùm Đốt Token', title: 'Claude Code', icon: '🔥', style: 'card', sound: 'lofi' }

const DIR = '/.claude/theme-hud'
const TOAST_FILE = `${DIR}/toast.ps1`
const IDENTITY_FILE = `${DIR}/notify.json`
const ICON_DIR = `${DIR}/icons/`
const MAX_TEXT = 60
const RUN_TIMEOUT_MS = 10_000
// Up to 8 s of waiting for the end of Do Not Disturb, then about 9 s of card.
const CARD_TIMEOUT_MS = 25_000
const USAGE = [
  'Dùng: /theme-hud notify name <tên> · title <tiêu đề> · icon <emoji | đường dẫn ảnh>',
  '/theme-hud notify style card (thẻ hiệu ứng) | windows (thông báo thường)',
  `/theme-hud notify sound <${SOUND_CHOICES.join(' | ')} | đường dẫn .wav, .mp3>`,
  '/theme-hud notify test để nghe và xem thử · /theme-hud notify reset để về mặc định',
].join('\n')

export const TOAST_SCRIPT = [
  '# theme-hud: Windows toast. Every value arrives as base64 UTF-8 argv, never as code.',
  'try {',
  '  & {',
  "    $ErrorActionPreference = 'Stop'",
  '    $u = [Text.Encoding]::UTF8',
  '    $text = $u.GetString([Convert]::FromBase64String($args[0]))',
  '    $title = $u.GetString([Convert]::FromBase64String($args[1]))',
  "    $app = 'ThemeHud.Notify'",
  '    # An older session of the mod sends two values: the identity stays as it is.',
  '    if ($args.Count -ge 4) {',
  '      $key = "HKCU:\\Software\\Classes\\AppUserModelId\\$app"',
  '      if (-not (Test-Path $key)) { $null = New-Item -Path $key -Force }',
  '      Set-ItemProperty -Path $key -Name DisplayName -Value $u.GetString([Convert]::FromBase64String($args[2]))',
  "      Set-ItemProperty -Path $key -Name IconUri -Value $u.GetString([Convert]::FromBase64String($args[3])).Replace('/', '\\')",
  '    }',
  '    $null = [Windows.UI.Notifications.ToastNotificationManager, Windows.UI.Notifications, ContentType = WindowsRuntime]',
  '    $xml = [Windows.UI.Notifications.ToastNotificationManager]::GetTemplateContent([Windows.UI.Notifications.ToastTemplateType]::ToastText02)',
  "    $nodes = $xml.GetElementsByTagName('text')",
  '    $null = $nodes.Item(0).AppendChild($xml.CreateTextNode($title))',
  '    $null = $nodes.Item(1).AppendChild($xml.CreateTextNode($text))',
  "    if ($args.Count -ge 5 -and $u.GetString([Convert]::FromBase64String($args[4])) -eq 'silent') {",
  "      $audio = $xml.CreateElement('audio')",
  "      $audio.SetAttribute('silent', 'true')",
  '      $null = $xml.DocumentElement.AppendChild($audio)',
  '    }',
  '    $toast = [Windows.UI.Notifications.ToastNotification]::new($xml)',
  '    # Until then the toast stays in the notification center.',
  '    $toast.ExpirationTime = [DateTimeOffset]::Now.AddHours(12)',
  "    if ($args.Count -ge 5) { $toast.SuppressPopup = $u.GetString([Convert]::FromBase64String($args[4])) -eq 'quiet' }",
  '    [Windows.UI.Notifications.ToastNotificationManager]::CreateToastNotifier($app).Show($toast)',
  '  } @args *> $null',
  '} catch { exit 1 }',
  '',
].join('\r\n')

const b64 = (s: string) => {
  let bin = ''
  for (const byte of new TextEncoder().encode(s)) bin += String.fromCharCode(byte)
  return btoa(bin)
}

const scriptArgv = (systemRoot: string, script: string, values: readonly string[]): string[] => [
  systemRoot + '\\System32\\WindowsPowerShell\\v1.0\\powershell.exe',
  '-NoProfile', '-NonInteractive', '-ExecutionPolicy', 'Bypass', '-WindowStyle', 'Hidden',
  '-File', script, ...values.map(b64),
]

/** `quiet`: only in the notification center, with no pop-up. `silent`: a pop-up with no sound. */
type ToastDisplay = 'popup' | 'quiet' | 'silent'

/** `identity.icon` is an image path here. */
export const toastArgv = (systemRoot: string, script: string, text: string, identity: Omit<Identity, 'style' | 'sound'>, display: ToastDisplay = 'popup'): string[] =>
  scriptArgv(systemRoot, script, [text, identity.title, identity.name, identity.icon, display])

const isSoundPath = (sound: string) => /^[A-Za-z]:[\\/].+\.(wav|mp3)$/i.test(sound)
const isImagePath = (icon: string) => /^[A-Za-z]:[\\/].+\.(png|jpe?g|ico)$/i.test(icon)
/** The emoji with no U+FE0F, when it is one code point; Noto names those images by it. */
const singleEmoji = (icon: string): string | undefined => {
  const chars = Array.from(icon.replace(/\uFE0F/g, ''))
  return chars.length === 1 && /\p{Extended_Pictographic}/u.test(chars[0] ?? '') ? chars[0] : undefined
}
const parseNotifyStyle = (text: unknown) => NOTIFY_STYLES.find(style => style === text)
const cleanText = (text: string) => text.replace(/\p{Cc}/gu, ' ').trim()

/** The saved identity; a value that is missing or not text is the default one. */
export const parseIdentity = (json: string): Identity => {
  let saved: unknown
  try {
    saved = JSON.parse(json)
  } catch {
    return DEFAULT_IDENTITY
  }
  if (typeof saved !== 'object' || saved === null) return DEFAULT_IDENTITY
  const values = saved as Record<string, unknown>
  const text = (key: Exclude<keyof Identity, 'style'>) => {
    const value = values[key]
    return typeof value === 'string' && cleanText(value) !== '' ? cleanText(value) : DEFAULT_IDENTITY[key]
  }
  return { name: text('name'), title: text('title'), icon: text('icon'), style: parseNotifyStyle(values.style) ?? DEFAULT_IDENTITY.style, sound: text('sound') }
}

async function readIdentity($: EngineInterface, home: string): Promise<Identity> {
  if (!(await $.fs.exists(home + IDENTITY_FILE))) return DEFAULT_IDENTITY
  return parseIdentity(await $.fs.read(home + IDENTITY_FILE))
}

/** The image of an icon, or undefined. An emoji's image is copied out of the plugin, whose folder changes at each update. */
async function iconImage($: EngineInterface, home: string, icon: string): Promise<string | undefined> {
  if (isImagePath(icon)) return (await $.fs.exists(icon)) ? icon : undefined
  const emoji = singleEmoji(icon)
  if (emoji === undefined) return undefined
  const image = imageName(emoji)
  const to = home + ICON_DIR + image
  if (await $.fs.exists(to)) return to
  // The person's own Noto set, when there is one, has every emoji.
  for (const dir of [`${$.plugin.root}/assets/emojis/noto/`, `${home}/.config/mintty/emojis/noto/`]) {
    if (!(await $.fs.exists(dir + image))) continue
    await $.fs.copy(dir + image, to)
    return to
  }
  return undefined
}

/** What card.ps1 plays: a file, `windows` for the person's own Windows sound, or nothing. */
async function soundToPlay($: EngineInterface, sound: string): Promise<string> {
  if (sound === 'windows') return sound
  if (sound === 'off') return ''
  if (isSoundPath(sound)) return (await $.fs.exists(sound)) ? sound : 'windows'
  const name = sound === 'random' ? SOUNDS[Math.floor(Math.random() * SOUNDS.length)] : SOUNDS.find(known => known === sound)
  return `${$.plugin.root}/assets/sounds/${name ?? DEFAULT_IDENTITY.sound}.wav`
}

async function soundProblem($: EngineInterface, sound: string): Promise<string | undefined> {
  if (SOUND_CHOICES.includes(sound)) return undefined
  if (isSoundPath(sound) && (await $.fs.exists(sound))) return undefined
  return `Không dùng được tiếng "${sound}". Chọn: ${SOUND_CHOICES.join(' | ')}, hoặc đường dẫn đầy đủ tới file .wav, .mp3 (ví dụ C:\\nhac\\ting.mp3).`
}

// The script file is (re)written once per module load, so it always matches
// TOAST_SCRIPT. One try, no retry: a timeout may already have shown the toast.
let isScriptWritten = false
async function showToast($: EngineInterface, home: string, text: string, identity: Identity, display: ToastDisplay): Promise<void> {
  const root = await systemRoot($)
  const script = home + TOAST_FILE
  if (!isScriptWritten) {
    await $.fs.write(script, TOAST_SCRIPT)
    isScriptWritten = true
  }
  const { exitCode } = await $.process.run(toastArgv(root, script, text, identity, display), { timeoutMs: RUN_TIMEOUT_MS })
  if (exitCode !== 0) throw new Error(`toast.ps1 thoát với mã ${exitCode}`)
}

async function systemRoot($: EngineInterface): Promise<string> {
  return (await $.env.get('SystemRoot')) || 'C:\\Windows'
}

export async function notify($: EngineInterface, home: string, finish: Finish): Promise<void> {
  const saved = await readIdentity($, home)
  const icon = (await iconImage($, home, saved.icon)) ?? (await iconImage($, home, DEFAULT_IDENTITY.icon)) ?? ''
  const identity = { ...saved, icon }
  // Windows plays a toast's sound itself; there only its own sound or silence is possible.
  let display: ToastDisplay = identity.sound === 'off' ? 'silent' : 'popup'
  if (identity.style === 'card') {
    const card = JSON.stringify(cardData($.plugin.root, { ...identity, sound: await soundToPlay($, identity.sound) }, finish))
    const { exitCode } = await $.process.run(scriptArgv(await systemRoot($), `${$.plugin.root}/scripts/card.ps1`, [card]), { timeoutMs: CARD_TIMEOUT_MS })
    // Any other code means that no card was shown (Do Not Disturb, or an error).
    // After a card, the toast only keeps a record in the notification center.
    if (exitCode === 0) display = 'quiet'
  }
  await showToast($, home, finish.theme.notify, identity, display)
}

async function change($: EngineInterface, home: string, key: keyof Identity, raw: string): Promise<string> {
  const value = cleanText(raw).replace(/^"(.*)"$/, '$1')
  if (value === '') return USAGE
  if (key === 'icon') {
    if ((await iconImage($, home, value)) === undefined) {
      return `Không dùng được icon "${value}". Icon là một emoji có trong các chủ đề, hoặc đường dẫn đầy đủ tới file .png, .jpg, .ico (ví dụ C:\\anh\\logo.png).`
    }
  } else if (key === 'sound') {
    const problem = await soundProblem($, value)
    if (problem !== undefined) return problem
  } else if (key === 'style') {
    if (parseNotifyStyle(value) === undefined) return `Kiểu thông báo phải là: ${NOTIFY_STYLES.join(' | ')}.`
  } else if (Array.from(value).length > MAX_TEXT) return `Dài quá, tối đa ${MAX_TEXT} ký tự.`
  await $.fs.write(home + IDENTITY_FILE, JSON.stringify({ ...(await readIdentity($, home)), [key]: value }, null, 2))
  return `Đã đổi ${key} của thông báo: ${value}. Xem thử: /theme-hud notify test`
}

/** Answer `/theme-hud notify <args>`. */
export async function notifyCommand($: EngineInterface, home: string, args: string, sample: Finish): Promise<string> {
  const [, action = '', value = ''] = /^(\S*)\s*([\s\S]*)$/.exec(args.trim()) ?? []
  try {
    switch (action.toLowerCase()) {
      case '': {
        const { name, title, icon, style, sound } = await readIdentity($, home)
        return `Thông báo Windows: tên "${name}" · tiêu đề "${title}" · icon ${icon} · kiểu ${style} · tiếng ${sound}\n${USAGE}`
      }
      case 'name':
        return await change($, home, 'name', value)
      case 'title':
        return await change($, home, 'title', value)
      case 'icon':
        return await change($, home, 'icon', value)
      case 'style':
        return await change($, home, 'style', value.toLowerCase())
      case 'sound':
        return await change($, home, 'sound', isSoundPath(value.replace(/"/g, '')) ? value : value.toLowerCase())
      case 'reset':
        await $.fs.write(home + IDENTITY_FILE, JSON.stringify(DEFAULT_IDENTITY, null, 2))
        return `Đã về mặc định: ${DEFAULT_IDENTITY.icon} ${DEFAULT_IDENTITY.name}.`
      case 'test':
        if ((await readIdentity($, home)).style === 'card') {
          // Not awaited: the card stays open for some seconds.
          void notify($, home, sample).catch(err => $.ui.toast(`theme-hud: thông báo bị lỗi: ${String(err)}`))
          return 'Đang bắn thẻ thử ở góc phải dưới màn hình. Đang bật Không làm phiền thì thông báo vào thẳng trung tâm thông báo.'
        }
        await notify($, home, sample)
        return 'Đã gửi thông báo thử. Không thấy thì kiểm tra chế độ Không làm phiền của Windows.'
      default:
        return `Không có lệnh "${action}".\n${USAGE}`
    }
  } catch (err) {
    return `Thông báo Windows bị lỗi: ${String(err)}`
  }
}
