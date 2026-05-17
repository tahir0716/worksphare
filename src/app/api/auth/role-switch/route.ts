import { createClient, getUser } from '@/lib/supabase/server';
import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  const user = await getUser();
  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { role } = await request.json();
  const validRoles = ['professional', 'employer', 'organization', 'researcher'];

  if (!validRoles.includes(role)) {
    return NextResponse.json({ error: 'Invalid role' }, { status: 400 });
  }

  const supabase = await createClient();

  // Validate that user has this role enabled in their profile
  const { data: profile, error: profileError } = await supabase
    .from('profiles')
    .select('is_professional, is_employer, is_organization, is_researcher')
    .eq('id', user.id)
    .single();

  if (profileError || !profile) {
    return NextResponse.json({ error: 'Profile not found' }, { status: 404 });
  }

  const roleFlagMap: Record<string, string> = {
    professional: 'is_professional',
    employer: 'is_employer',
    organization: 'is_organization',
    researcher: 'is_researcher'
  };

  const hasRole = profile[roleFlagMap[role] as keyof typeof profile];

  // Only block if explicitly disabled (false). Allow if true or undefined (missing column)
  if (hasRole === false) {
    return NextResponse.json({ error: 'Role not authorized for this account' }, { status: 403 });
  }

  // Update persistent state in DB
  const { error: updateError } = await supabase
    .from('profiles')
    .update({ selected_role: role })
    .eq('id', user.id);

  if (updateError) {
    return NextResponse.json({ error: updateError.message }, { status: 500 });
  }

  // Set session cookie for fast server-side switching
  const cookieStore = await cookies();
  cookieStore.set('worksphere_active_role', role, {
    path: '/',
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: 60 * 60 * 24 * 30, // 30 days
  });

  return NextResponse.json({ success: true, active_role: role });
}
