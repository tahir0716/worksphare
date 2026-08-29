import { NextResponse } from 'next/server';
import { getAdminEmail, getAdminRecoveryEmail } from '@/lib/admin/credentials';
import { requireAdminApi } from '@/lib/admin/requireAdmin';

export async function GET() {
  const { error, session } = await requireAdminApi();
  if (error || !session) return error!;

  const [email, recoveryEmail] = await Promise.all([
    getAdminEmail(),
    getAdminRecoveryEmail(),
  ]);

  return NextResponse.json({ email, recoveryEmail });
}
