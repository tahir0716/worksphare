import { NextResponse } from 'next/server';
import { createServiceRoleClient } from '@/lib/supabase/server';
import { requireAdminApi } from '@/lib/admin/requireAdmin';
import { getIsSubscribed, setIsSubscribed } from '@/lib/profiles/subscription';

function normalizeProfile(row: Record<string, unknown>) {
  const profileData =
    row.profile_data && typeof row.profile_data === 'object'
      ? (row.profile_data as Record<string, unknown>)
      : {};

  return {
    id: String(row.id),
    full_name:
      (row.full_name as string | undefined) ||
      (profileData.full_name as string | undefined) ||
      (profileData.headline as string | undefined) ||
      (profileData.companyName as string | undefined) ||
      null,
    role: (row.role as string | undefined) || null,
    selected_role:
      (row.selected_role as string | undefined) ||
      (row.role as string | undefined) ||
      null,
    is_subscribed: getIsSubscribed(row),
    onboarding_completed: Boolean(row.onboarding_completed),
    level: typeof row.level === 'number' ? row.level : 1,
    created_at: (row.created_at as string | undefined) || null,
    email: (row.email as string | undefined) || null,
  };
}

export async function GET() {
  const { error, session } = await requireAdminApi();
  if (error || !session) return error!;

  const supabase = createServiceRoleClient();
  const { data, error: dbError } = await supabase.from('profiles').select('*').limit(100);

  if (dbError) {
    return NextResponse.json({ error: dbError.message, users: [] }, { status: 500 });
  }

  const users = (data ?? [])
    .map((row) => normalizeProfile(row as Record<string, unknown>))
    .sort((a, b) => {
      const aTime = a.created_at ? new Date(a.created_at).getTime() : 0;
      const bTime = b.created_at ? new Date(b.created_at).getTime() : 0;
      return bTime - aTime;
    });

  try {
    const { data: authData } = await supabase.auth.admin.listUsers({ perPage: 100 });
    const emailById = new Map(
      (authData?.users ?? []).map((u) => [u.id, u.email ?? null])
    );
    for (const user of users) {
      const authEmail = emailById.get(user.id);
      if (authEmail) {
        user.email = authEmail;
      }
    }
  } catch {
    // Non-fatal
  }

  return NextResponse.json({ users });
}

export async function PATCH(request: Request) {
  const { error, session } = await requireAdminApi();
  if (error || !session) return error!;

  const body = await request.json();
  const { userId, is_subscribed, onboarding_completed } = body;

  if (!userId) {
    return NextResponse.json({ error: 'userId is required' }, { status: 400 });
  }

  const supabase = createServiceRoleClient();

  if (typeof is_subscribed === 'boolean' && typeof onboarding_completed === 'boolean') {
    const { data: subData, error: subError } = await setIsSubscribed(supabase, userId, is_subscribed);
    if (subError) {
      return NextResponse.json({ error: subError.message }, { status: 500 });
    }
    const { data, error: dbError } = await supabase
      .from('profiles')
      .update({ onboarding_completed })
      .eq('id', userId)
      .select('*')
      .single();
    if (dbError) {
      return NextResponse.json({ user: normalizeProfile(subData as Record<string, unknown>) });
    }
    return NextResponse.json({ user: normalizeProfile(data as Record<string, unknown>) });
  }

  if (typeof is_subscribed === 'boolean') {
    const { data, error: dbError } = await setIsSubscribed(supabase, userId, is_subscribed);
    if (dbError) {
      return NextResponse.json({ error: dbError.message }, { status: 500 });
    }
    return NextResponse.json({ user: normalizeProfile(data as Record<string, unknown>) });
  }

  if (typeof onboarding_completed === 'boolean') {
    const { data, error: dbError } = await supabase
      .from('profiles')
      .update({ onboarding_completed })
      .eq('id', userId)
      .select('*')
      .single();
    if (dbError) {
      return NextResponse.json({ error: dbError.message }, { status: 500 });
    }
    return NextResponse.json({ user: normalizeProfile(data as Record<string, unknown>) });
  }

  return NextResponse.json({ error: 'No valid fields to update' }, { status: 400 });
}
