import { NextResponse } from 'next/server';
import { createServiceRoleClient } from '@/lib/supabase/server';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const userId = searchParams.get('id');

  if (!userId) return NextResponse.json({ error: 'Missing account ID' }, { status: 400 });

  console.log('profile-check called with userId:', userId);
  
  const supabase = createServiceRoleClient();
  const { data, error } = await supabase.from('profiles').select('onboarding_completed, bio').eq('id', userId).single();

  if (error) {
    console.error('profile-check DB query error:', error);
  } else {
    console.log('profile-check DB query success. Data:', data);
  }

  const hasCompleted = !!data?.onboarding_completed || !!data?.bio;
  console.log('profile-check returning has_completed_onboarding:', hasCompleted);

  // If onboarding_completed is true OR a bio exists, they have completed onboarding!
  return NextResponse.json({
    has_completed_onboarding: hasCompleted
  });
}