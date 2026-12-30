// Server day and season day.
// Reset matches the game and the community-reported server table: 02:00 UTC
// (8:00 PM CT). Shift both the reference time and "now" back by 2 hours,
// then count calendar dates in that shifted clock:
//   day = (today in UTC-2) - (start date in UTC-2) + 1
// A server that opened between 00:00 and 02:00 UTC belongs to the previous
// game date.

import {
  SERVER_TABLE,
  type ServerTableRecord,
} from '../data/serverTable.ts'

const RESET_OFFSET_MS = 2 * 60 * 60 * 1000
const DAY_MS = 24 * 60 * 60 * 1000

/** Seasons the profile picker is allowed to offer. Later seasons stay out until confirmed. */
export const PICKER_SEASONS = [0, 1, 2, 3, 4, 5, 6, 7] as const

export type SeasonPhase = 'pre-season' | 'season' | 'post-season' | 'unknown'

export interface ServerCalendar {
  known: boolean
  serverDay: number | null
  seasonNumber: number | null
  seasonDay: number | null
  phase: SeasonPhase
  /** Short label: "S7 · Day 25", "S6 Post-Season · Day 116", or "Pre-Season". */
  label: string | null
  week: number | null
  openMs: number | null
}

export interface ServerDaySource {
  server_number?: number | string | null
  server_day?: number | null
  server_start_date?: string | null
  computed_server_day?: number | null
}

const SERVERS_BY_ID = new Map<number, ServerTableRecord>()
for (const row of SERVER_TABLE) {
  SERVERS_BY_ID.set(row.id, row)
}

/** UTC midnight of the game date for a unix timestamp (after the 02:00 UTC reset). */
export function gameDateUtcMs(timestampMs: number): number {
  const shifted = new Date(timestampMs - RESET_OFFSET_MS)
  return Date.UTC(shifted.getUTCFullYear(), shifted.getUTCMonth(), shifted.getUTCDate())
}

/** Inclusive game-day count from a unix timestamp to now. May be < 1 before the start date. */
export function dayCount(startMs: number, nowMs: number): number {
  return Math.round((gameDateUtcMs(nowMs) - gameDateUtcMs(startMs)) / DAY_MS) + 1
}

/**
 * Inclusive game-day count from a stored YYYY-MM-DD calendar date.
 * The date is already a game date, so it is not shifted a second time.
 */
export function dayCountFromCalendarDate(isoDate: string, nowMs: number): number {
  const match = /^(\d{4})-(\d{2})-(\d{2})/.exec(isoDate)
  if (!match) return NaN
  const year = Number(match[1])
  const month = Number(match[2])
  const day = Number(match[3])
  const start = Date.UTC(year, month - 1, day)
  return Math.round((gameDateUtcMs(nowMs) - start) / DAY_MS) + 1
}

/** Game date (YYYY-MM-DD) of a unix timestamp. */
export function calendarDateFromTimestamp(timestampMs: number): string {
  return new Date(gameDateUtcMs(timestampMs)).toISOString().slice(0, 10)
}

/** Back-calculate the game start date that yields `serverDay` today. */
export function startDateFromServerDay(serverDay: number, nowMs = Date.now()): string {
  const today = gameDateUtcMs(nowMs)
  const start = today - (serverDay - 1) * DAY_MS
  return new Date(start).toISOString().slice(0, 10)
}

export function formatSeasonLabel(season: number, day: number | null, post: boolean): string {
  if (season <= 0) {
    return day != null && day >= 1 ? `Pre-Season · Day ${day}` : 'Pre-Season'
  }
  const head = post ? `S${season} Post-Season` : `S${season}`
  return day != null && day >= 1 ? `${head} · Day ${day}` : head
}

export function pickerSeason(season: number | null | undefined): number | null {
  if (season == null || !Number.isInteger(season)) return null
  return (PICKER_SEASONS as readonly number[]).includes(season) ? season : null
}

