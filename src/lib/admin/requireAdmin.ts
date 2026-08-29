import { NextResponse } from 'next/server';
import { requireAdminSession } from './session';

export async function requireAdminApi() {
  const session = await requireAdminSession();
  if (!session) {
    return {
      error: NextResponse.json({ error: 'Unauthorized' }, { status: 401 }),
      session: null,
    };
  }
  return { error: null, session };
}
