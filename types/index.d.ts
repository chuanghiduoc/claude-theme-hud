/** Index of the theme on screen now (0-based, as the status line counts). */
export type ThemeHudShown = number

/**
 * A counter bumped on each turn.complete so the TurnDuration rows re-read the
 * per-turn tok/s map (which turn.complete fills). Its value is never shown;
 * only the change matters, and it changes once per turn — not on theme ticks —
 * so history is not repainted by the rotation.
 */
export type ThemeHudTpsTick = number

/** Epoch milliseconds the status line's rainbow was last drawn for. */
export type ThemeHudBeat = number

/** A counter bumped when the frame or a scene needs a redraw instead of a blit. */
export type ThemeHudOverlay = number

/** Whether the neon frame is on screen. */
export type ThemeHudRing = boolean

declare module 'claude-code' {
  interface PluginState {
    'theme-hud': { shown: ThemeHudShown; tpsTick: ThemeHudTpsTick; beat: ThemeHudBeat; overlay: ThemeHudOverlay; ring: ThemeHudRing }
  }
}
