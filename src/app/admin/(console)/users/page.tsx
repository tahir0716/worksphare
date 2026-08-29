'use client';

import { useEffect, useState } from 'react';

type UserRow = {
  id: string;
  full_name?: string | null;
  email?: string | null;
  role?: string | null;
  selected_role?: string | null;
  is_subscribed?: boolean;
  onboarding_completed?: boolean;
  level?: number;
  created_at?: string | null;
};

export default function AdminUsersPage() {
  const [users, setUsers] = useState<UserRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');

  const loadUsers = async () => {
    setLoading(true);
    setMessage('');
    try {
      const res = await fetch('/api/admin/users', { credentials: 'same-origin' });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to load users');
      setUsers(data.users || []);
    } catch (err) {
      setMessage(err instanceof Error ? err.message : 'Failed to load users');
      setUsers([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadUsers();
  }, []);

  const toggleSubscription = async (user: UserRow) => {
    const res = await fetch('/api/admin/users', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ userId: user.id, is_subscribed: !user.is_subscribed }),
    });
    const data = await res.json();
    if (!res.ok) {
      setMessage(data.error || 'Update failed');
      return;
    }
      setMessage(data.user?.is_subscribed ? 'Premium granted' : 'Premium revoked');
      loadUsers();
  };

  return (
    <div>
      <h1>Users</h1>
      <p style={{ color: 'var(--text-secondary)', marginBottom: 'var(--space-4)' }}>
        Manage registered platform accounts.
      </p>
      {message && (
        <div
          className={message.includes('Failed') || message.includes('missing') ? 'admin-error' : 'admin-success'}
          style={{ marginBottom: '12px' }}
        >
          {message}
        </div>
      )}

      {loading ? (
        <p>Loading users...</p>
      ) : (
        <div className="admin-table-wrap card" style={{ padding: 0, overflow: 'hidden' }}>
          <table className="admin-table">
            <thead>
              <tr>
                <th>Name / Email</th>
                <th>Role</th>
                <th>Level</th>
                <th>Onboarded</th>
                <th>Premium</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.length === 0 ? (
                <tr><td colSpan={6} style={{ textAlign: 'center', padding: '24px' }}>No users found</td></tr>
              ) : users.map((user) => (
                <tr key={user.id}>
                  <td>{user.full_name || user.email || user.id.slice(0, 8)}</td>
                  <td>{user.selected_role || user.role || '—'}</td>
                  <td>{user.level ?? 1}</td>
                  <td>{user.onboarding_completed ? 'Yes' : 'No'}</td>
                  <td>{user.is_subscribed ? 'Active' : 'Free'}</td>
                  <td>
                    <button type="button" className="btn btn-secondary" style={{ height: '34px', fontSize: '13px' }} onClick={() => toggleSubscription(user)}>
                      {user.is_subscribed ? 'Revoke Premium' : 'Grant Premium'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
