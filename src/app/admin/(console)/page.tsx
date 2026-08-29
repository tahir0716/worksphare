'use client';

import { useEffect, useState } from 'react';
import { Users, Briefcase, CreditCard, Shield, Scale } from 'lucide-react';

type Stats = {
  totalUsers: number;
  totalJobs: number;
  subscribedUsers: number;
  openDisputes: number;
  pendingVerifications: number;
};

export default function AdminOverviewPage() {
  const [stats, setStats] = useState<Stats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/admin/stats')
      .then((res) => res.json())
      .then((data) => setStats(data))
      .finally(() => setLoading(false));
  }, []);

  const cards = [
    { label: 'Total Users', value: stats?.totalUsers ?? 0, icon: Users, color: '#0D4C7A' },
    { label: 'Job Listings', value: stats?.totalJobs ?? 0, icon: Briefcase, color: '#00A878' },
    { label: 'Premium Subscribers', value: stats?.subscribedUsers ?? 0, icon: CreditCard, color: '#F59E0B' },
    { label: 'Pending Verifications', value: stats?.pendingVerifications ?? 0, icon: Shield, color: '#7c3aed' },
    { label: 'Open Disputes', value: stats?.openDisputes ?? 0, icon: Scale, color: '#ef4444' },
  ];

  return (
    <div>
      <h1 style={{ marginBottom: '8px' }}>Platform Overview</h1>
      <p style={{ color: 'var(--text-secondary)', marginBottom: 'var(--space-4)' }}>
        Monitor and control WorkSphere marketplace operations.
      </p>

      {loading ? (
        <p>Loading stats...</p>
      ) : (
        <div className="admin-stats-grid">
          {cards.map((card) => {
            const Icon = card.icon;
            return (
              <div key={card.label} className="card admin-stat-card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ color: 'var(--text-secondary)', fontWeight: 600, fontSize: '14px' }}>{card.label}</span>
                  <div style={{ backgroundColor: `${card.color}15`, color: card.color, padding: '8px', borderRadius: '8px' }}>
                    <Icon size={18} />
                  </div>
                </div>
                <div style={{ fontSize: '2rem', fontWeight: 800, marginTop: '12px' }}>{card.value}</div>
              </div>
            );
          })}
        </div>
      )}

      <div className="card" style={{ marginTop: 'var(--space-4)' }}>
        <h3>Quick actions</h3>
        <ul style={{ marginTop: '12px', color: 'var(--text-secondary)', lineHeight: 1.8, paddingLeft: '18px' }}>
          <li>Review new user registrations and onboarding status</li>
          <li>Moderate marketplace job and gig listings</li>
          <li>Manage premium subscriptions and billing overrides</li>
          <li>Process identity verification requests</li>
          <li>Resolve escrow disputes escalated from messaging</li>
        </ul>
      </div>
    </div>
  );
}
