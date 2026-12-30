/** Index of the theme on screen now (0-based, as the status line counts). */
export type ThemeHudShown = number

/**
 * Output speeds in tok/s: of the last response, and of each finished turn, oldest first.
 * A turn is found by its `durationMs`: the TurnDuration row carries no turn id.
 */
export type ThemeHudSpeeds = {
  measured: number | null
  turns: readonly { durationMs: number; tokPerSec: string }[]
}

/** The effort level of the last request; null when it had none, or before the first one. */
export type ThemeHudEffort = string | null

/** Epoch milliseconds the status line's rainbow was last drawn for. */
export type ThemeHudBeat = number

declare module 'claude-code' {
  interface PluginState {
    'theme-hud': { shown: ThemeHudShown; speeds: ThemeHudSpeeds; effort: ThemeHudEffort; beat: ThemeHudBeat }
  }
}
