import { NextResponse } from 'next/server';
import { listDisputes, upsertDispute, type DisputeRecord } from '@/lib/disputes/store';

export async function GET() {
  return NextResponse.json({ disputes: await listDisputes() });
}

export async function PATCH() {
  return NextResponse.json(
    { error: 'Dispute endorsement is restricted to platform admins. Use /admin/disputes.' },
    { status: 403 }
  );
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as DisputeRecord;
    if (!body.id || !body.convId || !body.partyName) {
      return NextResponse.json({ error: 'Invalid dispute payload' }, { status: 400 });
    }

    const record: DisputeRecord = {
      ...body,
      createdAt: body.createdAt || new Date().toISOString(),
      status: body.status || 'pending',
    };

    await upsertDispute(record);
    return NextResponse.json({ dispute: record }, { status: 201 });
  } catch {
    return NextResponse.json({ error: 'Failed to save dispute' }, { status: 500 });
  }
}
