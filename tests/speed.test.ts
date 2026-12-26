import { describe, expect, test } from 'claude-code/testing'

import { addSample, calibrate, liveSpeed, measuredSpeed, speedText } from '../hooks/speed'

describe('output speed', () => {
  test('live: over the last 3 s only', () => {
    let samples = addSample([], { atMs: 0, chars: 0 })
    samples = addSample(samples, { atMs: 1_000, chars: 400 })
    expect(liveSpeed(samples)).toBe(100)
    samples = addSample(samples, { atMs: 10_000, chars: 400 })
    expect(samples).toHaveLength(1)
    expect(liveSpeed(samples)).toBeNull()
  })

  test('live: null while nothing streams', () => {
    expect(liveSpeed([])).toBeNull()
    expect(liveSpeed([{ atMs: 0, chars: 9 }, { atMs: 500, chars: 9 }])).toBeNull()
  })

  test('live: null until the samples span one second', () => {
    expect(liveSpeed([{ atMs: 0, chars: 0 }, { atMs: 250, chars: 2_000 }])).toBeNull()
  })

  test('measured, calibrated, written', () => {
    expect(measuredSpeed(100, 2_000)).toBe(50)
    expect(measuredSpeed(0, 2_000)).toBeNull()
    expect(measuredSpeed(100, 0)).toBeNull()
    expect(calibrate(250, 100)).toBe(2.5)
    expect(calibrate(10, 100, 2.5)).toBe(2.5)
    expect(speedText(51.6, 40)).toBe('~52 tok/s')
    expect(speedText(null, 49.4)).toBe('49 tok/s')
    expect(speedText(null, null)).toBeUndefined()
  })
})
