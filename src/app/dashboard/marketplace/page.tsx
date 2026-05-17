'use client';

import { useState } from 'react';
import { useWorkspaceContext } from '@/context/WorkspaceContext';
import JobsStreamContainer from '@/components/marketplace/JobsStreamContainer';
import ProjectsStreamContainer from '@/components/marketplace/ProjectsStreamContainer';
import TopRankedProfilesList from '@/components/talent/TopRankedProfilesList';
import VisualServiceGigsGrid from '@/components/talent/VisualServiceGigsGrid';

export default function MarketplacePage() {
  const { activeRole } = useWorkspaceContext();
  const [marketSegment, setMarketSegment] = useState<'jobs' | 'projects'>('jobs');
  
  const isPremiumSubscriber = true; 
  const isEmployerSide = activeRole === 'employer' || activeRole === 'organization';

  if (isEmployerSide) {
    return (
      <div style={{ padding: '2rem', backgroundColor: '#fcfbfa', minHeight: '100vh' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem', maxWidth: '1400px', margin: '0 auto 2rem' }}>
          <div>
            <h1 style={{ fontSize: '1.5rem', fontWeight: 700, color: '#0f172a', margin: 0 }}>Find Top Ecosystem Talent</h1>
            <p style={{ fontSize: '0.875rem', color: '#64748b', marginTop: '4px' }}>Browse available service gigs and verified specialist portfolios.</p>
          </div>
          {isPremiumSubscriber && (
            <span style={{ 
              backgroundColor: '#f0fdf4', 
              color: '#16a34a', 
              fontSize: '12px', 
              fontWeight: 600, 
              padding: '6px 12px', 
              borderRadius: '20px', 
              border: '1px solid #bbf7d0',
              display: 'flex',
              alignItems: 'center',
              gap: '6px'
            }}>
              ✨ Optimized Smart Matching Active (&gt;90% Accuracy)
            </span>
          )}
        </div>

        <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
          <div style={{ marginBottom: '2.5rem' }}>
            <h2 style={{ fontSize: '1.125rem', fontWeight: 700, color: '#0f172a', marginBottom: '1rem' }}>Elite Professionals & Researchers</h2>
            <TopRankedProfilesList sortCriteria="ecosystem_score_desc" showReputationBadges={true} />
          </div>
          <div>
            <h2 style={{ fontSize: '1.125rem', fontWeight: 700, color: '#0f172a', marginBottom: '1rem' }}>Featured Service Gigs</h2>
            <VisualServiceGigsGrid itemLayout="three_column_grid" showStartingPrices={true} />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={{ padding: '2rem', backgroundColor: '#fcfbfa', minHeight: '100vh' }}>
      <div style={{ marginBottom: '1.5rem', maxWidth: '1400px', margin: '0 auto 1.5rem' }}>
        <h1 style={{ fontSize: '1.5rem', fontWeight: 700, color: '#0f172a' }}>Ecosystem Marketplace</h1>
        <p style={{ fontSize: '0.875rem', color: '#64748b', marginTop: '4px' }}>Bid on specific project contract deadlines or seek full career positions.</p>
      </div>

      <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
        {/* Segment Selection Bar Toggle */}
        <div style={{ display: 'flex', borderBottom: '1px solid #e2e8f0', marginBottom: '1.5rem', gap: '24px' }}>
          <button
            onClick={() => setMarketSegment('jobs')}
            style={{
              paddingBottom: '12px',
              fontSize: '14px',
              fontWeight: 600,
              backgroundColor: 'transparent',
              border: 'none',
              cursor: 'pointer',
              transition: 'all 0.2s',
              borderBottom: marketSegment === 'jobs' ? '2px solid #02416c' : '2px solid transparent',
              color: marketSegment === 'jobs' ? '#02416c' : '#64748b'
            }}
          >
            Vacancies & Jobs
          </button>
          <button
            onClick={() => setMarketSegment('projects')}
            style={{
              paddingBottom: '12px',
              fontSize: '14px',
              fontWeight: 600,
              backgroundColor: 'transparent',
              border: 'none',
              cursor: 'pointer',
              transition: 'all 0.2s',
              borderBottom: marketSegment === 'projects' ? '2px solid #02416c' : '2px solid transparent',
              color: marketSegment === 'projects' ? '#02416c' : '#64748b'
            }}
          >
            Project Tasks & Gigs
          </button>
        </div>

        {/* Render Selected View Feed */}
        {marketSegment === 'jobs' ? (
          <JobsStreamContainer bidFloor={10} />
        ) : (
          <ProjectsStreamContainer bidFloor={10} />
        )}
      </div>
    </div>
  );
}
