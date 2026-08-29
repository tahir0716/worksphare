import { NextResponse } from 'next/server';
import Stripe from 'stripe';
import { getUser } from '@/lib/supabase/server';
import { createServiceRoleClient } from '@/lib/supabase/server';
import { fulfillCheckoutSession } from '@/lib/stripe/fulfillment';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY as string, {
  apiVersion: '2026-05-27.dahlia',
});

export async function POST(req: Request) {
  try {
    const user = await getUser();
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { sessionId } = await req.json();
    if (!sessionId || typeof sessionId !== 'string') {
      return NextResponse.json({ error: 'sessionId is required' }, { status: 400 });
    }

    const session = await stripe.checkout.sessions.retrieve(sessionId);

    const sessionUserId = session.metadata?.user_id || session.client_reference_id;
    if (sessionUserId !== user.id) {
      return NextResponse.json({ error: 'Session does not belong to this user' }, { status: 403 });
    }

    const supabase = createServiceRoleClient();
    const result = await fulfillCheckoutSession(supabase, session);

    if (!result.ok) {
      return NextResponse.json({ error: result.error || 'Fulfillment failed' }, { status: 400 });
    }

    return NextResponse.json(result);
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Failed to confirm checkout';
    console.error('Checkout confirm error:', error);
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
