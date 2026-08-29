import { NextResponse } from 'next/server';
import { createServiceRoleClient, getUser } from '@/lib/supabase/server';
import { deductBiddingPoints, getBiddingPoints } from '@/lib/profiles/biddingPoints';
import { getIsSubscribed } from '@/lib/profiles/subscription';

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

  const row = profile as Record<string, unknown>;
  return NextResponse.json({
    bidding_points: getBiddingPoints(row),
    is_subscribed: getIsSubscribed(row),
  });
}

export async function PATCH(req: Request) {
  const user = await getUser();
  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const body = await req.json();
  const deduct = typeof body.deduct === 'number' ? body.deduct : 0;

  if (deduct <= 0) {
    return NextResponse.json({ error: 'Invalid deduct amount' }, { status: 400 });
  }

  const supabase = createServiceRoleClient();
  const result = await deductBiddingPoints(supabase, user.id, deduct);

  if (result.error) {
    return NextResponse.json({ error: result.error.message }, { status: 500 });
  }

  if (result.insufficient) {
    return NextResponse.json({ error: 'Insufficient bidding points' }, { status: 400 });
  }

  const row = (result.data ?? {}) as Record<string, unknown>;
  return NextResponse.json({
    bidding_points: getBiddingPoints(row),
  });
}
