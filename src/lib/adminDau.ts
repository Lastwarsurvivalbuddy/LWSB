// Seven-day DAU for Mission Control.
// daily_usage.usage_date is a monthly quota bucket (YYYY-MM-01), so it cannot
// be a daily active-user series. Callers pass real per-day activity instead:
// last_active_at, chat session dates, action dates, and similar timestamps.

export interface DauPoint {
  date: string
  count: number
}

export interface ActivityEvent {
  userId: string
  /** YYYY-MM-DD, or an ISO timestamp whose UTC date is used. */
  date: string
}

export function utcDateKey(date: Date): string {
  return date.toISOString().slice(0, 10)
}

/** Seven UTC dates ending today, oldest first. */
export function lastSevenUtcDates(now: Date = new Date()): string[] {
  const dates: string[] = []
  for (let offset = 6; offset >= 0; offset--) {
    const day = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()))
    day.setUTCDate(day.getUTCDate() - offset)
    dates.push(utcDateKey(day))
  }
  return dates
}

export function activityDateKey(value: string): string | null {
  const match = /^(\d{4}-\d{2}-\d{2})/.exec(value)
  return match ? match[1] : null
}

/**
 * Unique users per day for the last 7 UTC dates.
 * The same user on the same day from two sources counts once.
 * Days with no activity stay in the series with count 0 so the chart
 * always has seven labeled bars.
 */
export function buildDauSeries(events: ActivityEvent[], now: Date = new Date()): DauPoint[] {
  const days = lastSevenUtcDates(now)
  const counts = new Map<string, Set<string>>()
  for (const day of days) counts.set(day, new Set())

  for (const event of events) {
    if (!event.userId) continue
    const date = activityDateKey(event.date)
    const bucket = date ? counts.get(date) : undefined
    if (bucket) bucket.add(event.userId)
  }

  return days.map(date => ({ date, count: counts.get(date)?.size ?? 0 }))
}
