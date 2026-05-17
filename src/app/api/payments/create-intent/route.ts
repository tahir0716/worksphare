

import { NextResponse } from 'next/server';
import { stripe } from '@/lib/stripe';


export async function POST(req: Request) {
  const session = await getServerSession(authOptions);

  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const { contractId } = await req.json();

    const contract = await prisma.contract.findUnique({
      where: { id: contractId },
    });

    if (!contract) {
      return NextResponse.json({ error: 'Contract not found' }, { status: 404 });
    }

    const paymentIntent = await stripe.paymentIntents.create({
      amount: Math.round(contract.agreedAmount * 100), // In cents
      currency: 'usd',
      metadata: { contractId },
      capture_method: 'manual', // Hold in escrow
    });

    await prisma.contract.update({
      where: { id: contractId },
      data: { stripePaymentIntentId: paymentIntent.id },
    });

    return NextResponse.json({ clientSecret: paymentIntent.client_secret });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }
}
