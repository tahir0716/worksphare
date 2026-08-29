'use client';

import { Suspense, useState } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { Globe } from 'lucide-react';

function ResetPasswordForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const token = searchParams.get('token') || '';

  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setMessage('');

    try {
      const res = await fetch('/api/admin/auth/reset-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token, password, confirmPassword }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Reset failed');
      setMessage('Password updated successfully. Redirecting to login...');
      setTimeout(() => router.push('/login'), 2000);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Reset failed');
    } finally {
      setLoading(false);
    }
  };

  if (!token) {
    return (
      <div className="admin-error">
        Invalid reset link. Request a new one from the forgot password page.
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
      {error && <div className="admin-error">{error}</div>}
      {message && <div className="admin-success">{message}</div>}

      <div className="input-group">
        <label className="input-label" htmlFor="new-password">New password</label>
        <input
          id="new-password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          minLength={8}
        />
      </div>

      <div className="input-group">
        <label className="input-label" htmlFor="confirm-password">Confirm password</label>
        <input
          id="confirm-password"
          type="password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          required
          minLength={8}
        />
      </div>

      <button type="submit" className="btn btn-primary" disabled={loading}>
        {loading ? 'Updating...' : 'Update password'}
      </button>
    </form>
  );
}

export default function AdminResetPasswordPage() {
  return (
    <main className="admin-auth-page">
      <div className="admin-auth-card card">
        <div style={{ textAlign: 'center', marginBottom: 'var(--space-4)' }}>
          <Globe size={28} color="var(--accent)" />
          <h2 style={{ marginTop: '8px' }}>Set New Admin Password</h2>
        </div>

        <Suspense fallback={<p>Loading...</p>}>
          <ResetPasswordForm />
        </Suspense>

        <p style={{ textAlign: 'center', marginTop: 'var(--space-3)', fontSize: '14px' }}>
          <Link href="/login">Back to sign in</Link>
        </p>
      </div>
    </main>
  );
}
