import { NextResponse } from 'next/server';
import { verifyAdminPassword } from '@/lib/admin/credentials';
import { ADMIN_SESSION_COOKIE } from '@/lib/admin/config';
import { adminSessionCookieOptions, createAdminSessionToken } from '@/lib/admin/session';

export async function POST(request: Request) {
  try {
    const { email, password } = await request.json();

    if (!email || !password) {
      return NextResponse.json({ error: 'Email and password are required' }, { status: 400 });
    }

    const valid = await verifyAdminPassword(email, password);
    if (!valid) {
      return NextResponse.json(
        {
          error:
            'Invalid email or password.',
        },
        { status: 401 }
      );
    }

    const token = createAdminSessionToken(email.toLowerCase());
    const response = NextResponse.json({ success: true });
    response.cookies.set(ADMIN_SESSION_COOKIE, token, adminSessionCookieOptions());
    return response;
  } catch (error) {
    console.error('Admin login error:', error);
    return NextResponse.json({ error: 'Login failed' }, { status: 500 });
  }
}
