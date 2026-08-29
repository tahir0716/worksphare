'use client';

import { useEffect, useState } from 'react';

export default function AdminSettingsPage() {
  const [recoveryEmail, setRecoveryEmail] = useState('rafiquetahir732@gmail.com');

  useEffect(() => {
    fetch('/api/admin/settings')
      .then((res) => res.json())
      .then((data) => {
        if (data.recoveryEmail) setRecoveryEmail(data.recoveryEmail);
      })
      .catch(() => {});
  }, []);

  return (
    <div>
      <h1>Admin Settings</h1>
      <p style={{ color: 'var(--text-secondary)', marginBottom: 'var(--space-4)' }}>
        Platform admin account configuration.
      </p>

      <div className="card" style={{ maxWidth: '560px' }}>
        <h3>Account</h3>
        <div style={{ marginTop: '16px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <div>
            <div className="input-label">Admin login email</div>
            <div style={{ fontWeight: 600 }}>admin@worksphere.com</div>
          </div>
          <div>
            <div className="input-label">Recovery email</div>
            <div style={{ fontWeight: 600 }}>{recoveryEmail}</div>
            <p style={{ fontSize: '13px', color: 'var(--text-secondary)', marginTop: '4px' }}>
              Password reset links are sent only to this address.
            </p>
          </div>
          <div>
            <div className="input-label">Password</div>
            <p style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>
              Use <a href="/admin/forgot-password">Forgot password</a> to reset via recovery email.
            </p>
          </div>
        </div>
      </div>

      <div className="card" style={{ maxWidth: '560px', marginTop: 'var(--space-4)' }}>
        <h3>Platform controls</h3>
        <ul style={{ marginTop: '12px', color: 'var(--text-secondary)', lineHeight: 1.8, paddingLeft: '18px' }}>
          <li>Stripe webhooks handle live subscription sync</li>
          <li>Gemini powers AI assistant and dispute analysis</li>
          <li>User profiles and jobs are stored in Supabase</li>
          <li>Admin credentials are stored securely in server-side storage</li>
        </ul>
      </div>
    </div>
  );
}
