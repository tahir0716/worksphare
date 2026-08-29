export const ADMIN_SESSION_COOKIE = 'worksphere_admin_session';
export const ADMIN_RESET_COOKIE = 'worksphere_admin_reset';

export function getAdminConfig() {
  return {
    email: process.env.ADMIN_EMAIL || 'admin@worksphere.com',
    password: process.env.ADMIN_PASSWORD || 'Gift@00716',
    recoveryEmail: process.env.ADMIN_RECOVERY_EMAIL || 'rafiquetahir732@gmail.com',
    sessionSecret:
      process.env.ADMIN_SESSION_SECRET ||
      process.env.SUPABASE_SERVICE_ROLE_KEY ||
      'worksphere-admin-dev-secret-change-in-production',
    siteUrl: process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000',
  };
}
