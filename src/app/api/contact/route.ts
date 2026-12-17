import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'
import { fetchAllRows, listAllAuthUsers } from '@/lib/adminPaging'
import { replaceHumanNotes } from '@/lib/contactReplyLog'
import { liveServerFields } from '@/lib/serverCalendar'

const supabaseAdmin = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
)

const ADMIN_EMAIL = process.env.BOYD_EMAIL!

async function verifyAdmin(req: NextRequest): Promise<boolean> {
  const auth = req.headers.get('Authorization')
  if (!auth?.startsWith('Bearer ')) return false
  const token = auth.slice(7)
  const { data: { user }, error } = await supabaseAdmin.auth.getUser(token)
  if (error || !user) return false
  return user.email === ADMIN_EMAIL
}

// ── User-facing: submit a contact form entry ──────────────────────────────────
export async function POST(req: NextRequest) {
  const authHeader = req.headers.get('Authorization')
  if (!authHeader?.startsWith('Bearer ')) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const token = authHeader.slice(7)
  const { data: { user }, error: authError } = await supabaseAdmin.auth.getUser(token)
  if (authError || !user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const body = await req.json()
  const { category, message, email, screenshot_base64, screenshot_name } = body

  if (!category || !message?.trim()) {
    return NextResponse.json({ error: 'category and message are required' }, { status: 400 })
  }

  const validCategories = ['bug', 'feedback', 'billing', 'other']
  if (!validCategories.includes(category)) {
    return NextResponse.json({ error: 'invalid category' }, { status: 400 })
  }

  const { data: submission, error: dbError } = await supabaseAdmin
    .from('contact_submissions')
    .insert({
      user_id: user.id,
      email: email || user.email,
      category,
      message: message.trim(),
      screenshot_base64: screenshot_base64 || null,
      screenshot_name: screenshot_name || null,
      status: 'open',
    })
    .select('id')
    .single()

  if (dbError) {
    console.error('[contact] db insert failed:', dbError.message)
    return NextResponse.json({ error: 'Failed to submit. Try again.' }, { status: 500 })
  }

  // Email via Resend — optional, non-fatal
  const resendKey = process.env.RESEND_API_KEY
  if (resendKey) {
    try {
      const categoryLabels: Record<string, string> = {
        bug: 'Bug Report',
        feedback: 'Feedback',
        billing: 'Billing Issue',
        other: 'Other',
      }

      const emailBody = `
New contact submission from Last War: Survival Buddy

Submission ID: ${submission.id}
Category: ${categoryLabels[category] ?? category}
From: ${email || user.email}
User ID: ${user.id}

Message:
${message.trim()}

${screenshot_base64 ? `Screenshot attached: ${screenshot_name || 'screenshot.jpg'}` : 'No screenshot attached.'}
      `.trim()

      await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: 'LWSB Contact <noreply@lastwarsurvivalbuddy.com>',
          to: [ADMIN_EMAIL],
          subject: `[LWSB] ${categoryLabels[category] ?? category} — ${email || user.email}`,
          text: emailBody,
        }),
      })
    } catch (emailErr) {
      console.error('[contact] resend email failed:', emailErr)
    }
  }

  return NextResponse.json({ success: true, id: submission.id })
}

