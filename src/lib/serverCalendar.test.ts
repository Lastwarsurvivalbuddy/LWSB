import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import { HEDGE_SERVERS } from '../data/hedgeServers.ts'
import {
  dayCount,
  dayCountFromCalendarDate,
  getHedgeServer,
  isKnownServer,
  liveServerFields,
  resolveServerCalendar,
  startDateFromServerDay,
} from './serverCalendar.ts'

const NOW = Date.parse('2026-12-17T12:00:00Z')

describe('game day reset (02:00 UTC)', () => {
  const openedBetweenMidnightAndReset = Date.parse('2024-01-01T00:30:00Z')

  it('counts an open between 00:00 and 02:00 UTC as the previous game date', () => {
    assert.equal(dayCount(openedBetweenMidnightAndReset, Date.parse('2024-01-01T01:59:00Z')), 1)
    assert.equal(dayCount(openedBetweenMidnightAndReset, Date.parse('2024-01-01T02:00:00Z')), 2)
    assert.equal(dayCount(openedBetweenMidnightAndReset, Date.parse('2024-01-02T01:59:00Z')), 2)
    assert.equal(dayCount(openedBetweenMidnightAndReset, Date.parse('2024-01-02T02:00:00Z')), 3)
  })

  it('does not start the next day until 02:00 UTC when open is exactly on the reset', () => {
    const openedAtReset = Date.parse('2024-01-01T02:00:00Z')
    assert.equal(dayCount(openedAtReset, Date.parse('2024-01-01T01:59:00Z')), 0)
    assert.equal(dayCount(openedAtReset, Date.parse('2024-01-01T02:00:00Z')), 1)
    assert.equal(dayCount(openedAtReset, Date.parse('2024-01-02T01:59:00Z')), 1)
    assert.equal(dayCount(openedAtReset, Date.parse('2024-01-02T02:00:00Z')), 2)
  })

  it('matches server #14, which opened at 01:59 UTC', () => {
    const server = getHedgeServer(14)
    assert.ok(server)
    assert.equal(dayCount(server.open, Date.parse('2023-09-30T01:30:00Z')), 1)
    assert.equal(dayCount(server.open, Date.parse('2023-09-30T02:00:00Z')), 2)
    assert.equal(resolveServerCalendar(14, NOW).serverDay, 1176)
  })
})

describe('hedge server table', () => {
  it('imports every listed server and leaves the known gaps unknown', () => {
    assert.equal(HEDGE_SERVERS.length, 2304)
    assert.equal(getHedgeServer(3)?.season, 7)
    assert.equal(getHedgeServer(2308)?.id, 2308)
    assert.equal(isKnownServer(4), false)
    assert.equal(isKnownServer(7), false)
    assert.equal(isKnownServer(0), false)
    assert.equal(isKnownServer(2309), false)
    assert.equal(isKnownServer(''), false)
  })

  it('returns server #3 as S7 day 25 on December 17, 2026', () => {
    const calendar = resolveServerCalendar(3, NOW)
    assert.equal(calendar.known, true)
    assert.equal(calendar.serverDay, 1276)
    assert.equal(calendar.seasonNumber, 7)
    assert.equal(calendar.seasonDay, 25)
    assert.equal(calendar.phase, 'season')
    assert.equal(calendar.label, 'S7 · Day 25')
  })

  it('labels a post-season server from that season start, not a negative or reset day', () => {
    const calendar = resolveServerCalendar(805, NOW)
    assert.equal(calendar.phase, 'post-season')
    assert.equal(calendar.seasonNumber, 6)
    assert.equal(calendar.seasonDay, 172)
    assert.equal(calendar.label, 'S6 Post-Season · Day 172')
    assert.ok((calendar.serverDay ?? 0) > 0)
  })

  it('shows pre-season instead of a negative season day when the season has not started', () => {
    const server = getHedgeServer(2308)
    assert.ok(server)
    const before = server.seasons[1] - 3 * 60 * 60 * 1000
    const calendar = resolveServerCalendar(2308, before)
    assert.equal(calendar.phase, 'pre-season')
    assert.equal(calendar.seasonDay, null)
    assert.equal(calendar.label, 'Pre-Season')
    assert.equal(calendar.serverDay != null && calendar.serverDay > 0, true)
  })

  it('uses the saved start date for a server that is not on the table', () => {
    const fields = liveServerFields(
      { server_number: 4, server_day: 10, server_start_date: '2026-12-15' },
      NOW,
    )
    assert.equal(fields.known, false)
    assert.equal(fields.label, null)
    assert.equal(fields.serverDay, dayCountFromCalendarDate('2026-12-15', NOW))
    assert.equal(fields.serverDay, 3)
  })

  it('falls back to the saved integer day when an unknown server has no start date', () => {
    const fields = liveServerFields({ server_number: 7, server_day: 40 }, NOW)
    assert.equal(fields.serverDay, 40)
  })

  it('round-trips a manual server day through the same reset', () => {
    const start = startDateFromServerDay(10, NOW)
    assert.equal(dayCountFromCalendarDate(start, NOW), 10)
  })
})
