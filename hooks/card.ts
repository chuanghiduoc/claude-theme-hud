import { imageName } from './mintty'
import type { Style, Theme } from './themes'

// The animated card at the end of a turn. Windows draws a toast in its own colors, so
// the card is a WPF window (scripts/card.ps1); this file makes the data that it shows.

/** A finished turn, as the notification tells it. */
export type Finish = {
  theme: Theme
  style: Style
  /** Short figures, such as "3m 12s". */
  stats: readonly string[]
}

/** The JSON that scripts/card.ps1 reads. Images are absolute paths. */
export type CardData = {
  name: string
  title: string
  text: string
  icon: string
  hero: string
  confetti: readonly string[]
  accent: readonly string[]
  rim: readonly string[]
  stats: readonly string[]
  /** The path of a .wav or .mp3 file, `windows` for the Windows sound, or empty for none. */
  sound: string
  showMs: number
}

const SHOW_MS = 7_000
// The first and last colors are the same: the gradient turns around the card.
const RAINBOW = ['#ff4d6d', '#ff9f1c', '#ffe066', '#38d430', '#4cc9f0', '#9d4edd', '#ff4d6d'] as const

export const cardData = (
  root: string,
  identity: { name: string; title: string; icon: string; sound: string },
  { theme, style, stats }: Finish,
): CardData => {
  const image = (emoji: string) => `${root}/assets/emojis/noto/${imageName(emoji)}`
  // WPF draws an emoji in text with one color, so the leading one becomes the big image.
  const [, emoji = theme.icons[0], text = theme.notify] = /^(\p{Extended_Pictographic}) (.+)$/u.exec(theme.notify) ?? []
  const [first, second] = theme.accent
  return {
    name: identity.name,
    title: identity.title,
    text,
    icon: identity.icon,
    hero: image(emoji),
    confetti: theme.icons.map(image),
    accent: theme.accent,
    rim: style === 'rainbow' ? RAINBOW : [first, second, first],
    stats,
    sound: identity.sound,
    showMs: SHOW_MS,
  }
}
