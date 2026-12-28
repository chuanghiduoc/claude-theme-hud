import type { EngineInterface } from 'claude-code'

import { THEMES } from './themes'

// Git Bash (mintty) draws emoji in one color until it has a set of emoji images and an
// `Emojis=` setting. The mod carries the images of its own icons and sets this up once.

const MARKER_FILE = '/.claude/theme-hud/emoji'
const IMAGE_DIR = '/.config/mintty/emojis/noto/'
const BACKUP_SUFFIX = '.bak-theme-hud'
const HOME_CONFIG = '/.minttyrc'
const XDG_CONFIG = '/.config/mintty/config'
const TOAST_MS = 15_000
const COPIES_AT_ONCE = 24

/** The Noto image of a one-code-point emoji, by the name mintty looks for. */
export const imageName = (icon: string): string => `emoji_u${(icon.codePointAt(0) ?? 0).toString(16).padStart(4, '0')}.png`

/** Every image that the themes use. */
export const IMAGES: readonly string[] = [...new Set(THEMES.flatMap(theme => theme.icons).map(imageName))]

// The marker names the number of images, so an update that brings more is seen.
const MARKER = `noto ${IMAGES.length}`

/** Whether the person chose an emoji set, `none` included. */
export const hasEmojiSetting = (config: string): boolean => /^[ \t]*Emojis[ \t]*=/im.test(config)

/** The config with the Noto set added as its last line; the line ending stays the file's. */
export const withNotoEmojis = (config: string): string => {
  const eol = config.includes('\r\n') ? '\r\n' : '\n'
  const gap = config === '' || config.endsWith('\n') ? '' : eol
  return `${config}${gap}Emojis=noto${eol}`
}

async function copyImage($: EngineInterface, home: string, image: string) {
  const to = home + IMAGE_DIR + image
  if (!(await $.fs.exists(to))) await $.fs.copy(`${$.plugin.root}/assets/emojis/noto/${image}`, to)
}

async function copyImages($: EngineInterface, home: string) {
  for (let i = 0; i < IMAGES.length; i += COPIES_AT_ONCE) {
    await Promise.all(IMAGES.slice(i, i + COPIES_AT_ONCE).map(image => copyImage($, home, image)))
  }
}

/** After an update with new themes: only their images are missing. The settings stay as they are. */
async function addNewImages($: EngineInterface, home: string) {
  const marker = home + MARKER_FILE
  if ((await $.fs.read(marker)) === MARKER) return
  await copyImages($, home)
  await $.fs.write(marker, MARKER)
}

/**
 * Give mintty color emoji, once per home folder. The marker is written last: a setup cut
 * short runs again, and a person who removes the setting afterwards keeps it removed.
 */
export async function setUpMinttyEmojis($: EngineInterface, home: string): Promise<void> {
  if ((await $.env.get('TERM_PROGRAM')) !== 'mintty') return
  if (await $.fs.exists(home + MARKER_FILE)) return addNewImages($, home)

  const appData = await $.env.get('APPDATA')
  const paths = [home + HOME_CONFIG, home + XDG_CONFIG, ...(appData ? [`${appData}/mintty/config`] : [])]
  const configs: Array<{ path: string; text: string }> = []
  for (const path of paths) {
    if (await $.fs.exists(path)) configs.push({ path, text: await $.fs.read(path) })
  }
  if (configs.some(config => hasEmojiSetting(config.text))) return

  const target = configs[0]
  // Writing text back would damage a file that is not UTF-8.
  if (target?.text.includes('\uFFFD')) throw new Error(`${target.path} không phải UTF-8, hãy tự thêm dòng Emojis=noto`)

  await copyImages($, home)
  if (target && !(await $.fs.exists(target.path + BACKUP_SUFFIX))) await $.fs.copy(target.path, target.path + BACKUP_SUFFIX)
  await $.fs.write(target?.path ?? home + HOME_CONFIG, withNotoEmojis(target?.text ?? ''))
  await $.fs.write(home + MARKER_FILE, MARKER)
  $.ui.toast('theme-hud: đã cài emoji màu cho Git Bash. Mở cửa sổ mới để thấy.', { timeoutMs: TOAST_MS })
}
