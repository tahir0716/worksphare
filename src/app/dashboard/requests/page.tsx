'use client';

import React from 'react';
import IncomingRequests from '@/components/dashboard/IncomingRequests';
import { useWorkspace } from '@/context/WorkspaceContext';

export default function RequestsPage() {
  const { activeRole } = useWorkspace();

  // Mock data for requests (Privacy-Safe: No BPs or breakdown info)
  const mockRequests = [
    { id: '1', name: 'Sarah Chen', level: 5, role: 'Full Stack Engineer', totalScore: 46.0, avatarColor: '#0D4C7A' },
    { id: '2', name: 'Marcus Aurelius', level: 2, role: 'DevOps Lead', totalScore: 34.2, avatarColor: '#1e293b' },
    { id: '3', name: 'John Doe', level: 3, role: 'UI/UX Designer', totalScore: 25.5, avatarColor: '#02416c' },
  ];

  if (activeRole !== 'employer' && activeRole !== 'organization') {
    return (
      <div style={{ padding: '4rem', textAlign: 'center' }}>
        <h2 style={{ fontSize: '1.5rem', fontWeight: 800, color: '#0f172a' }}>Access Restricted</h2>
        <p style={{ color: '#64748b', marginTop: '1rem' }}>Only Employers and Organizations can manage talent requests.</p>
      </div>
    );
  }

  return (
    <div style={{ padding: '3rem 2rem', backgroundColor: '#fcfbfa', minHeight: '100vh' }}>
      <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
        
        {/* BREADCRUMB / TITLE */}
        <div style={{ marginBottom: '2.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#64748b', fontSize: '12px', fontWeight: 700, textTransform: 'uppercase', marginBottom: '8px' }}>
            <span>Workspace</span>
            <span>/</span>
            <span style={{ color: '#0D4C7A' }}>Talent Requests</span>
          </div>
          <h1 style={{ fontSize: '2rem', fontWeight: 900, color: '#0f172a', margin: 0 }}>Requests Management</h1>
          <p style={{ fontSize: '16px', color: '#64748b', marginTop: '6px' }}>
            Evaluate incoming bids and talent matches based on ecosystem ranking.
          </p>
        </div>

        {/* REQUESTS LIST - Uses the privacy-safe component */}
        <IncomingRequests requests={mockRequests} />

      </div>
    </div>
  );
}
