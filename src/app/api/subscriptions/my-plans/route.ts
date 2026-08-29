import { NextResponse } from 'next/server';
import { createServiceRoleClient, getUser } from '@/lib/supabase/server';
import { getBiddingPoints } from '@/lib/profiles/biddingPoints';
import { getIsSubscribed } from '@/lib/profiles/subscription';
import {
  applyPurchaseDisplayStatuses,
  dedupeSubscriptionPurchasesByPlan,
  getActiveSubscriptionPurchase,
  getBpTopUpPurchases,
  getSubscriptionPurchases,
} from '@/lib/profiles/purchases';
import { syncPurchasesFromStripe } from '@/lib/stripe/syncPurchases';

export async function GET() {
  const user = await getUser();
  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const supabase = createServiceRoleClient();
  const { data: profile, error } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', user.id)
    .single();

  if (error || !profile) {
    return NextResponse.json({ error: 'Profile not found' }, { status: 404 });
  }

  const syncedPurchases = await syncPurchasesFromStripe(
    supabase,
    user.id,
    user.email ?? (profile as Record<string, unknown>).email as string | undefined
  );

  const { data: refreshedProfile } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', user.id)
    .single();

  const row = (refreshedProfile ?? profile) as Record<string, unknown>;
  const isSubscribed = getIsSubscribed(row);
  const dedupedPurchases = dedupeSubscriptionPurchasesByPlan(syncedPurchases);
  const purchases = applyPurchaseDisplayStatuses(dedupedPurchases);
  const subscriptionPurchases = getSubscriptionPurchases(purchases);
  const bpTopUpPurchases = getBpTopUpPurchases(purchases);
  const activeSubscription = getActiveSubscriptionPurchase(purchases, isSubscribed);

  return NextResponse.json({
    is_subscribed: isSubscribed,
    bidding_points: getBiddingPoints(row),
    purchases,
    subscriptionPurchases,
    bpTopUpPurchases,
    activeSubscription,
    freePlan: {
      name: 'Free Plan',
      status: isSubscribed ? 'inactive' : 'active',
    },
  });
}
