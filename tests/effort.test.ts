import { describe, expect, test } from 'claude-code/testing'

import { effortInLogo, effortInSettings } from '../hooks/effort'

describe('effort level before the first request', () => {
  test('the logo names it, or the model has none', () => {
    expect(effortInLogo('Opus 5.6 with medium effort')).toBe('medium')
    expect(effortInLogo('Haiku 5.5')).toBeUndefined()
    expect(effortInLogo('Opus 5.6 with odd effort')).toBeUndefined()
  })

  test('the settings: the level of the model, then the one for every model', () => {
    const settings = { effortLevel: 'low', modelSettings: { 'claude-opus-5-6': { effortLevel: 'high' }, 'claude-fable-5-2': { effortLevel: 7 } } }
    expect(effortInSettings(settings, 'claude-opus-5-6[1m]')).toBe('high')
    expect(effortInSettings(settings, 'claude-fable-5-2')).toBe('low')
    for (const damaged of [undefined, null, 'x', {}, { modelSettings: null }]) expect(effortInSettings(damaged, 'claude-opus-5-6')).toBeUndefined()
  })
})
