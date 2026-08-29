import { NextResponse } from 'next/server';
import { createServiceRoleClient } from '@/lib/supabase/server';
import { requireAdminApi } from '@/lib/admin/requireAdmin';

export async function GET() {
  const { error, session } = await requireAdminApi();
  if (error || !session) return error!;

  const supabase = createServiceRoleClient();
  const { data, error: dbError } = await supabase
    .from('opportunities')
    .select('*')
    .order('created_at', { ascending: false })
    .limit(100);

  if (dbError) {
    return NextResponse.json({ error: dbError.message, jobs: [] }, { status: 200 });
  }

  return NextResponse.json({ jobs: data ?? [] });
}

export async function PATCH(request: Request) {
  const { error, session } = await requireAdminApi();
  if (error || !session) return error!;

  const { jobId, is_published } = await request.json();
  if (!jobId || typeof is_published !== 'boolean') {
    return NextResponse.json({ error: 'jobId and is_published are required' }, { status: 400 });
  }

  const supabase = createServiceRoleClient();
  const { data, error: dbError } = await supabase
    .from('opportunities')
    .update({ is_published })
    .eq('id', jobId)
    .select()
    .single();

  if (dbError) {
    return NextResponse.json({ error: dbError.message }, { status: 500 });
  }

  return NextResponse.json({ job: data });
}

export async function DELETE(request: Request) {
  const { error, session } = await requireAdminApi();
  if (error || !session) return error!;

  const { searchParams } = new URL(request.url);
  const jobId = searchParams.get('id');
  if (!jobId) {
    return NextResponse.json({ error: 'id is required' }, { status: 400 });
  }

  const supabase = createServiceRoleClient();
  const { error: dbError } = await supabase.from('opportunities').delete().eq('id', jobId);

  if (dbError) {
    return NextResponse.json({ error: dbError.message }, { status: 500 });
  }

  return NextResponse.json({ success: true });
}
