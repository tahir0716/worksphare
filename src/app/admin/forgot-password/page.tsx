'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Globe } from 'lucide-react';

export default function AdminForgotPasswordPage() {
  const [email, setEmail] = useState('admin@worksphere.com');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setMessage('');

    try {
      const res = await fetch('/api/admin/auth/forgot-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Request failed');
      setMessage(data.message || 'If the account exists, recovery instructions were sent.');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Request failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="admin-auth-page">
      <div className="admin-auth-card card">
        <div style={{ textAlign: 'center', marginBottom: 'var(--space-4)' }}>
          <Globe size={28} color="var(--accent)" />
          <h2 style={{ marginTop: '8px' }}>Reset Admin Password</h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>
            Enter the admin email. A reset link is sent only to the registered recovery email.
          </p>
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
          {error && <div className="admin-error">{error}</div>}
          {message && <div className="admin-success">{message}</div>}

          <div className="input-group">
            <label className="input-label" htmlFor="admin-email">Admin email</label>
            <input
              id="admin-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="btn btn-primary" disabled={loading}>
            {loading ? 'Sending...' : 'Send reset link'}
          </button>
        </form>

        <p style={{ textAlign: 'center', marginTop: 'var(--space-3)', fontSize: '14px' }}>
          <Link href="/login">Back to sign in</Link>
        </p>
      </div>
    </main>
  );
}
