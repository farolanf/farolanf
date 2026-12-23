import { describe, expect, it } from 'vitest'
import config from '../vitest.config.mjs'

// Removing `reportOnFailure` breaks nothing in a green run, so only this test
// stands between a config tidy-up and a report that vanishes on the next failure.
describe('a red suite must not delete the coverage report', () => {
  const coverage = config.test?.coverage

  it('has a coverage block for the rules below to apply to', () => {
    expect(coverage).toBeDefined()
  })

  it('writes the report even when a test fails', () => {
    expect(coverage?.reportOnFailure).toBe(true)
  })

  it('does not keep a stale report by turning off the clean', () => {
    expect(coverage?.clean).toBeUndefined()
  })

  it('writes the machine-readable summary where the dashboard reads it', () => {
    expect(coverage?.reportsDirectory).toBe('coverage')
    expect(coverage?.reporter).toContain('json-summary')
  })
})
