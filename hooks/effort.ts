import type { ModelEffort } from 'claude-code'

// The effort level before the first request. A request carries the level that it runs at,
// but a new session has none yet: the welcome logo names it, and so do the settings.

const LEVELS: readonly ModelEffort[] = ['low', 'medium', 'high', 'xhigh', 'max']

export const parseEffort = (text: unknown): ModelEffort | undefined => LEVELS.find(level => level === text)

/** The level in the logo's model line, such as "Opus 5.6 with medium effort". */
export const effortInLogo = (model: string): ModelEffort | undefined => parseEffort(/ with (\w+) effort\b/.exec(model)?.[1])

const field = (value: unknown, key: string): unknown =>
  typeof value === 'object' && value !== null ? (value as Record<string, unknown>)[key] : undefined

/** The level that the settings keep for a model, else the one for every model. */
export const effortInSettings = (settings: unknown, model: string): ModelEffort | undefined => {
  const id = model.replace(/\[.*\]$/, '')
  const own = field(field(settings, 'modelSettings'), id)
  return parseEffort(field(own, 'effortLevel')) ?? parseEffort(field(settings, 'effortLevel'))
}
