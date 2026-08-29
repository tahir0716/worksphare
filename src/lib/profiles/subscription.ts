import type { SupabaseClient } from '@supabase/supabase-js';

export function getIsSubscribed(row: Record<string, unknown>): boolean {
  if (typeof row.is_subscribed === 'boolean') {
    return row.is_subscribed;
  }

  const profileData =
    row.profile_data && typeof row.profile_data === 'object'
      ? (row.profile_data as Record<string, unknown>)
      : null;

  return Boolean(profileData?.is_subscribed);
}

function isMissingColumnError(message: string, column: string) {
  return message.includes(column) && (message.includes('column') || message.includes('schema cache'));
}

export async function setIsSubscribed(
  supabase: SupabaseClient,
  userId: string,
  isSubscribed: boolean
) {
  const columnUpdate = await supabase
    .from('profiles')
    .update({ is_subscribed: isSubscribed })
    .eq('id', userId)
    .select('*')
    .single();

  if (!columnUpdate.error) {
    return columnUpdate;
  }

  if (!isMissingColumnError(columnUpdate.error.message, 'is_subscribed')) {
    return columnUpdate;
  }

  const { data: existing, error: readError } = await supabase
    .from('profiles')
    .select('profile_data')
    .eq('id', userId)
    .single();

  if (readError) {
    return { data: null, error: readError };
  }

  const currentData =
    existing?.profile_data && typeof existing.profile_data === 'object'
      ? (existing.profile_data as Record<string, unknown>)
      : {};

  return supabase
    .from('profiles')
    .update({
      profile_data: {
        ...currentData,
        is_subscribed: isSubscribed,
      },
    })
    .eq('id', userId)
    .select('*')
    .single();
}

export function countSubscribedProfiles(rows: Record<string, unknown>[]) {
  return rows.filter((row) => getIsSubscribed(row)).length;
}
