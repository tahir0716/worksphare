import { NextResponse } from 'next/server';
import { getAdminEmail, updateAdminPassword } from '@/lib/admin/credentials';
import { verifyResetToken } from '@/lib/admin/session';

export async function POST(request: Request) {
  try {
    const { token, password, confirmPassword } = await request.json();

    if (!token || !password || !confirmPassword) {
      return NextResponse.json({ error: 'All fields are required' }, { status: 400 });
    }

    if (password !== confirmPassword) {
      return NextResponse.json({ error: 'Passwords do not match' }, { status: 400 });
    }

    if (password.length < 8) {
      return NextResponse.json({ error: 'Password must be at least 8 characters' }, { status: 400 });
    }

    const payload = verifyResetToken(token);
    const adminEmail = await getAdminEmail();

    if (!payload || payload.email !== adminEmail) {
      return NextResponse.json({ error: 'Invalid or expired reset link' }, { status: 400 });
    }

    await updateAdminPassword(password);
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Admin reset password error:', error);
    return NextResponse.json({ error: 'Unable to reset password' }, { status: 500 });
  }
}