export function getServerEntry(serverNumber: number | null | undefined): ServerTableRecord | null {
  if (serverNumber == null || !Number.isFinite(serverNumber)) return null
  const id = Math.trunc(serverNumber)
  if (id <= 0) return null
  return SERVERS_BY_ID.get(id) ?? null
}

export function isKnownServer(serverNumber: number | string | null | undefined): boolean {
  if (serverNumber == null || serverNumber === '') return false
  const parsed = typeof serverNumber === 'number' ? serverNumber : Number.parseInt(String(serverNumber), 10)
  return getServerEntry(parsed) != null
}

export function resolveServerCalendar(
  serverNumber: number | null | undefined,
  nowMs = Date.now(),
): ServerCalendar {
  const row = getServerEntry(serverNumber)
  if (!row) {
    return {
      known: false,
      serverDay: null,
      seasonNumber: null,
      seasonDay: null,
      phase: 'unknown',
      label: null,
      week: null,
      openMs: null,
    }
  }

  const serverDayRaw = dayCount(row.open, nowMs)
  const serverDay = serverDayRaw >= 1 ? serverDayRaw : null
  const base = {
    known: true as const,
    serverDay,
    week: row.week,
    openMs: row.open,
  }

  if (row.season <= 0) {
    const preStart = row.seasons[0]
    const preDay = preStart != null ? dayCount(preStart, nowMs) : null
    const seasonDay = preDay != null && preDay >= 1 ? preDay : null
    return {
      ...base,
      seasonNumber: 0,
      seasonDay,
      phase: 'pre-season',
      label: formatSeasonLabel(0, seasonDay, false),
    }
  }

  const start = row.seasons[row.season]
  if (start == null) {
    return {
      ...base,
      seasonNumber: row.season,
      seasonDay: null,
      phase: row.post ? 'post-season' : 'season',
      label: formatSeasonLabel(row.season, null, row.post),
    }
  }

  const seasonDayRaw = dayCount(start, nowMs)
  if (seasonDayRaw < 1) {
    return {
      ...base,
      seasonNumber: row.season,
      seasonDay: null,
      phase: 'pre-season',
      label: 'Pre-Season',
    }
  }

  return {
    ...base,
    seasonNumber: row.season,
    seasonDay: seasonDayRaw,
    phase: row.post ? 'post-season' : 'season',
    label: formatSeasonLabel(row.season, seasonDayRaw, row.post),
  }
}

/** Saved day for a server that is not on the table. Prefers the stored start date so the day still counts up. */
export function fallbackServerDay(source: ServerDaySource | null | undefined, nowMs = Date.now()): number | null {
  const start = source?.server_start_date
  if (typeof start === 'string' && start.length >= 10) {
    const day = dayCountFromCalendarDate(start, nowMs)
    if (Number.isFinite(day) && day >= 1) return day
  }
  if (typeof source?.server_day === 'number' && Number.isFinite(source.server_day) && source.server_day >= 1) {
    return source.server_day
  }
  if (
    typeof source?.computed_server_day === 'number' &&
    Number.isFinite(source.computed_server_day) &&
    source.computed_server_day >= 1
  ) {
    return source.computed_server_day
  }
  return null
}

export function liveServerFields(source: ServerDaySource | null | undefined, nowMs = Date.now()): ServerCalendar {
  const raw = source?.server_number
  const parsed = raw == null || raw === '' ? null : Number(raw)
  const calendar = resolveServerCalendar(parsed != null && Number.isFinite(parsed) ? parsed : null, nowMs)
  if (calendar.known) return calendar
  return { ...calendar, serverDay: fallbackServerDay(source, nowMs) }
}

export function withLiveServerDay<T extends ServerDaySource>(profile: T, nowMs = Date.now()): T {
  const live = liveServerFields(profile, nowMs)
  if (live.serverDay == null) return profile
  return { ...profile, server_day: live.serverDay }
}
