'use client';

import { Microscope, Database, FileText, TrendingUp, Search } from 'lucide-react';

export default function ResearcherView() {
  const metrics = [
    { label: "Data Points", value: "4.2M", icon: <Database size={18} /> },
    { label: "Active Studies", value: "12", icon: <Microscope size={18} /> },
    { label: "Publications", value: "38", icon: <FileText size={18} /> },
    { label: "Impact Factor", value: "8.4", icon: <TrendingUp size={18} /> },
  ];

  return (
    <div style={{ maxWidth: '1400px', margin: '0 auto' }}>

      {/* Metric Cards */}
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(4, 1fr)', 
        gap: 'var(--space-6)',
        marginBottom: 'var(--space-8)'
      }}>
        {metrics.map((m, i) => (
          <div key={i} style={{ 
            backgroundColor: 'white', 
            padding: 'var(--space-4)', 
            borderRadius: '16px', 
            border: '1px solid var(--border)',
            display: 'flex',
            alignItems: 'center',
            gap: '16px'
          }}>
            <div style={{ 
              width: '40px', 
              height: '40px', 
              borderRadius: '10px', 
              backgroundColor: 'rgba(13, 76, 122, 0.05)', 
              color: 'var(--primary)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              {m.icon}
            </div>
            <div>
              <div style={{ fontSize: '20px', fontWeight: 800 }}>{m.value}</div>
              <div style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>{m.label}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Main Research Content */}
      <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: 'var(--space-6)' }}>
        <div style={{ backgroundColor: 'white', borderRadius: '20px', border: '1px solid var(--border)', padding: 'var(--space-6)' }}>
          <h3 style={{ fontSize: '18px', fontWeight: 700, marginBottom: '20px' }}>Active Scholarly Projects</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {[
              { title: "Gig Economy Socio-Economic Impact", progress: 75, date: "Due June 15" },
              { title: "Remote Work Psychological Patterns", progress: 40, date: "Due July 22" },
              { title: "Blockchain Trust Architecture in Freelancing", progress: 90, date: "In Peer Review" }
            ].map((p, i) => (
              <div key={i} style={{ padding: '16px', borderRadius: '12px', backgroundColor: 'var(--background)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
                  <span style={{ fontWeight: 600, fontSize: '14px' }}>{p.title}</span>
                  <span style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>{p.date}</span>
                </div>
                <div style={{ width: '100%', height: '6px', backgroundColor: 'rgba(0,0,0,0.05)', borderRadius: '3px', overflow: 'hidden' }}>
                  <div style={{ width: `${p.progress}%`, height: '100%', backgroundColor: 'var(--accent)' }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
          <div style={{ backgroundColor: 'white', borderRadius: '20px', border: '1px solid var(--border)', padding: 'var(--space-5)' }}>
            <h3 style={{ fontSize: '16px', fontWeight: 700, marginBottom: '16px' }}>Latest Datasets</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {['Global Talent Distribution Q1', 'Freelance Wage Volatility', 'Industry Verification Rates'].map((d, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '13px', color: 'var(--text-primary)' }}>
                  <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: 'var(--primary)' }} />
                  {d}
                  <span style={{ marginLeft: 'auto', color: 'var(--accent)', fontWeight: 600 }}>Download</span>
                </div>
              ))}
            </div>
          </div>

          <div style={{ backgroundColor: 'white', borderRadius: '20px', border: '1px solid var(--border)', padding: 'var(--space-5)', backgroundImage: 'linear-gradient(135deg, rgba(0, 168, 120, 0.05), transparent)' }}>
            <h3 style={{ fontSize: '16px', fontWeight: 700, marginBottom: '8px' }}>Ecosystem Trends</h3>
            <p style={{ fontSize: '13px', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
              Market demand for specialized UI/UX researchers has increased by 24% in the last 30 days.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
