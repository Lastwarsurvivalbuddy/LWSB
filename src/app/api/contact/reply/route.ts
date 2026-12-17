import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'
import { appendReply, type ReplyChannel } from '@/lib/contactReplyLog'
import { ADMIN_EMAIL } from '@/lib/env'

const supabaseAdmin = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
)

const SUPPORT_EMAIL = 'support@lastwarsurvivalbuddy.com'
const FROM_EMAIL = 'LWSB Contact <noreply@lastwarsurvivalbuddy.com>'

async function verifyAdmin(req: NextRequest): Promise<boolean> {
  const auth = req.headers.get('Authorization')
  if (!auth?.startsWith('Bearer ')) return false
  const token = auth.slice(7)
  const { data: { user }, error } = await supabaseAdmin.auth.getUser(token)
  if (error || !user) return false
  return user.email === ADMIN_EMAIL
}

const CATEGORY_LABELS: Record<string, string> = {
  bug: 'Bug Report',
  feedback: 'Feedback',
  billing: 'Billing Issue',
  other: 'Other',
}

export async function POST(req: NextRequest) {
  if (!(await verifyAdmin(req))) {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
  }

  const body = await req.json()
  const { id, message, channel, status } = body as {
    id?: string
    message?: string
    channel?: ReplyChannel
    status?: string | null
  }

  if (!id || !message?.trim()) {
    return NextResponse.json({ error: 'id and message are required' }, { status: 400 })
  }
  if (channel !== 'in-app' && channel !== 'email' && channel !== 'both') {
    return NextResponse.json({ error: 'channel must be in-app, email, or both' }, { status: 400 })
  }
  if (status && status !== 'in_progress' && status !== 'resolved') {
    return NextResponse.json({ error: 'status must be in_progress or resolved' }, { status: 400 })
  }

  const { data: submission, error: loadError } = await supabaseAdmin
    .from('contact_submissions')
    .select('id, user_id, email, category, admin_notes, status')
    .eq('id', id)
    .maybeSingle()

  if (loadError) return NextResponse.json({ error: loadError.message }, { status: 500 })
  if (!submission) return NextResponse.json({ error: 'Submission not found' }, { status: 404 })

  const text = message.trim()
  const wantsInApp = channel === 'in-app' || channel === 'both'
  const wantsEmail = channel === 'email' || channel === 'both'

  if (wantsInApp && !submission.user_id) {
    return NextResponse.json(
      { error: 'This submission has no linked account, so an in-app reply cannot be delivered.' },
      { status: 400 },
    )
  }
  if (wantsEmail && !submission.email) {
    return NextResponse.json(
      { error: 'This submission has no email address, so an email reply cannot be sent.' },
      { status: 400 },
    )
  }

  let emailSent = false
  if (wantsEmail) {
    const resendKey = process.env.RESEND_API_KEY
    if (!resendKey) {
      return NextResponse.json(
        { error: 'Email is not configured. RESEND_API_KEY is missing on the server, so the reply was not sent.' },
        { status: 503 },
      )
    }

    const category = CATEGORY_LABELS[submission.category] ?? 'Message'
    const resendResponse = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${resendKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: FROM_EMAIL,
        to: [submission.email],
        reply_to: SUPPORT_EMAIL,
        subject: `Re: [LWSB] ${category}`,
        text: `${text}\n\n—\nLast War: Survival Buddy\nReplies to this email go to ${SUPPORT_EMAIL}.`,
      }),
    })

    const resendBody = await resendResponse.json().catch(() => null) as { message?: string; error?: string } | null
    if (!resendResponse.ok) {
      const detail = resendBody?.message || resendBody?.error || `Resend returned ${resendResponse.status}`
      return NextResponse.json(
        { error: `Email was not sent. ${detail}` },
        { status: 502 },
      )
    }
    emailSent = true
  }

  let inAppSent = false
  if (wantsInApp) {
    const { error: notifyError } = await supabaseAdmin
      .from('notifications')
      .insert({ user_id: submission.user_id, message: text, read: false })

    if (notifyError) {
      if (emailSent) {
        const partialNotes = appendReply(submission.admin_notes, {
          at: new Date().toISOString(),
          channel: 'email',
          message: text,
          status: status ?? null,
        })
        await supabaseAdmin
          .from('contact_submissions')
          .update({ admin_notes: partialNotes, updated_at: new Date().toISOString() })
          .eq('id', id)
      }
      return NextResponse.json(
        {
          error: emailSent
            ? `The email was sent, but the in-app notification failed: ${notifyError.message}`
            : notifyError.message,
        },
        { status: 500 },
      )
    }
    inAppSent = true
  }

  const loggedChannel: ReplyChannel = inAppSent && emailSent ? 'both' : emailSent ? 'email' : 'in-app'
  const nextNotes = appendReply(submission.admin_notes, {
    at: new Date().toISOString(),
    channel: loggedChannel,
    message: text,
    status: status ?? null,
  })

  const updates: Record<string, string> = {
    admin_notes: nextNotes,
    updated_at: new Date().toISOString(),
  }
  if (status) updates.status = status

  const { data: updated, error: updateError } = await supabaseAdmin
    .from('contact_submissions')
    .update(updates)
    .eq('id', id)
    .select('id, status, admin_notes, updated_at')
    .single()

  if (updateError) {
    return NextResponse.json(
      { error: `The reply was delivered, but saving it to the history failed: ${updateError.message}`, delivered: loggedChannel },
      { status: 500 },
    )
  }

  return NextResponse.json({ submission: updated, delivered: loggedChannel })
}
