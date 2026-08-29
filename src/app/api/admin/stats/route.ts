import { NextResponse } from 'next/server';
import { createServiceRoleClient } from '@/lib/supabase/server';
import { requireAdminApi } from '@/lib/admin/requireAdmin';
import { countSubscribedProfiles } from '@/lib/profiles/subscription';
import { listDisputes } from '@/lib/disputes/store';

export async function GET() {
  const { error, session } = await requireAdminApi();
  if (error || !session) return error!;

  try {
    const supabase = createServiceRoleClient();

    const [profilesRes, opportunitiesRes, profileRowsRes] = await Promise.all([
      supabase.from('profiles').select('id', { count: 'exact', head: true }),
      supabase.from('opportunities').select('id', { count: 'exact', head: true }),
      supabase.from('profiles').select('*'),
    ]);

    if (profilesRes.error) {
      console.error('Admin stats profiles error:', profilesRes.error);
    }

    const subscribedUsers = profileRowsRes.data
      ? countSubscribedProfiles(profileRowsRes.data as Record<string, unknown>[])
      : 0;

    const openDisputes = (await listDisputes()).filter((d) => d.status === 'pending').length;

    return NextResponse.json({
      totalUsers: profilesRes.error ? 0 : (profilesRes.count ?? 0),
      totalJobs: opportunitiesRes.error ? 0 : (opportunitiesRes.count ?? 0),
      subscribedUsers,
      openDisputes,
      pendingVerifications: 0,
    });
  } catch (err) {
    console.error('Admin stats error:', err);
    return NextResponse.json({
      totalUsers: 0,
      totalJobs: 0,
      subscribedUsers: 0,
      openDisputes: (await listDisputes()).filter((d) => d.status === 'pending').length,
      pendingVerifications: 0,
    });
  }
}
