import type { SupabaseClient } from '@supabase/supabase-js';
import {
  getCanonicalPlanLabel,
  isBpTopUpPurchase,
  resolveSubscriptionPlanKey,
} from '@/lib/stripe/plans';

export type PurchaseType = 'subscription' | 'bp_topup';

export type UserPurchase = {
  id: string;
  planName: string;
  type: PurchaseType;
  amountCents: number | null;
  currency: string;
  bpsGranted: number;
  purchasedAt: string;
  status: 'activated' | 'completed';
};

function isBpTopUpRecord(purchase: UserPurchase): boolean {
  return purchase.type === 'bp_topup' || isBpTopUpPurchase(purchase.planName, 'bp_topup');
}

function normalizePurchaseRecord(purchase: UserPurchase): UserPurchase | null {
  if (isBpTopUpRecord(purchase)) {
    return {
      ...purchase,
      type: 'bp_topup',
      status: 'completed',
    };
  }

  const planKey = resolveSubscriptionPlanKey(purchase.planName);
  if (!planKey) {
    return null;
  }

  return {
    ...purchase,
    type: 'subscription',
    planName: `WorkSphere ${getCanonicalPlanLabel(planKey)}`,
    status: 'activated',
  };
}

export function sanitizeUserPurchases(purchases: UserPurchase[]): UserPurchase[] {
  return purchases
    .map((purchase) => normalizePurchaseRecord(purchase))
    .filter((purchase): purchase is UserPurchase => purchase !== null);
}

export function dedupeSubscriptionPurchasesByPlan(purchases: UserPurchase[]): UserPurchase[] {
  const sanitized = sanitizeUserPurchases(purchases);
  const bpTopUps = sanitized.filter((p) => p.type === 'bp_topup');
  const subscriptions = sanitized.filter((p) => p.type === 'subscription');
  const byPlanKey = new Map<string, UserPurchase>();

  for (const purchase of subscriptions) {
    const key = resolveSubscriptionPlanKey(purchase.planName);
    if (!key) continue;

    const existing = byPlanKey.get(key);
    if (
      !existing ||
      new Date(purchase.purchasedAt).getTime() < new Date(existing.purchasedAt).getTime()
    ) {
      byPlanKey.set(key, purchase);
    }
  }

  return [...bpTopUps, ...byPlanKey.values()].sort(
    (a, b) => new Date(b.purchasedAt).getTime() - new Date(a.purchasedAt).getTime()
  );
}

export function userOwnsSubscriptionPlan(
  row: Record<string, unknown>,
  planName: string
): boolean {
  const targetKey = resolveSubscriptionPlanKey(planName);
  if (!targetKey) return false;

  return getUserPurchases(row).some((purchase) => {
    if (isBpTopUpRecord(purchase)) return false;
    return resolveSubscriptionPlanKey(purchase.planName) === targetKey;
  });
}

function readProfileData(row: Record<string, unknown> | null | undefined) {
  if (row?.profile_data && typeof row.profile_data === 'object') {
    return row.profile_data as Record<string, unknown>;
  }
  return {};
}

export function getUserPurchases(row: Record<string, unknown>): UserPurchase[] {
  const profileData = readProfileData(row);
  const purchases = profileData.purchases;
  if (!Array.isArray(purchases)) return [];

  return purchases
    .filter(
      (p): p is UserPurchase =>
        Boolean(p) &&
        typeof p === 'object' &&
        typeof (p as UserPurchase).id === 'string' &&
        typeof (p as UserPurchase).planName === 'string'
    )
    .sort(
      (a, b) =>
        new Date(b.purchasedAt).getTime() - new Date(a.purchasedAt).getTime()
    );
}

export async function mergeUserPurchases(
  supabase: SupabaseClient,
  userId: string,
  incoming: UserPurchase[]
) {
  if (incoming.length === 0) {
    return { data: null, error: null };
  }

  const { data: profile, error: readError } = await supabase
    .from('profiles')
    .select('profile_data')
    .eq('id', userId)
    .single();

  if (readError || !profile) {
    return { data: null, error: readError };
  }

  const currentData = readProfileData(profile as Record<string, unknown>);
  const existing = getUserPurchases(profile as Record<string, unknown>);
  const byId = new Map<string, UserPurchase>();

  for (const purchase of [...incoming, ...existing]) {
    byId.set(purchase.id, purchase);
  }

  const merged = dedupeSubscriptionPurchasesByPlan([...byId.values()]);

  return supabase
    .from('profiles')
    .update({
      profile_data: {
        ...currentData,
        purchases: merged,
      },
    })
    .eq('id', userId)
    .select('*')
    .single();
}

export async function reconcileUserPurchases(
  supabase: SupabaseClient,
  userId: string
): Promise<UserPurchase[]> {
  const { data: profile } = await supabase
    .from('profiles')
    .select('profile_data')
    .eq('id', userId)
    .single();

  if (!profile) return [];

  const row = profile as Record<string, unknown>;
  const current = getUserPurchases(row);
  const deduped = dedupeSubscriptionPurchasesByPlan(current);
  const hasChanges =
    deduped.length !== current.length ||
    deduped.some((purchase) => {
      const existing = current.find((item) => item.id === purchase.id);
      return (
        !existing ||
        existing.planName !== purchase.planName ||
        existing.type !== purchase.type
      );
    });

  if (hasChanges) {
    const currentData = readProfileData(row);
    await supabase
      .from('profiles')
      .update({
        profile_data: {
          ...currentData,
          purchases: deduped,
        },
      })
      .eq('id', userId);
  }

  return deduped;
}

export async function addUserPurchase(
  supabase: SupabaseClient,
  userId: string,
  purchase: UserPurchase
) {
  return mergeUserPurchases(supabase, userId, [purchase]);
}

export function getActiveSubscriptionPurchase(
  purchases: UserPurchase[],
  isSubscribed: boolean
): UserPurchase | null {
  if (!isSubscribed) return null;
  const subscriptions = purchases.filter((p) => p.type === 'subscription');
  return subscriptions[0] ?? null;
}

export function applyPurchaseDisplayStatuses(purchases: UserPurchase[]): UserPurchase[] {
  return purchases.map((purchase) => {
    if (purchase.type !== 'subscription') {
      return purchase;
    }

    return {
      ...purchase,
      status: 'activated',
    };
  });
}

export function getSubscriptionPurchases(purchases: UserPurchase[]) {
  return dedupeSubscriptionPurchasesByPlan(purchases).filter((p) => p.type === 'subscription');
}

export function getBpTopUpPurchases(purchases: UserPurchase[]) {
  return purchases.filter((p) => p.type === 'bp_topup');
}
