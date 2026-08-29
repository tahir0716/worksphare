import { NextResponse } from 'next/server';
import { createServiceRoleClient } from '@/lib/supabase/server';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get('id');

    if (!userId) {
      return NextResponse.json({ error: 'Missing account ID' }, { status: 400 });
    }

    if (!process.env.SUPABASE_SERVICE_ROLE_KEY) {
      return NextResponse.json(
        { error: 'Server configuration incomplete' },
        { status: 503 }
      );
    }

    const supabase = createServiceRoleClient();
    const { data, error } = await supabase
      .from('profiles')
      .select('onboarding_completed, bio, is_subscribed')
      .eq('id', userId)
      .single();

    if (error) {
      return NextResponse.json({ error: 'Profile not found' }, { status: 404 });
    }

    const hasCompleted = !!data?.onboarding_completed || !!data?.bio;

    return NextResponse.json({
      has_completed_onboarding: hasCompleted,
      is_subscribed: !!data?.is_subscribed,
    });
  } catch {
    return NextResponse.json({ error: 'Profile check failed' }, { status: 500 });
  }
}