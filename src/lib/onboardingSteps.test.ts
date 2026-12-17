import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import {
  nextOnboardingStep,
  previousOnboardingStep,
  remapOnboardingStep,
} from './onboardingSteps.ts'

describe('onboarding step remap', () => {
  it('moves a known server off the removed day step and leaves later steps put', () => {
    assert.equal(remapOnboardingStep(4, true), 5)
    assert.equal(remapOnboardingStep(5, true), 5)
    assert.equal(remapOnboardingStep(6, true), 6)
    assert.equal(remapOnboardingStep(16, true), 16)
    assert.equal(remapOnboardingStep(3, true), 3)
    assert.equal(remapOnboardingStep(1, true), 1)
  })

  it('keeps the manual day step for a server that is not on the table', () => {
    assert.equal(remapOnboardingStep(4, false), 4)
    assert.equal(remapOnboardingStep(5, false), 5)
    assert.equal(remapOnboardingStep(8, false), 8)
  })

  it('skips the day step forward and backward only for a known server', () => {
    assert.equal(nextOnboardingStep(3, true), 5)
    assert.equal(nextOnboardingStep(3, false), 4)
    assert.equal(nextOnboardingStep(5, true), 6)
    assert.equal(previousOnboardingStep(5, true), 3)
    assert.equal(previousOnboardingStep(5, false), 4)
    assert.equal(previousOnboardingStep(6, true), 5)
    assert.equal(previousOnboardingStep(4, false), 3)
  })
})
