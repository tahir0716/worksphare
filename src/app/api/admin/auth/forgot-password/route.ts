import { NextResponse } from 'next/server';
import { getAdminConfig } from '@/lib/admin/config';
import { getAdminEmail, getAdminRecoveryEmail } from '@/lib/admin/credentials';
import { createResetToken } from '@/lib/admin/session';
import { sendEmail } from '@/lib/resend';

export async function POST(request: Request) {
  try {
    const { email } = await request.json();
    const adminEmail = await getAdminEmail();
    const recoveryEmail = await getAdminRecoveryEmail();
    const { siteUrl } = getAdminConfig();

    if (!email || email.toLowerCase() !== adminEmail) {
      return NextResponse.json({
        success: true,
        message: 'If the admin account exists, a reset link was sent to the recovery email.',
      });
    }

    const token = createResetToken(adminEmail, 60 * 60);
    const resetUrl = `${siteUrl}/admin/reset-password?token=${encodeURIComponent(token)}`;

    const emailResult = await sendEmail(
      recoveryEmail,
      'WorkSphere Admin Password Reset',
      `
        <div style="font-family: Inter, sans-serif; max-width: 560px; margin: 0 auto;">
          <h2 style="color: #0D4C7A;">WorkSphere Admin Password Reset</h2>
          <p>A password reset was requested for the platform admin account (<strong>${adminEmail}</strong>).</p>
          <p>This link was sent only to the registered recovery email.</p>
          <p style="margin: 24px 0;">
            <a href="${resetUrl}" style="background:#0D4C7A;color:#fff;padding:12px 20px;border-radius:8px;text-decoration:none;font-weight:600;">
              Reset Admin Password
            </a>
          </p>
          <p style="color:#6B7280;font-size:14px;">This link expires in 1 hour. If you did not request this, ignore this email.</p>
        </div>
      `
    );

    if (!emailResult.ok) {
      return NextResponse.json(
        { error: emailResult.error || 'Unable to send recovery email. Check RESEND_API_KEY.' },
        { status: 503 }
      );
    }

    return NextResponse.json({
      success: true,
      message: 'Password reset instructions were sent to the recovery email.',
    });
  } catch (error) {
    console.error('Admin forgot password error:', error);
    return NextResponse.json({ error: 'Unable to process password reset' }, { status: 500 });
  }
}
