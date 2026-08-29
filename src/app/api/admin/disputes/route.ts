import { NextResponse } from 'next/server';
import { endorseDispute, getDispute, listDisputes } from '@/lib/disputes/store';
import { requireAdminApi } from '@/lib/admin/requireAdmin';

export async function GET() {
  const { error, session } = await requireAdminApi();
  if (error || !session) return error!;

  return NextResponse.json({ disputes: await listDisputes() });
}

export async function PATCH(request: Request) {
  const { error, session } = await requireAdminApi();
  if (error || !session) return error!;

  const { disputeId, action } = await request.json();

  if (!disputeId) {
    return NextResponse.json({ error: 'disputeId is required' }, { status: 400 });
  }

  if (action === 'endorse') {
    const updated = await endorseDispute(disputeId);
    if (!updated) {
      return NextResponse.json({ error: 'Dispute not found or already resolved' }, { status: 404 });
    }
    return NextResponse.json({ dispute: updated });
  }

  if (action === 'release' || action === 'refund') {
    const dispute = await getDispute(disputeId);
    if (!dispute) {
      return NextResponse.json({ error: 'Dispute not found' }, { status: 404 });
    }

    const updated = {
      ...dispute,
      status: action === 'release' ? ('resolved_released' as const) : ('resolved_refunded' as const),
      resolvedAt: new Date().toISOString(),
      aiVerdict: dispute.aiVerdict || {
        verdict: action === 'release' ? ('RELEASE_FUNDS' as const) : ('REFUND_EMPLOYER' as const),
        reasoning: ['Manual admin override applied.'],
        confidence: 100,
      },
    };

    const { upsertDispute } = await import('@/lib/disputes/store');
    await upsertDispute(updated);
    return NextResponse.json({ dispute: updated });
  }

  return NextResponse.json({ error: 'Invalid action' }, { status: 400 });
}
