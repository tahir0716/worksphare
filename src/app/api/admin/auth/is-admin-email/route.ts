import { NextResponse } from 'next/server';
import { getAdminConfig } from '@/lib/admin/config';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const email = searchParams.get('email')?.trim().toLowerCase();

  if (!email) {
    return NextResponse.json({ isAdmin: false });
  }

  const config = getAdminConfig();
  return NextResponse.json({ isAdmin: email === config.email.toLowerCase() });
}
