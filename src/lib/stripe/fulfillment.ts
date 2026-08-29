import type Stripe from 'stripe';
import type { SupabaseClient } from '@supabase/supabase-js';
import { addBiddingPoints, wasStripeSessionProcessed, markStripeSessionProcessed, getBiddingPoints } from '@/lib/profiles/biddingPoints';
import { setIsSubscribed, getIsSubscribed } from '@/lib/profiles/subscription';
import { isBpTopUpPurchase, parseBpGrantFromPlanName } from '@/lib/stripe/plans';
import { buildPurchaseFromSession, ensurePurchaseFromSession, saveStripeCustomerFromSession } from '@/lib/stripe/syncPurchases';
import { mergeUserPurchases, userOwnsSubscriptionPlan } from '@/lib/profiles/purchases';

export type FulfillmentResult = {
  ok: boolean;
  alreadyProcessed?: boolean;
  isSubscribed?: boolean;
  biddingPoints?: number;
  bpsGranted?: number;
  error?: string;
};

export async function fulfillCheckoutSession(
  supabase: SupabaseClient,
  session: Stripe.Checkout.Session
): Promise<FulfillmentResult> {
  const userId = session.metadata?.user_id || session.client_reference_id;
  if (!userId) {
    return { ok: false, error: 'Missing user_id on checkout session' };
  }

  if (session.payment_status !== 'paid') {
    return { ok: false, error: 'Payment not completed' };
  }

  const alreadyProcessed = await wasStripeSessionProcessed(supabase, userId, session.id);
  if (alreadyProcessed) {
    await ensurePurchaseFromSession(supabase, userId, session);
    const { data: profile } = await supabase.from('profiles').select('*').eq('id', userId).single();
    return {
      ok: true,
      alreadyProcessed: true,
      isSubscribed: profile ? getIsSubscribed(profile as Record<string, unknown>) : undefined,
      biddingPoints: profile ? getBiddingPoints(profile as Record<string, unknown>) : undefined,
    };
  }

  const planName = session.metadata?.plan_name || '';
  const purchaseType = session.metadata?.purchase_type || session.mode || '';
  const isTopUp =
    session.mode === 'payment' || isBpTopUpPurchase(planName, purchaseType);
  const isSubscription =
    !isTopUp && (session.mode === 'subscription' || purchaseType === 'subscription');

  const { data: profileBefore } = await supabase.from('profiles').select('*').eq('id', userId).single();
  const profileRow = profileBefore as Record<string, unknown> | null;
  const alreadyOwnsPlan =
    isSubscription && profileRow ? userOwnsSubscriptionPlan(profileRow, planName) : false;

  let bpsGranted = 0;

  if (isSubscription) {
    const { error: subError } = await setIsSubscribed(supabase, userId, true);
    if (subError) {
      return { ok: false, error: subError.message };
    }

    if (!alreadyOwnsPlan) {
      bpsGranted = parseBpGrantFromPlanName(planName);
      if (bpsGranted > 0) {
        const { error: bpError } = await addBiddingPoints(supabase, userId, bpsGranted);
        if (bpError) {
          return { ok: false, error: bpError.message };
        }
      }
    }
  } else if (isTopUp || session.mode === 'payment') {
    bpsGranted = parseBpGrantFromPlanName(planName);
    if (bpsGranted > 0) {
      const { error: bpError } = await addBiddingPoints(supabase, userId, bpsGranted);
      if (bpError) {
        return { ok: false, error: bpError.message };
      }
    }
  }

  const { error: markError } = await markStripeSessionProcessed(supabase, userId, session.id);
  if (markError) {
    return { ok: false, error: markError.message };
  }

  const purchaseRecord = buildPurchaseFromSession(session);

  if (isTopUp) {
    await mergeUserPurchases(supabase, userId, [purchaseRecord]);
  } else if (!alreadyOwnsPlan) {
    await mergeUserPurchases(supabase, userId, [purchaseRecord]);
  }
  await saveStripeCustomerFromSession(supabase, userId, session);

  const { data: profile } = await supabase.from('profiles').select('*').eq('id', userId).single();

  return {
    ok: true,
    bpsGranted,
    isSubscribed: profile ? getIsSubscribed(profile as Record<string, unknown>) : undefined,
    biddingPoints: profile ? getBiddingPoints(profile as Record<string, unknown>) : undefined,
  };
}
