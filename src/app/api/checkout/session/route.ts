import { NextResponse } from 'next/server'
import Stripe from 'stripe'
import { createServiceRoleClient, getUser } from '@/lib/supabase/server'
import { userOwnsSubscriptionPlan } from '@/lib/profiles/purchases'

// Initialize Stripe. Ensure STRIPE_SECRET_KEY is set in environment variables.
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY as string, {
  apiVersion: '2026-05-27.dahlia',
})

export async function POST(req: Request) {
  try {
    const user = await getUser()
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { email, id: user_id } = user

    let reqBody;
    try {
      reqBody = await req.json();
    } catch {
      reqBody = {};
    }

    // mode: 'subscription' for plans, 'payment' for one-time BP purchases
    const mode: 'subscription' | 'payment' = reqBody.mode || 'subscription'
    const planName: string = reqBody.planName || 'WorkSphere Plan'

    // For purchases without a pre-configured Stripe Price, create one on-the-fly
    let priceId = reqBody.priceId || process.env.STRIPE_PREMIUM_PRICE_ID
    const amountInCents: number | undefined = reqBody.amountInCents

    // Dynamically create a Stripe Price if none was provided
    if (!priceId && amountInCents) {
      if (mode === 'payment') {
        // One-time BP top-up
        const price = await stripe.prices.create({
          unit_amount: amountInCents,
          currency: 'usd',
          product_data: { name: planName },
        })
        priceId = price.id
      } else {
        // Subscription — determine the billing interval from the plan name
        const nameLower = planName.toLowerCase()
        let interval: 'month' | 'year' = 'month'
        let intervalCount = 1

        if (nameLower.includes('1 year') || nameLower.includes('yearly') || nameLower.includes('annual')) {
          interval = 'year'
          intervalCount = 1
        } else if (nameLower.includes('6 month')) {
          interval = 'month'
          intervalCount = 6
        } else if (nameLower.includes('3 month')) {
          interval = 'month'
          intervalCount = 3
        }

        const price = await stripe.prices.create({
          unit_amount: amountInCents,
          currency: 'usd',
          recurring: { interval, interval_count: intervalCount },
          product_data: { name: planName },
        })
        priceId = price.id
      }
    }

    if (!priceId) {
      return NextResponse.json(
        { error: 'Price ID is required (pass priceId, amountInCents, or set STRIPE_PREMIUM_PRICE_ID)' },
        { status: 400 }
      )
    }

    if (mode === 'subscription') {
      const supabase = createServiceRoleClient()
      const { data: profile } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', user_id)
        .single()

      if (profile && userOwnsSubscriptionPlan(profile as Record<string, unknown>, planName)) {
        return NextResponse.json(
          { error: 'You have already activated this plan.' },
          { status: 400 }
        )
      }
    }

    // Build the session config based on mode
    const sessionConfig: Stripe.Checkout.SessionCreateParams = {
      payment_method_types: ['card'],
      mode,
      customer_email: email || undefined,
      line_items: [
        {
          price: priceId,
          quantity: 1,
        },
      ],
      metadata: {
        user_id,
        email: email || '',
        plan_name: planName,
        purchase_type: mode === 'payment' ? 'bp_topup' : 'subscription',
      },
      client_reference_id: user_id,
      success_url: `${process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'}/dashboard/subscription?session_id={CHECKOUT_SESSION_ID}&success=true`,
      cancel_url: `${process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'}/dashboard/subscription?canceled=true`,
    }

    // Only add subscription_data for subscription mode
    if (mode === 'subscription') {
      sessionConfig.subscription_data = {
        metadata: {
          user_id,
          email: email || '',
          plan_name: planName,
        }
      }
    }

    const session = await stripe.checkout.sessions.create(sessionConfig)

    return NextResponse.json({ url: session.url })
  } catch (error: any) {
    console.error('Stripe checkout error:', error)
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}
