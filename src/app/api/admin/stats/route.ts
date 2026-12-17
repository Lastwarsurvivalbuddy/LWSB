import '@/lib/env'
import { createClient, type SupabaseClient } from '@supabase/supabase-js'
import { NextRequest, NextResponse } from 'next/server'
import { queryAdminUsers, type AdminUserRow } from '@/lib/adminUsers'
import { activityDateKey, buildDauSeries, lastSevenUtcDates, type ActivityEvent } from '@/lib/adminDau'
import { fetchAllRows, listAllAuthUsers } from '@/lib/adminPaging'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY!
const ADMIN_EMAIL = process.env.BOYD_EMAIL!

export async function GET(req: NextRequest) {
  const authHeader = req.headers.get('authorization') || ''
  const token = authHeader.replace('Bearer ', '')

  const anonClient = createClient(supabaseUrl, supabaseAnonKey)

  let userEmail: string | null = null

  if (token) {
    const { data: { user } } = await anonClient.auth.getUser(token)
    userEmail = user?.email ?? null
  }

  if (!userEmail) {
    const cookieHeader = req.headers.get('cookie') || ''
    const match = cookieHeader.match(/sb-[^=]+-auth-token=([^;]+)/)
    if (match) {
      try {
        const parsed = JSON.parse(decodeURIComponent(match[1]))
        const accessToken = Array.isArray(parsed) ? parsed[0] : parsed?.access_token
        if (accessToken) {
          const { data: { user } } = await anonClient.auth.getUser(accessToken)
          userEmail = user?.email ?? null
        }
      } catch {
        // ignore parse errors
      }
    }
  }

  if (!userEmail || userEmail !== ADMIN_EMAIL) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 403 })
  }

  const supabase = createClient(supabaseUrl, supabaseServiceKey)

  const { searchParams } = new URL(req.url)
  const mode = searchParams.get('mode') ?? 'overview'

  // ── USERS MODE ────────────────────────────────────────────────────────────
  if (mode === 'users') {
    const tierFilter = searchParams.get('tier') ?? 'all'
    const flaggedOnly = searchParams.get('flagged') === 'true'
    const page = Math.max(0, parseInt(searchParams.get('page') ?? '0', 10) || 0)
    const q = searchParams.get('q') ?? ''
    const sort = searchParams.get('sort') ?? 'joined'
    const dir = searchParams.get('dir') ?? 'desc'

    try {
      const profiles = await fetchAllRows<{
        id: string
        commander_name: string | null
        server_number: number | null
        hq_level: number | null
      }>(range =>
        supabase
          .from('commander_profile')
          .select('id, commander_name, server_number, hq_level')
          .order('id', { ascending: true })
          .range(range, range + 999),
      )

      const authUsers = await listAllAuthUsers(supabase)
      const authMap: Record<string, { email: string; created_at: string }> = {}
      for (const u of authUsers) {
        authMap[u.id] = { email: u.email ?? '—', created_at: u.created_at }
      }

      const subs = await fetchAllRows<{
        user_id: string
        tier: string | null
        banned: boolean | null
        flagged_for_review: boolean | null
        comped_at: string | null
        revoked_at: string | null
      }>(range =>
        supabase
          .from('subscriptions')
          .select('user_id, tier, banned, flagged_for_review, comped_at, revoked_at')
          .order('user_id', { ascending: true })
          .range(range, range + 999),
      )
      const subMap: Record<string, { tier: string; banned: boolean; flagged: boolean; comped: boolean }> = {}
      for (const s of subs) {
        subMap[s.user_id] = {
          tier: s.tier ?? 'free',
          banned: s.banned ?? false,
          flagged: s.flagged_for_review ?? false,
          comped: !!s.comped_at && !s.revoked_at,
        }
      }

      const profilesBase = await fetchAllRows<{
        id: string
        welcomed: boolean | null
        last_active_at: string | null
        rank: string | null
      }>(range =>
        supabase
          .from('profiles')
          .select('id, welcomed, last_active_at, rank')
          .order('id', { ascending: true })
          .range(range, range + 999),
      )
      const welcomedMap: Record<string, boolean> = {}
      const lastActiveMap: Record<string, string> = {}
      const rankMap: Record<string, string> = {}
      for (const p of profilesBase) {
        welcomedMap[p.id] = p.welcomed ?? false
        if (p.last_active_at) lastActiveMap[p.id] = p.last_active_at
        if (p.rank) rankMap[p.id] = p.rank
      }

      const usageTotals = await fetchAllRows<{ user_id: string; question_count: number | null }>(range =>
        supabase
          .from('daily_usage')
          .select('user_id, question_count, usage_date')
          .order('user_id', { ascending: true })
          .order('usage_date', { ascending: true })
          .range(range, range + 999),
      )
      const questionTotals: Record<string, number> = {}
      for (const u of usageTotals) {
        questionTotals[u.user_id] = (questionTotals[u.user_id] ?? 0) + (u.question_count ?? 0)
      }

      const conversions = await fetchAllRows<{ referred_user_id: string; affiliate_id: string }>(range =>
        supabase
          .from('affiliate_conversions')
          .select('id, referred_user_id, affiliate_id')
          .order('id', { ascending: true })
          .range(range, range + 999),
      )
      const referralMap: Record<string, string> = {}
      for (const c of conversions) {
        referralMap[c.referred_user_id] = c.affiliate_id
      }

      const affiliateIds = [...new Set(Object.values(referralMap))]
      const affiliateCodeMap: Record<string, string> = {}
      if (affiliateIds.length > 0) {
        const affs = await fetchAllRows<{ id: string; referral_code: string; name: string }>(range =>
          supabase
            .from('affiliates')
            .select('id, referral_code, name')
            .order('id', { ascending: true })
            .range(range, range + 999),
        )
        for (const a of affs) {
          if (affiliateIds.includes(a.id)) affiliateCodeMap[a.id] = `${a.referral_code} (${a.name})`
        }
      }

      const paymentRows = await fetchAllRows<{ user_id: string; amount_usd: number | string | null }>(range =>
        supabase
          .from('payments')
          .select('user_id, amount_usd, stripe_payment_id')
          .order('stripe_payment_id', { ascending: true })
          .range(range, range + 999),
      )
      const revenueMap: Record<string, number> = {}
      for (const p of paymentRows) {
        revenueMap[p.user_id] = (revenueMap[p.user_id] ?? 0) + Number(p.amount_usd)
      }

      const assembled: AdminUserRow[] = profiles.map(p => {
        const sub = subMap[p.id] ?? { tier: 'free', banned: false, flagged: false, comped: false }
        const affiliateId = referralMap[p.id]
        const auth = authMap[p.id] ?? { email: '—', created_at: null as string | null }
        const server = typeof p.server_number === 'number' && Number.isFinite(p.server_number) ? p.server_number : null
        const hq = typeof p.hq_level === 'number' && Number.isFinite(p.hq_level) ? p.hq_level : null
        return {
          id: p.id,
          email: auth.email,
          ign: p.commander_name ?? '—',
          server,
          hq,
          tier: sub.tier,
          rank: rankMap[p.id] ?? null,
          banned: sub.banned,
          flagged: sub.flagged,
          comped: sub.comped,
          joined: auth.created_at,
          lastActive: lastActiveMap[p.id] ?? null,
          totalQuestions: questionTotals[p.id] ?? 0,
          lifetimeRevenue: Math.round((revenueMap[p.id] ?? 0) * 100) / 100,
          referredBy: affiliateId ? (affiliateCodeMap[affiliateId] ?? affiliateId) : null,
          welcomed: welcomedMap[p.id] ?? false,
        }
      })

      const result = queryAdminUsers(assembled, {
        tier: tierFilter,
        flagged: flaggedOnly,
        q,
        sort,
        dir,
        page,
        pageSize: 50,
      })

      return NextResponse.json(result)
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to load users'
      return NextResponse.json({ error: message }, { status: 500 })
    }
  }

  // ── OVERVIEW MODE ─────────────────────────────────────────────────────────

  const { count: totalUsers } = await supabase
    .from('commander_profile')
    .select('*', { count: 'exact', head: true })

  const thirtyDaysAgo = new Date()
  thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30)

  const { data: authDataOverview } = await supabase.auth.admin.listUsers({ perPage: 1000 })
  const allAuthUsers = authDataOverview?.users ?? []

  const { data: subRows } = await supabase
    .from('subscriptions')
    .select('tier')

  const tierCounts: Record<string, number> = { free: 0, pro: 0, elite: 0, founding: 0, alliance: 0 }
  for (const row of (subRows || [])) {
    const t = (row.tier || 'free').toLowerCase()
    if (t in tierCounts) tierCounts[t]++
    else tierCounts['free']++
  }
  const subscribedCount = (subRows || []).length
  tierCounts['free'] = Math.max(0, (totalUsers || 0) - subscribedCount + tierCounts['free'])

  const MRR_MAP: Record<string, number> = { pro: 9.99, elite: 19.99, alliance: 19.99, founding: 0, free: 0 }
  const mrr = Object.entries(tierCounts).reduce((sum, [tier, count]) => {
    return sum + (MRR_MAP[tier] || 0) * count
  }, 0)
  const foundingLtm = tierCounts['founding'] * 99

  // daily_usage.usage_date is the monthly quota bucket (YYYY-MM-01), so a
  // "last 7 days" filter on it misses the current month and cannot split
  // users by day. DAU comes from tables that record a real day.
  const dauDays = lastSevenUtcDates()
  const dauStart = dauDays[0]
  const dauStartIso = `${dauStart}T00:00:00.000Z`
  const activity = await loadRecentActivity(supabase, dauStart, dauStartIso)
  const dauSeries = buildDauSeries(activity)
  const todayDau = dauSeries[dauSeries.length - 1]?.count ?? 0

  const thisMonthStart = new Date()
  thisMonthStart.setDate(1)
  thisMonthStart.setHours(0, 0, 0, 0)
  const thisMonthStartStr = thisMonthStart.toISOString().split('T')[0]

  const { data: usageRows } = await supabase
    .from('daily_usage')
    .select('question_count, screenshot_count, battle_report_count')
    .gte('usage_date', thisMonthStartStr)

  let totalQuestions = 0, totalScreenshots = 0, totalBattleReports = 0
  for (const row of (usageRows || [])) {
    totalQuestions += row.question_count || 0
    totalScreenshots += row.screenshot_count || 0
    totalBattleReports += row.battle_report_count || 0
  }

  const COST_PER_Q = 0.008
  const COST_PER_SS = 0.015
  const COST_PER_BR = 0.012
  const apiCost = (totalQuestions * COST_PER_Q) + (totalScreenshots * COST_PER_SS) + (totalBattleReports * COST_PER_BR)

  const signupsByDay: Record<string, number> = {}
  const thirtyDaysAgoStr = thirtyDaysAgo.toISOString()
  for (const u of allAuthUsers) {
    if (u.created_at >= thirtyDaysAgoStr) {
      const d = u.created_at.split('T')[0]
      signupsByDay[d] = (signupsByDay[d] || 0) + 1
    }
  }

  const signupSeries: { date: string; count: number }[] = []
  for (let i = 29; i >= 0; i--) {
    const d = new Date()
    d.setDate(d.getDate() - i)
    const key = d.toISOString().split('T')[0]
    signupSeries.push({ date: key, count: signupsByDay[key] || 0 })
  }

  const signupsThisWeek = signupSeries.slice(-7).reduce((s, r) => s + r.count, 0)

  const { data: submissions } = await supabase
    .from('community_submissions')
    .select('*')
    .eq('status', 'pending')
    .order('created_at', { ascending: false })
    .limit(50)

  const submitterIds = [...new Set((submissions ?? []).map(s => s.user_id).filter(Boolean))]
  const submitterIgnMap: Record<string, string> = {}
  if (submitterIds.length > 0) {
    const { data: submitterProfiles } = await supabase
      .from('commander_profile')
      .select('id, commander_name, server_number')
      .in('id', submitterIds)
    for (const p of (submitterProfiles ?? [])) {
      submitterIgnMap[p.id] = p.commander_name
        ? `${p.commander_name} (S${p.server_number})`
        : `S${p.server_number}`
    }
  }

  const enrichedSubmissions = (submissions ?? []).map(s => ({
    ...s,
    submitter_ign: submitterIgnMap[s.user_id] ?? '—',
  }))

  const { data: modQueue } = await supabase
    .from('admin_moderation')
    .select('*')
    .order('created_at', { ascending: false })
    .limit(50)

  return NextResponse.json({
    totalUsers: totalUsers || 0,
    signupsThisWeek,
    mrr: Math.round(mrr * 100) / 100,
    foundingLtm,
    todayDau,
    apiCostThisMonth: Math.round(apiCost * 100) / 100,
    tierCounts,
    signupSeries,
    dauSeries,
    apiUsage: {
      questions: totalQuestions,
      screenshots: totalScreenshots,
      battleReports: totalBattleReports,
    },
    submissions: enrichedSubmissions,
    modQueue: modQueue || [],
  })
}

