import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import { buildDauSeries } from './adminDau.ts'

const NOW = new Date('2026-12-17T15:00:00.000Z')

describe('seven-day DAU', () => {
  it('always returns seven dated bars, with today last', () => {
    const series = buildDauSeries([], NOW)
    assert.equal(series.length, 7)
    assert.deepEqual(series.map(point => point.date), [
      '2026-12-11',
      '2026-12-12',
      '2026-12-13',
      '2026-12-14',
      '2026-12-15',
      '2026-12-16',
      '2026-12-17',
    ])
    assert.ok(series.every(point => point.count === 0))
  })

  it('counts a user once per day across sources and keeps them on each active day', () => {
    const series = buildDauSeries([
      { userId: 'a', date: '2026-12-17T08:00:00.000Z' },
      { userId: 'a', date: '2026-12-15' },
      { userId: 'a', date: '2026-12-15T22:00:00.000Z' },
      { userId: 'b', date: '2026-12-15' },
      { userId: 'c', date: '2026-12-11' },
      { userId: 'monthly', date: '2026-12-01' },
    ], NOW)
    const byDate = Object.fromEntries(series.map(point => [point.date, point.count]))
    assert.equal(byDate['2026-12-11'], 1)
    assert.equal(byDate['2026-12-12'], 0)
    assert.equal(byDate['2026-12-15'], 2)
    assert.equal(byDate['2026-12-17'], 1)
    assert.equal(byDate['2026-12-01'], undefined)
  })
})
