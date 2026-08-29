import { Resend } from 'resend';

let resendClient: Resend | null = null;

function getResend() {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) return null;
  if (!resendClient) {
    resendClient = new Resend(apiKey);
  }
  return resendClient;
}

export const sendEmail = async (to: string, subject: string, html: string) => {
  if (!process.env.RESEND_API_KEY) {
    console.warn('RESEND_API_KEY not set — email not sent:', subject, 'to', to);
    return { ok: false as const, error: 'Email service not configured' };
  }

  const resend = getResend();
  if (!resend) {
    return { ok: false as const, error: 'Email service not configured' };
  }

  try {
    await resend.emails.send({
      from: 'WorkSphere <notifications@worksphere.com>',
      to,
      subject,
      html,
    });
    return { ok: true as const };
  } catch (error) {
    console.error('Email sending error:', error);
    return { ok: false as const, error: 'Failed to send email' };
  }
};
