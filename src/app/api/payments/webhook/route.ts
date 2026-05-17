import { NextResponse } from 'next/server';
import { stripe } from '@/lib/stripe';

import { headers } from 'next/headers';

export async function POST(req: Request) {
  const body = await req.text();
  const signature = (await headers()).get('stripe-signature') as string;

  let event;

  try {
    event = stripe.webhooks.constructEvent(
      body,
      signature,
      process.env.STRIPE_WEBHOOK_SECRET!
    );
  } catch (error: any) {
    return NextResponse.json({ error: `Webhook Error: ${error.message}` }, { status: 400 });
  }

  if (event.type === 'payment_intent.amount_capturable_updated') {
    const paymentIntent = event.data.object;
    const contractId = paymentIntent.metadata.contractId;

    await prisma.contract.update({
      where: { id: contractId },
      data: { escrowStatus: 'HELD' },
    });
  }

  if (event.type === 'payment_intent.succeeded') {
    const paymentIntent = event.data.object;
    const contractId = paymentIntent.metadata.contractId;

    await prisma.contract.update({
      where: { id: contractId },
      data: { escrowStatus: 'RELEASED', status: 'COMPLETED' },
    });
  }

  return NextResponse.json({ received: true });
}
