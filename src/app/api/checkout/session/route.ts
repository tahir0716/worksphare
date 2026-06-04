import { NextResponse } from 'next/server'
import Stripe from 'stripe'
import { getUser } from '@/lib/supabase/server'

// Initialize Stripe. Ensure STRIPE_SECRET_KEY is set in environment variables.
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY as string, {
  apiVersion: '2026-04-22.dahlia', // using a recent stable version
})

export async function POST(req: Request) {
  try {
    const user = await getUser()
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { email, id: user_id } = user

    // The frontend should pass any specific price ID or we can define it in env vars.
    // Assuming a generic subscription price ID from env or passing it.
    // For now, we will expect it in the body, or just fail gracefully if missing.
    // In a real app, you'd hardcode your Premium tier price ID or read it from env.
    
    let reqBody;
    try {
      reqBody = await req.json();
    } catch {
      reqBody = {};
    }

    const priceId = reqBody.priceId || process.env.STRIPE_PREMIUM_PRICE_ID

    if (!priceId) {
      return NextResponse.json(
        { error: 'Price ID is required (pass in body or set STRIPE_PREMIUM_PRICE_ID)' },
        { status: 400 }
      )
    }

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      mode: 'subscription',
      customer_email: email, // pre-fill email
      line_items: [
        {
          price: priceId,
          quantity: 1,
        },
      ],
      metadata: {
        user_id,
        email: email || '',
      },
      subscription_data: {
        metadata: {
          user_id,
          email: email || '',
        }
      },
      success_url: `${process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'}/dashboard?session_id={CHECKOUT_SESSION_ID}&success=true`,
      cancel_url: `${process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'}/dashboard?canceled=true`,
    })

    return NextResponse.json({ url: session.url })
  } catch (error: any) {
    console.error('Stripe checkout error:', error)
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}
