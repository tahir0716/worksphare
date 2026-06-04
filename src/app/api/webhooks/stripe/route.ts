import { NextResponse } from 'next/server'
import Stripe from 'stripe'
import { createServiceRoleClient } from '@/lib/supabase/server'

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY as string, {
  apiVersion: '2026-04-22.dahlia',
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
    } catch (err: any) {
      console.error(`Webhook signature verification failed: ${err.message}`)
      return NextResponse.json({ error: 'Webhook Error' }, { status: 400 })
    }

    const supabase = createServiceRoleClient()

    if (event.type === 'checkout.session.completed') {
      const session = event.data.object as Stripe.Checkout.Session
      const userId = session.metadata?.user_id || session.client_reference_id

      if (userId) {
        // Upgrade the user to premium
        const { error } = await supabase
          .from('profiles')
          .update({ is_subscribed: true })
          .eq('id', userId)

        if (error) {
          console.error('Error updating user subscription status:', error)
        }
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
        const { error } = await supabase
          .from('profiles')
          .update({ is_subscribed: isSubscribed })
          .eq('id', userId)

        if (error) {
          console.error('Error updating user subscription status on update/delete:', error)
        }
      }
    }

    return NextResponse.json({ received: true })
  } catch (err: any) {
    console.error('Webhook processing failed:', err)
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 })
  }
}