async function loadRecentActivity(
  supabase: SupabaseClient,
  startDate: string,
  startIso: string,
): Promise<ActivityEvent[]> {
  const events: ActivityEvent[] = []

  const push = (userId: unknown, date: unknown) => {
    if (typeof userId !== 'string' || typeof date !== 'string') return
    if (!activityDateKey(date)) return
    events.push({ userId, date })
  }

  const sources: Array<() => Promise<void>> = [
    async () => {
      const rows = await fetchAllRows<{ id: string; last_active_at: string | null }>(range =>
        supabase
          .from('profiles')
          .select('id, last_active_at')
          .gte('last_active_at', startIso)
          .order('id', { ascending: true })
          .range(range, range + 999),
      )
      for (const row of rows) push(row.id, row.last_active_at)
    },
    async () => {
      const rows = await fetchAllRows<{ user_id: string; session_date: string | null }>(range =>
        supabase
          .from('chat_sessions')
          .select('user_id, session_date')
          .gte('session_date', startDate)
          .order('session_date', { ascending: true })
          .order('user_id', { ascending: true })
          .range(range, range + 999),
      )
      for (const row of rows) push(row.user_id, row.session_date)
    },
    async () => {
      const rows = await fetchAllRows<{ user_id: string; action_date: string | null }>(range =>
        supabase
          .from('action_completions')
          .select('user_id, action_date')
          .gte('action_date', startDate)
          .order('action_date', { ascending: true })
          .order('user_id', { ascending: true })
          .range(range, range + 999),
      )
      for (const row of rows) push(row.user_id, row.action_date)
    },
    async () => {
      const rows = await fetchAllRows<{ user_id: string; briefing_date: string | null }>(range =>
        supabase
          .from('daily_briefings')
          .select('user_id, briefing_date')
          .gte('briefing_date', startDate)
          .order('briefing_date', { ascending: true })
          .order('user_id', { ascending: true })
          .range(range, range + 999),
      )
      for (const row of rows) push(row.user_id, row.briefing_date)
    },
    async () => {
      const rows = await fetchAllRows<{ user_id: string; created_at: string | null }>(range =>
        supabase
          .from('battle_reports')
          .select('user_id, created_at')
          .gte('created_at', startIso)
          .order('created_at', { ascending: true })
          .range(range, range + 999),
      )
      for (const row of rows) push(row.user_id, row.created_at)
    },
    async () => {
      const rows = await fetchAllRows<{ user_id: string; created_at: string | null }>(range =>
        supabase
          .from('community_submissions')
          .select('user_id, created_at')
          .gte('created_at', startIso)
          .order('created_at', { ascending: true })
          .range(range, range + 999),
      )
      for (const row of rows) push(row.user_id, row.created_at)
    },
  ]

  for (const source of sources) {
    try {
      await source()
    } catch (err) {
      console.error('[admin stats] skipped a DAU source:', err instanceof Error ? err.message : err)
    }
  }

  return events
}