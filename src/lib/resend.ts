import { Resend } from 'resend';

export const resend = new Resend(process.env.RESEND_API_KEY);

export const sendEmail = async (to: string, subject: string, html: string) => {
  try {
    await resend.emails.send({
      from: 'WorkSphere <notifications@worksphere.com>',
      to,
      subject,
      html,
    });
  } catch (error) {
    console.error('Email sending error:', error);
  }
};
