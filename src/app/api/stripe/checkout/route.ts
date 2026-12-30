import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'
import Stripe from 'stripe'

const supabaseAdmin = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
)

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: '2026-02-25.clover',
})

const PRICE_MAP: Record<string, string> = {
  pro: process.env.STRIPE_PRICE_PRO!,
  elite: process.env.STRIPE_PRICE_ELITE!,
  founding: process.env.STRIPE_PRICE_FOUNDING!,
}

const MODE_MAP: Record<string, 'subscription' | 'payment'> = {
  pro: 'subscription',
  elite: 'subscription',
  founding: 'payment',
}

export async function POST(req: NextRequest) {
  try {
    const auth = req.headers.get('authorization')
    if (!auth?.startsWith('Bearer ')) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const token = auth.replace('Bearer ', '')
    const { data: { user }, error: authError } = await supabaseAdmin.auth.getUser(token)
    if (authError || !user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { tier, ref_code: bodyRefCode } = await req.json()
    // Fall back to the lwsb_ref cookie, which the browser sends with this request.
    let cookieRefCode: string | null = null
    try {
      const raw = req.cookies.get('lwsb_ref')?.value
      cookieRefCode = raw ? decodeURIComponent(raw) : null
    } catch {
      cookieRefCode = null
    }
    const ref_code: unknown = bodyRefCode || cookieRefCode
    if (!tier || !PRICE_MAP[tier]) {
      return NextResponse.json({ error: 'Invalid tier' }, { status: 400 })
    }

    const appUrl = process.env.NEXT_PUBLIC_APP_URL || 'https://lwsb.vercel.app'

    // Build metadata
    const metadata: Record<string, string> = {
      user_id: user.id,
      tier,
    }
    if (typeof ref_code === 'string' && /^[a-zA-Z0-9-_]{3,32}$/.test(ref_code)) {
      metadata.ref_code = ref_code
    }

    const mode = MODE_MAP[tier]

    // Look up existing Stripe customer if any — prevents duplicate customer records
    // when a Pro/Elite user buys Founding (or any cross-tier upgrade).
    const { data: existingSub } = await supabaseAdmin
      .from('subscriptions')
      .select('stripe_customer_id')
      .eq('user_id', user.id)
      .single()

    const existingCustomerId = existingSub?.stripe_customer_id ?? null

    const sessionParams: Stripe.Checkout.SessionCreateParams = {
      mode,
      line_items: [{ price: PRICE_MAP[tier], quantity: 1 }],
      success_url: `${appUrl}/upgrade/success?tier=${tier}&session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${appUrl}/upgrade`,
      metadata,
      allow_promotion_codes: true,
      ...(mode === 'subscription' ? { subscription_data: { metadata } } : {}),
    }

    // Attach existing customer if present, otherwise pass email so Stripe creates one
    if (existingCustomerId) {
      sessionParams.customer = existingCustomerId
    } else {
      sessionParams.customer_email = user.email
    }

    const session = await stripe.checkout.sessions.create(sessionParams)

    return NextResponse.json({ url: session.url })
  } catch (err: any) {
    console.error('Stripe checkout error:', err)
    return NextResponse.json({ error: err.message || 'Checkout failed' }, { status: 500 })
  }
}