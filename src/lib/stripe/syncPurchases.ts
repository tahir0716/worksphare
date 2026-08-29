import Stripe from 'stripe';
import type { SupabaseClient } from '@supabase/supabase-js';
import { getProcessedStripeSessions, getStripeCustomerId, patchProfileData } from '@/lib/profiles/biddingPoints';
import {
  dedupeSubscriptionPurchasesByPlan,
  mergeUserPurchases,
  reconcileUserPurchases,
  type UserPurchase,
} from '@/lib/profiles/purchases';
import { isBpTopUpPurchase, parseBpGrantFromPlanName, resolveSubscriptionPlanKey } from '@/lib/stripe/plans';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY as string, {
  apiVersion: '2026-05-27.dahlia',
});

export function buildPurchaseFromSession(session: Stripe.Checkout.Session): UserPurchase {
  const planName = session.metadata?.plan_name || 'WorkSphere Purchase';
  const purchaseType = session.metadata?.purchase_type || session.mode || '';
  const isTopUp =
    session.mode === 'payment' ||
    isBpTopUpPurchase(planName, purchaseType);
  const isSubscription =
    !isTopUp && (session.mode === 'subscription' || purchaseType === 'subscription');
  const bpsGranted = parseBpGrantFromPlanName(planName);

  return {
    id: session.id,
    planName,
    type: isSubscription ? 'subscription' : 'bp_topup',
    amountCents: session.amount_total ?? null,
    currency: (session.currency || 'usd').toUpperCase(),
    bpsGranted: isSubscription || isBpTopUpPurchase(planName, purchaseType) ? bpsGranted : 0,
    purchasedAt: new Date((session.created || Math.floor(Date.now() / 1000)) * 1000).toISOString(),
    status: isSubscription ? 'activated' : 'completed',
  };
}

function sessionBelongsToUser(session: Stripe.Checkout.Session, userId: string) {
  const ownerId = session.metadata?.user_id || session.client_reference_id;
  return ownerId === userId;
}

type CheckoutSessionsSearch = {
  search(params: {
    query: string;
    limit?: number;
    page?: string;
  }): Promise<Stripe.ApiSearchResult<Stripe.Checkout.Session>>;
};

async function searchAllSessions(query: string) {
  const sessions: Stripe.Checkout.Session[] = [];
  let page: string | undefined;
  const sessionsApi = stripe.checkout.sessions as typeof stripe.checkout.sessions &
    CheckoutSessionsSearch;

  do {
    const result = await sessionsApi.search({
      query,
      limit: 100,
      page,
    });
    sessions.push(...result.data);
    page = result.has_more ? result.next_page ?? undefined : undefined;
  } while (page);

  return sessions;
}

async function listSessionsForCustomer(customerId: string, userId: string) {
  const sessions: Stripe.Checkout.Session[] = [];
  let startingAfter: string | undefined;

  do {
    const page = await stripe.checkout.sessions.list({
      customer: customerId,
      limit: 100,
      starting_after: startingAfter,
    });

    for (const session of page.data) {
      if (session.payment_status === 'paid' && sessionBelongsToUser(session, userId)) {
        sessions.push(session);
      }
    }

    startingAfter = page.has_more ? page.data[page.data.length - 1]?.id : undefined;
  } while (startingAfter);

  return sessions;
}

async function listSessionsByEmail(email: string, userId: string) {
  const sessions: Stripe.Checkout.Session[] = [];
  const customers = await stripe.customers.list({ email, limit: 10 });

  for (const customer of customers.data) {
    sessions.push(...(await listSessionsForCustomer(customer.id, userId)));
  }

  return sessions;
}

async function listCompletedSessionsForUser(
  userId: string,
  email?: string | null,
  customerId?: string | null
) {
  const byId = new Map<string, Stripe.Checkout.Session>();

  const searchQueries = [
    `metadata['user_id']:'${userId}'`,
    `client_reference_id:'${userId}'`,
  ];

  for (const query of searchQueries) {
    try {
      for (const session of await searchAllSessions(query)) {
        if (session.payment_status === 'paid' && sessionBelongsToUser(session, userId)) {
          byId.set(session.id, session);
        }
      }
    } catch (err) {
      console.warn(`Stripe search failed for query "${query}":`, err);
    }
  }

  if (customerId) {
    try {
      for (const session of await listSessionsForCustomer(customerId, userId)) {
        byId.set(session.id, session);
      }
    } catch (err) {
      console.warn(`Stripe customer session list failed for ${customerId}:`, err);
    }
  }

  if (email) {
    try {
      for (const session of await listSessionsByEmail(email, userId)) {
        byId.set(session.id, session);
      }
    } catch (err) {
      console.warn(`Stripe email session lookup failed for ${email}:`, err);
    }
  }

  return [...byId.values()];
}

export async function saveStripeCustomerFromSession(
  supabase: SupabaseClient,
  userId: string,
  session: Stripe.Checkout.Session
) {
  const customerId =
    typeof session.customer === 'string' ? session.customer : session.customer?.id;

  if (!customerId) return;

  await patchProfileData(supabase, userId, { stripe_customer_id: customerId });
}

export async function ensurePurchaseFromSession(
  supabase: SupabaseClient,
  userId: string,
  session: Stripe.Checkout.Session
) {
  if (session.payment_status !== 'paid') return;
  if (!sessionBelongsToUser(session, userId)) return;

  await saveStripeCustomerFromSession(supabase, userId, session);
  await mergeUserPurchases(supabase, userId, [buildPurchaseFromSession(session)]);
}

export async function syncPurchasesFromStripe(
  supabase: SupabaseClient,
  userId: string,
  email?: string | null
): Promise<UserPurchase[]> {
  const { data: profile } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', userId)
    .single();

  if (!profile) return [];

  const row = profile as Record<string, unknown>;
  const customerId = getStripeCustomerId(row);

  const sessions = await listCompletedSessionsForUser(userId, email, customerId);

  const storedSessionIds = getProcessedStripeSessions(row);
  for (const sessionId of storedSessionIds) {
    if (sessions.some((session) => session.id === sessionId)) continue;
    try {
      const session = await stripe.checkout.sessions.retrieve(sessionId);
      if (session.payment_status === 'paid' && sessionBelongsToUser(session, userId)) {
        sessions.push(session);
      }
    } catch (err) {
      console.warn(`Failed to retrieve Stripe session ${sessionId}:`, err);
    }
  }

  const sessionPurchases = sessions
    .map((session) => buildPurchaseFromSession(session))
    .filter(
      (purchase) =>
        purchase.type === 'bp_topup' ||
        resolveSubscriptionPlanKey(purchase.planName) !== null
    );
  const purchasesToMerge = dedupeSubscriptionPurchasesByPlan(sessionPurchases);

  if (purchasesToMerge.length > 0) {
    await mergeUserPurchases(supabase, userId, purchasesToMerge);

    for (const session of sessions) {
      await saveStripeCustomerFromSession(supabase, userId, session);
    }
  }

  return reconcileUserPurchases(supabase, userId);
}
