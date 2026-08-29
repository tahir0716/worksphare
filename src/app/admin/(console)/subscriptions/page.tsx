'use client';

import { useEffect, useState } from 'react';

type UserRow = {
  id: string;
  full_name?: string;
  role?: string;
  is_subscribed?: boolean;
};

export default function AdminSubscriptionsPage() {
  const [users, setUsers] = useState<UserRow[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/admin/users')
      .then((res) => res.json())
      .then((data) => {
        const all = data.users || [];
        setUsers(all.filter((u: UserRow) => u.is_subscribed));
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <div>
      <h1>Subscriptions</h1>
      <p style={{ color: 'var(--text-secondary)', marginBottom: 'var(--space-4)' }}>
        View premium subscribers. Stripe webhooks sync subscription status automatically.
      </p>

      {loading ? (
        <p>Loading subscribers...</p>
      ) : (
        <div className="admin-table-wrap card" style={{ padding: 0, overflow: 'hidden' }}>
          <table className="admin-table">
            <thead>
              <tr>
                <th>User</th>
                <th>Role</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {users.length === 0 ? (
                <tr><td colSpan={3} style={{ textAlign: 'center', padding: '24px' }}>No active subscribers</td></tr>
              ) : users.map((user) => (
                <tr key={user.id}>
                  <td>{user.full_name || user.id.slice(0, 8)}</td>
                  <td>{user.role || '—'}</td>
                  <td><span className="admin-badge admin-badge-success">Premium Active</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
