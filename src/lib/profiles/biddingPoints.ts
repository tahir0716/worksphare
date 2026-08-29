import type { SupabaseClient } from '@supabase/supabase-js';

function isMissingColumnError(message: string, column: string) {
  return message.includes(column) && (message.includes('column') || message.includes('schema cache'));
}

function readProfileData(row: Record<string, unknown> | null | undefined) {
  if (row?.profile_data && typeof row.profile_data === 'object') {
    return row.profile_data as Record<string, unknown>;
  }
  return {};
}

export function getBiddingPoints(row: Record<string, unknown>): number {
  if (typeof row.bidding_points === 'number' && Number.isFinite(row.bidding_points)) {
    return Math.max(0, row.bidding_points);
  }

  const profileData = readProfileData(row);
  const fromData = profileData.bidding_points;
  if (typeof fromData === 'number' && Number.isFinite(fromData)) {
    return Math.max(0, fromData);
  }

  return 0;
}

export function getProcessedStripeSessions(row: Record<string, unknown>): string[] {
  const profileData = readProfileData(row);
  const sessions = profileData.processed_stripe_sessions;
  return Array.isArray(sessions) ? sessions.filter((id) => typeof id === 'string') : [];
}

async function mergeProfileData(
  supabase: SupabaseClient,
  userId: string,
  patch: Record<string, unknown>
) {
  const { data: existing, error: readError } = await supabase
    .from('profiles')
    .select('profile_data')
    .eq('id', userId)
    .single();

  if (readError) {
    return { data: null, error: readError };
  }

  const currentData = readProfileData(existing as Record<string, unknown>);

  return supabase
    .from('profiles')
    .update({
      profile_data: {
        ...currentData,
        ...patch,
      },
    })
    .eq('id', userId)
    .select('*')
    .single();
}

export async function patchProfileData(
  supabase: SupabaseClient,
  userId: string,
  patch: Record<string, unknown>
) {
  return mergeProfileData(supabase, userId, patch);
}

export function getStripeCustomerId(row: Record<string, unknown>): string | null {
  const profileData = readProfileData(row);
  return typeof profileData.stripe_customer_id === 'string'
    ? profileData.stripe_customer_id
    : null;
}

async function writeWalletFields(
  supabase: SupabaseClient,
  userId: string,
  biddingPoints: number
) {
  const columnUpdate = await supabase
    .from('profiles')
    .update({ bidding_points: biddingPoints })
    .eq('id', userId)
    .select('*')
    .single();

  if (!columnUpdate.error) {
    return columnUpdate;
  }

  if (!isMissingColumnError(columnUpdate.error.message, 'bidding_points')) {
    return columnUpdate;
  }

  return mergeProfileData(supabase, userId, { bidding_points: biddingPoints });
}

export async function addBiddingPoints(
  supabase: SupabaseClient,
  userId: string,
  amount: number
) {
  const { data: profile, error: readError } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', userId)
    .single();

  if (readError || !profile) {
    return { data: null, error: readError };
  }

  const row = profile as Record<string, unknown>;
  const nextBalance = getBiddingPoints(row) + Math.max(0, amount);

  return writeWalletFields(supabase, userId, nextBalance);
}

export async function deductBiddingPoints(
  supabase: SupabaseClient,
  userId: string,
  amount: number
) {
  const { data: profile, error: readError } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', userId)
    .single();

  if (readError || !profile) {
    return { data: null, error: readError, insufficient: false };
  }

  const row = profile as Record<string, unknown>;
  const current = getBiddingPoints(row);
  if (current < amount) {
    return { data: profile, error: null, insufficient: true };
  }

  const sessions = getProcessedStripeSessions(row);
  const result = await writeWalletFields(supabase, userId, current - amount);
  return { ...result, insufficient: false };
}

export async function markStripeSessionProcessed(
  supabase: SupabaseClient,
  userId: string,
  sessionId: string
) {
  const { data: profile, error: readError } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', userId)
    .single();

  if (readError || !profile) {
    return { data: null, error: readError, alreadyProcessed: false };
  }

  const row = profile as Record<string, unknown>;
  const sessions = getProcessedStripeSessions(row);
  if (sessions.includes(sessionId)) {
    return { data: profile, error: null, alreadyProcessed: true };
  }

  const balance = getBiddingPoints(row);
  const walletResult = await writeWalletFields(supabase, userId, balance);
  if (walletResult.error) {
    return { ...walletResult, alreadyProcessed: false };
  }

  const markResult = await mergeProfileData(supabase, userId, {
    processed_stripe_sessions: [...sessions, sessionId],
  });

  return { ...markResult, alreadyProcessed: false };
}

export async function wasStripeSessionProcessed(
  supabase: SupabaseClient,
  userId: string,
  sessionId: string
) {
  const { data: profile, error } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', userId)
    .single();

  if (error || !profile) return false;
  return getProcessedStripeSessions(profile as Record<string, unknown>).includes(sessionId);
}
