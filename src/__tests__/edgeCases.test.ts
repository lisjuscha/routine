import { describe, it, expect } from 'vitest'
import { buildStretchingPhases, totalStretchingDuration } from '../utils/stretchingPhases'
import { buildBreathPhases, totalBreathDuration } from '../utils/breathPhases'

const stretchSettings = {
  durationKurz: 30, durationMittel: 45, durationLang: 60,
  pauseSideSwitch: 5, pauseBetweenExercises: 5,
}
const breathSettings = { breathInDuration: 4, breathOutDuration: 6 }

describe('empty inputs do not crash', () => {
  it('buildStretchingPhases with no exercises → []', () => {
    expect(buildStretchingPhases([], 'kurz', stretchSettings)).toEqual([])
  })
  it('totalStretchingDuration([]) → 0', () => {
    expect(totalStretchingDuration([])).toBe(0)
  })
  it('totalBreathDuration([]) → 0', () => {
    expect(totalBreathDuration([])).toBe(0)
  })
})

describe('breath cycles — remainder handling (resonanz)', () => {
  const phases = buildBreathPhases('resonanz', breathSettings)
  it('fills the leftover seconds with a final rest phase', () => {
    // 300 s / (5 + 5.5) = 28 full cycles = 294 s → 6 s remainder as rest.
    const last = phases[phases.length - 1]
    expect(last.type).toBe('rest')
    expect(last.duration).toBeCloseTo(6, 5)
  })
  it('has exactly 28 inhale phases', () => {
    expect(phases.filter(p => p.type === 'in')).toHaveLength(28)
  })
  it('still totals exactly 300 s', () => {
    expect(totalBreathDuration(phases)).toBeCloseTo(300, 5)
  })
})
