import { NextResponse } from 'next/server'
import Stripe from 'stripe'
import { createServiceRoleClient } from '@/lib/supabase/server'
import { setIsSubscribed } from '@/lib/profiles/subscription'
import { fulfillCheckoutSession } from '@/lib/stripe/fulfillment'

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY as string, {
  apiVersion: '2026-05-27.dahlia',
})

const endpointSecret = process.env.STRIPE_WEBHOOK_SECRET

export async function POST(req: Request) {
  try {
    const body = await req.text()
    const signature = req.headers.get('stripe-signature')

    if (!signature || !endpointSecret) {
      return NextResponse.json(
        { error: 'Missing stripe signature or endpoint secret' },
        { status: 400 }
      )
    }

    let event: Stripe.Event

    try {
      event = stripe.webhooks.constructEvent(body, signature, endpointSecret)
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Invalid signature'
      console.error(`Webhook signature verification failed: ${message}`)
      return NextResponse.json({ error: 'Webhook Error' }, { status: 400 })
    }

    const supabase = createServiceRoleClient()

    if (event.type === 'checkout.session.completed') {
      const session = event.data.object as Stripe.Checkout.Session
      const result = await fulfillCheckoutSession(supabase, session)
      if (!result.ok) {
        console.error('Checkout fulfillment failed:', result.error)
      }
    } else if (
      event.type === 'customer.subscription.updated' ||
      event.type === 'customer.subscription.deleted'
    ) {
      const subscription = event.data.object as Stripe.Subscription
      const status = subscription.status
      const userId = subscription.metadata?.user_id

      if (userId) {
        const isSubscribed = status === 'active' || status === 'trialing'
        const { error } = await setIsSubscribed(supabase, userId, isSubscribed)

        if (error) {
          console.error('Error updating user subscription status on update/delete:', error)
        }
      }
    }

    return NextResponse.json({ received: true })
  } catch (err: unknown) {
    console.error('Webhook processing failed:', err)
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 })
  }
}
