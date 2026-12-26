// Output speed for the status line. While the model writes, the engine gives characters
// and no token count, so the live figure is an estimate over the last seconds. When a
// response ends, its real token count gives the measured figure.

export type Sample = { atMs: number; chars: number }

const WINDOW_MS = 3_000
// Over a shorter time, one burst of text gives a speed that is much too high.
const MIN_SPAN_MS = 1_000
const DEFAULT_CHARS_PER_TOKEN = 4
// Outside this range the response had hidden text (thinking), so it calibrates nothing.
const MIN_CHARS_PER_TOKEN = 1.5
const MAX_CHARS_PER_TOKEN = 5

/** Add a sample of the total characters so far; drop those older than the window. */
export const addSample = (samples: readonly Sample[], sample: Sample): Sample[] =>
  [...samples.filter(s => sample.atMs - s.atMs <= WINDOW_MS), sample]

/** Estimated tok/s over the window; null when no text arrived in it, or it is too short. */
export const liveSpeed = (samples: readonly Sample[], charsPerToken = DEFAULT_CHARS_PER_TOKEN): number | null => {
  const first = samples[0]
  const last = samples.at(-1)
  if (!first || !last || last.atMs - first.atMs < MIN_SPAN_MS || last.chars <= first.chars) return null
  return ((last.chars - first.chars) / charsPerToken) / ((last.atMs - first.atMs) / 1000)
}

/** Measured tok/s of one response, from its request to its end; null when it cannot be computed. */
export const measuredSpeed = (outputTokens: number, elapsedMs: number): number | null =>
  outputTokens > 0 && elapsedMs > 0 ? outputTokens / (elapsedMs / 1000) : null

/** Characters per token of a response (Vietnamese has fewer than English), or `previous`. */
export const calibrate = (chars: number, outputTokens: number, previous = DEFAULT_CHARS_PER_TOKEN): number => {
  const ratio = chars / outputTokens
  return ratio >= MIN_CHARS_PER_TOKEN && ratio <= MAX_CHARS_PER_TOKEN ? ratio : previous
}

/** `~52 tok/s` live, `49 tok/s` measured; undefined when neither is known. */
export const speedText = (live: number | null, measured: number | null): string | undefined => {
  if (live !== null) return `~${Math.round(live)} tok/s`
  return measured === null ? undefined : `${Math.round(measured)} tok/s`
}
