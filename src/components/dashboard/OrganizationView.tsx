'use client';

import { Users, Shield, Building2, BarChart3, ChevronRight } from 'lucide-react';

export default function OrganizationView() {
  const stats = [
    { label: "Active Members", value: "1,284", change: "+12%", icon: <Users size={20} /> },
    { label: "Security Status", value: "Verified", change: "Optimal", icon: <Shield size={20} /> },
    { label: "Sub-units", value: "24", change: "2 pending", icon: <Building2 size={20} /> },
    { label: "Compliance", value: "98%", change: "+3%", icon: <BarChart3 size={20} /> },
  ];

  return (
    <div style={{ maxWidth: '1400px', margin: '0 auto' }}>

      {/* Stats Grid */}
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', 
        gap: 'var(--space-6)',
        marginBottom: 'var(--space-8)'
      }}>
        {stats.map((stat, i) => (
          <div key={i} style={{ 
            backgroundColor: 'white', 
            padding: 'var(--space-4)', 
            borderRadius: '16px', 
            border: '1px solid var(--border)',
            boxShadow: '0 4px 12px rgba(0,0,0,0.03)'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
              <div style={{ padding: '8px', borderRadius: '10px', backgroundColor: 'rgba(0, 168, 120, 0.08)', color: 'var(--accent)' }}>
                {stat.icon}
              </div>
              <span style={{ fontSize: '12px', fontWeight: 600, color: '#00A878' }}>{stat.change}</span>
            </div>
            <div style={{ fontSize: '24px', fontWeight: 800, color: 'var(--text-primary)' }}>{stat.value}</div>
            <div style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>{stat.label}</div>
          </div>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 'var(--space-6)' }}>
        {/* Team Activity */}
        <div style={{ backgroundColor: 'white', borderRadius: '16px', border: '1px solid var(--border)', overflow: 'hidden' }}>
          <div style={{ padding: 'var(--space-4)', borderBottom: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h3 style={{ margin: 0, fontSize: '16px', fontWeight: 700 }}>Institutional Activity</h3>
            <button style={{ fontSize: '13px', color: 'var(--primary)', background: 'none', border: 'none', fontWeight: 600, cursor: 'pointer' }}>View All</button>
          </div>
          <div style={{ padding: 'var(--space-2)' }}>
            {[
              { unit: "Engineering Dept", action: "Updated security protocols", time: "10 mins ago", status: "Completed" },
              { unit: "Human Resources", action: "New policy rollout initialized", time: "1 hour ago", status: "In Progress" },
              { unit: "Legal Services", action: "Compliance audit submitted", time: "4 hours ago", status: "Pending" },
              { unit: "Global Operations", action: "System maintenance scheduled", time: "Yesterday", status: "Scheduled" }
            ].map((item, i) => (
              <div key={i} style={{ 
                padding: '12px 16px', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'space-between',
                borderBottom: i === 3 ? 'none' : '1px solid var(--background)'
              }}>
                <div>
                  <div style={{ fontSize: '14px', fontWeight: 600 }}>{item.unit}</div>
                  <div style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>{item.action}</div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontSize: '12px', fontWeight: 500 }}>{item.status}</div>
                  <div style={{ fontSize: '11px', color: 'var(--text-secondary)' }}>{item.time}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div style={{ backgroundColor: 'white', borderRadius: '16px', border: '1px solid var(--border)', padding: 'var(--space-4)' }}>
          <h3 style={{ margin: '0 0 16px 0', fontSize: '16px', fontWeight: 700 }}>Admin Actions</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {['Invite New Members', 'Modify Permissions', 'System Configuration', 'Export Audit Logs'].map((action, i) => (
              <button key={i} style={{ 
                width: '100%', 
                padding: '12px', 
                borderRadius: '10px', 
                border: '1px solid var(--border)',
                backgroundColor: 'var(--background)',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                cursor: 'pointer',
                transition: 'all 0.2s'
              }}
              onMouseEnter={(e) => e.currentTarget.style.borderColor = 'var(--accent)'}
              onMouseLeave={(e) => e.currentTarget.style.borderColor = 'var(--border)'}
              >
                <span style={{ fontSize: '13px', fontWeight: 500 }}>{action}</span>
                <ChevronRight size={16} color="var(--text-secondary)" />
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
