import { NextResponse } from 'next/server';
import Stripe from 'stripe';

export async function GET() {
  try {
    // Read both secret keys and potential webhook keys from your localized system environment
    const stripeSecretKey = process.env.STRIPE_SECRET_KEY || process.env.NEXT_PUBLIC_STRIPE_SECRET_KEY;
    const stripeWebhookSecret = process.env.STRIPE_WEBHOOK_SECRET;

    if (!stripeSecretKey) {
      return NextResponse.json({
        status: 'STRIPE_NOT_CONFIGURED',
        message: 'Stripe keys are missing or unreadable inside your configuration files.',
        hint: 'Add STRIPE_SECRET_KEY="sk_test_..." to your local setup to enable payments.'
      }, { status: 404 });
    }

    // Initialize Stripe client
    const stripe = new Stripe(stripeSecretKey, {
      apiVersion: '2023-10-16' as any, // Standard structural fallback version fallback
    });

    // Make a cheap, safe network call to fetch basic project configuration data
    const balance = await stripe.balance.retrieve();

    return NextResponse.json({
      status: 'STRIPE_ONLINE',
      message: 'Stripe API communication channel is working cleanly!',
      environmentMode: stripeSecretKey.startsWith('sk_test_') ? 'Development / Sandbox' : 'Live / Production',
      balanceCurrency: balance.available[0]?.currency || 'Not specified',
      webhookSecretConfigured: !!stripeWebhookSecret,
      timestamp: new Date().toISOString()
    });

  } catch (err: any) {
    return NextResponse.json({
      status: 'STRIPE_API_ERROR',
      message: 'Stripe key found, but the network authentication request failed.',
      error: err.message
    }, { status: 400 });
  }
}