// ── Admin: list all contact submissions ──────────────────────────────────────
export async function GET(req: NextRequest) {
  if (!(await verifyAdmin(req))) {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
  }

  const { searchParams } = new URL(req.url)
  const status = searchParams.get('status')

  let query = supabaseAdmin
    .from('contact_submissions')
    .select('id, user_id, email, category, message, screenshot_base64, screenshot_name, status, admin_notes, created_at, updated_at')
    .order('created_at', { ascending: false })

  if (status && status !== 'all') {
    query = query.eq('status', status)
  }

  const { data, error } = await query
  if (error) return NextResponse.json({ error: error.message }, { status: 500 })

  const submissions = data ?? []

  try {
    const [authUsers, profiles, subs] = await Promise.all([
      listAllAuthUsers(supabaseAdmin),
      fetchAllRows<{
        id: string
        commander_name: string | null
        server_number: number | null
        season: number | null
        alliance_name: string | null
        alliance_tag: string | null
        rank: string | null
        last_active_at: string | null
        server_day: number | null
        server_start_date: string | null
      }>(range =>
        supabaseAdmin
          .from('profiles')
          .select('id, commander_name, server_number, season, alliance_name, alliance_tag, rank, last_active_at, server_day, server_start_date')
          .order('id', { ascending: true })
          .range(range, range + 999),
      ),
      fetchAllRows<{
        user_id: string
        tier: string | null
        banned: boolean | null
        flagged_for_review: boolean | null
        comped_at: string | null
        revoked_at: string | null
      }>(range =>
        supabaseAdmin
          .from('subscriptions')
          .select('user_id, tier, banned, flagged_for_review, comped_at, revoked_at')
          .order('user_id', { ascending: true })
          .range(range, range + 999),
      ),
    ])

    const authById = new Map(authUsers.map(user => [user.id, user]))
    const userIdByEmail = new Map<string, string>()
    for (const user of authUsers) {
      if (user.email) userIdByEmail.set(user.email.toLowerCase(), user.id)
    }
    const profileById = new Map(profiles.map(profile => [profile.id, profile]))
    const subById = new Map(subs.map(sub => [sub.user_id, sub]))

    const enriched = submissions.map(submission => {
      let userId = submission.user_id as string | null
      let profile = userId ? profileById.get(userId) : undefined
      if (!profile && submission.email) {
        const fallbackId = userIdByEmail.get(String(submission.email).toLowerCase())
        if (fallbackId) {
          userId = fallbackId
          profile = profileById.get(fallbackId)
        }
      }

      const emailKey = submission.email ? String(submission.email).toLowerCase() : null
      const contactCount = submissions.filter(row => {
        if (userId && row.user_id === userId) return true
        if (profile && row.user_id === profile.id) return true
        return emailKey != null && row.email && String(row.email).toLowerCase() === emailKey
      }).length

      if (!profile) {
        return {
          ...submission,
          sender: {
            linked: false,
            userId: null,
            commanderName: null,
            server: null,
            serverDay: null,
            calendarLabel: null,
            profileSeason: null,
            allianceName: null,
            allianceTag: null,
            rank: null,
            tier: null,
            comped: false,
            flagged: false,
            banned: false,
            joined: null,
            lastActive: null,
            contactCount,
          },
        }
      }

      const auth = authById.get(profile.id)
      const sub = subById.get(profile.id)
      const calendar = liveServerFields(profile)
      return {
        ...submission,
        sender: {
          linked: true,
          userId: profile.id,
          commanderName: profile.commander_name,
          server: profile.server_number,
          serverDay: calendar.serverDay,
          calendarLabel: calendar.label,
          profileSeason: profile.season,
          allianceName: profile.alliance_name,
          allianceTag: profile.alliance_tag,
          rank: profile.rank,
          tier: sub?.tier ?? 'free',
          comped: !!sub?.comped_at && !sub?.revoked_at,
          flagged: sub?.flagged_for_review ?? false,
          banned: sub?.banned ?? false,
          joined: auth?.created_at ?? null,
          lastActive: profile.last_active_at,
          contactCount,
        },
      }
    })

    return NextResponse.json({ submissions: enriched })
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Failed to load sender profiles'
    return NextResponse.json({ error: message }, { status: 500 })
  }
}

// ── Admin: update status and/or admin_notes on a submission ──────────────────
export async function PATCH(req: NextRequest) {
  if (!(await verifyAdmin(req))) {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
  }

  const body = await req.json()
  const { id, status, admin_notes } = body

  if (!id) return NextResponse.json({ error: 'Missing id' }, { status: 400 })

  const validStatuses = ['open', 'in_progress', 'resolved', 'closed']
  if (status && !validStatuses.includes(status)) {
    return NextResponse.json({ error: 'Invalid status' }, { status: 400 })
  }

  const updates: Record<string, string> = { updated_at: new Date().toISOString() }
  if (status) updates.status = status
  if (typeof admin_notes === 'string') {
    const { data: existing } = await supabaseAdmin
      .from('contact_submissions')
      .select('admin_notes')
      .eq('id', id)
      .maybeSingle()
    updates.admin_notes = replaceHumanNotes(existing?.admin_notes ?? '', admin_notes)
  }

  const { data, error } = await supabaseAdmin
    .from('contact_submissions')
    .update(updates)
    .eq('id', id)
    .select('id, status, admin_notes, updated_at')
    .single()

  if (error) return NextResponse.json({ error: error.message }, { status: 500 })

  return NextResponse.json({ submission: data })
}