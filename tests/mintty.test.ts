import { describe, expect, mock, test } from 'claude-code/testing'
import type { On } from 'claude-code'

import { IMAGES, hasEmojiSetting, imageName, withNotoEmojis } from '../hooks/mintty'

const HOME = '/home/tester'
const RC = `${HOME}/.minttyrc`
const XDG = `${HOME}/.config/mintty/config`
const MARKER = `${HOME}/.claude/theme-hud/emoji`
const BACKUP = `${RC}.bak-theme-hud`
const IMAGE_DIR = `${HOME}/.config/mintty/emojis/noto/`
const norm = (p: string) => p.replace(/\\/g, '/').replace(/^[A-Za-z]:/, '')

type Options = { files?: Record<string, string>; terminal?: string; failCopy?: boolean }

const world = (on: On, { files = {}, terminal = 'mintty', failCopy = false }: Options = {}) => {
  const w = { files: { ...files } as Record<string, string>, toasts: [] as string[], clock: mock.clock(on, { now: 1791234610_000 }) }
  const env: Record<string, string> = { HOME, TERM_PROGRAM: terminal }
  on('env.get', ($, e) => ({ value: env[e.name] }))
  on('fs.exists', ($, e) => ({ value: norm(e.path) in w.files }))
  on('fs.read', ($, e) => {
    const text = w.files[norm(e.path)]
    if (text === undefined) throw new Error(`ENOENT: ${e.path}`)
    return { value: text }
  })
  on('fs.write', ($, e: any) => { w.files[norm(e.path)] = e.text; return { value: undefined } })
  on('fs.copy', ($, e: any) => {
    if (failCopy) throw new Error('EACCES')
    w.files[norm(e.to)] = w.files[norm(e.from)] ?? 'image'
    return { value: undefined }
  })
  on('session.start', ($, e) => ({ cwd: e.cwd }))
  on('command.register', ($, e) => ({ value: { command: e.name } }))
  on('ui.toast', ($, e: any) => { w.toasts.push(e.text); return { value: undefined } })
  return w
}

const start = async ($: any, w: ReturnType<typeof world>) => {
  await $.session.start({ cwd: '/work', surface: 'terminal', isInteractive: true })
  for (let i = 0; i < 5; i++) await w.clock.settle()
}
const images = (w: ReturnType<typeof world>) => Object.keys(w.files).filter(path => path.startsWith(IMAGE_DIR))

describe('color emoji for mintty', () => {
  test('images, backup, setting, marker and one toast; the next session does nothing', async ($, on) => {
    const w = world(on, { files: { [RC]: 'Font=X\nRows=38' } })
    await start($, w)
    expect(images(w)).toHaveLength(IMAGES.length)
    expect(w.files[RC]).toBe('Font=X\nRows=38\nEmojis=noto\n')
    expect(w.files[BACKUP]).toBe('Font=X\nRows=38')
    expect(w.toasts).toHaveLength(1)
    w.files[RC] = 'Font=X\n' // the person removes the setting
    await start($, w)
    expect(w.files[RC]).toBe('Font=X\n')
    expect(w.toasts).toHaveLength(1)
  })

  test('an update with new themes adds their images only', async ($, on) => {
    const w = world(on, { files: { [RC]: 'Rows=1\n', [MARKER]: 'noto' } })
    await start($, w)
    expect(images(w)).toHaveLength(IMAGES.length)
    expect(w.files[RC]).toBe('Rows=1\n')
    expect(w.files[MARKER]).toBe(`noto ${IMAGES.length}`)
    expect(w.toasts).toHaveLength(0)
  })

  test('no config yet: one is made', async ($, on) => {
    const w = world(on)
    await start($, w)
    expect(w.files[RC]).toBe('Emojis=noto\n')
    expect(w.files[BACKUP]).toBeUndefined()
  })

  test('the config in .config/mintty is used when it is the only one', async ($, on) => {
    const w = world(on, { files: { [XDG]: 'Rows=1\r\n' } })
    await start($, w)
    expect(w.files[XDG]).toBe('Rows=1\r\nEmojis=noto\r\n')
    expect(w.files[RC]).toBeUndefined()
  })

  for (const [what, options] of [
    ['a person who chose a set', { files: { [RC]: 'Emojis=none\n' } }],
    ['a set chosen in the other config', { files: { [RC]: 'Rows=1\n', [XDG]: 'emojis = apple\n' } }],
    ['another terminal', { terminal: 'vscode', files: { [RC]: 'Rows=1\n' } }],
  ] as const) {
    test(`${what}: nothing is written`, async ($, on) => {
      const w = world(on, options)
      await start($, w)
      expect(w.files).toEqual(options.files)
      expect(w.toasts).toHaveLength(0)
    })
  }

  test('a failed copy leaves the config alone, says so and is tried again', async ($, on) => {
    const w = world(on, { files: { [RC]: 'Rows=1\n' }, failCopy: true })
    await start($, w)
    expect(w.files).toEqual({ [RC]: 'Rows=1\n' })
    expect(w.toasts[0]).toContain('chưa cài được emoji màu')
    expect(w.files[MARKER]).toBeUndefined()
  })

  test('a config that is not UTF-8 is not rewritten', async ($, on) => {
    const w = world(on, { files: { [RC]: 'Font=\uFFFD\n' } })
    await start($, w)
    expect(w.files).toEqual({ [RC]: 'Font=\uFFFD\n' })
    expect(w.toasts[0]).toContain('UTF-8')
  })

  test('helpers', () => {
    expect(imageName('🎅')).toBe('emoji_u1f385.png')
    expect(imageName('⛄')).toBe('emoji_u26c4.png')
    expect(hasEmojiSetting('# Emojis=noto\n')).toBe(false)
    expect(withNotoEmojis('')).toBe('Emojis=noto\n')
  })
})
