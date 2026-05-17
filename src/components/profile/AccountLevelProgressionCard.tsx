import React from 'react';

export interface ProfileProgression {
  currentLevel: number;
  monthsAtCurrentLevel: number;
  historicalRating: number;
  onTimeCompletionPercentage: number;
  projectsCompletedInPeriod: number;
}

export function AccountLevelProgressionCard({ progression }: { progression: ProfileProgression }) {
  const isEligible = 
    progression.monthsAtCurrentLevel >= 6 && 
    progression.historicalRating >= 4.8 && 
    progression.onTimeCompletionPercentage >= 98 && 
    progression.projectsCompletedInPeriod >= 50;

  return (
    <div style={{ backgroundColor: 'white', border: '1px solid #e2e8f0', padding: '24px', borderRadius: '12px', boxShadow: '0 1px 3px rgba(0,0,0,0.05)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <div>
          <h3 style={{ fontSize: '12px', fontWeight: 700, color: '#0f172a', textTransform: 'uppercase', letterSpacing: '0.05em', margin: '0 0 4px 0' }}>Account Level Status</h3>
          <p style={{ fontSize: '24px', fontWeight: 900, color: '#02416c', margin: 0 }}>Level {progression.currentLevel} <span style={{ fontSize: '14px', fontWeight: 400, color: '#64748b' }}>/ 10</span></p>
        </div>
        <span style={{ 
          padding: '4px 12px', 
          borderRadius: '20px', 
          fontSize: '12px', 
          fontWeight: 700,
          backgroundColor: isEligible ? '#f0fdf4' : '#f8fafc',
          color: isEligible ? '#16a34a' : '#64748b',
          border: isEligible ? '1px solid #bbf7d0' : '1px solid #e2e8f0'
        }}>
          {isEligible ? '✨ Upgrade Eligible' : '⏱️ Tier Locked'}
        </span>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        {/* Metric 1: Time Window Counter Requirement */}
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', fontWeight: 600, marginBottom: '6px' }}>
            <span style={{ color: '#64748b' }}>Evaluation Period Progress</span>
            <span style={{ color: progression.monthsAtCurrentLevel >= 6 ? "#16a34a" : "#0f172a" }}>
              {progression.monthsAtCurrentLevel} / 6 Months
            </span>
          </div>
          <div style={{ width: '100%', backgroundColor: '#f1f5f9', height: '8px', borderRadius: '10px', overflow: 'hidden' }}>
            <div style={{ 
              backgroundColor: '#02416c', 
              height: '100%', 
              transition: 'all 0.5s ease-out',
              width: `${Math.min(100, (progression.monthsAtCurrentLevel / 6) * 100)}%` 
            }} />
          </div>
        </div>

        {/* Metric 2: Project Workload Milestone Volume Requirement */}
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', fontWeight: 600, marginBottom: '6px' }}>
            <span style={{ color: '#64748b' }}>Target Volume Threshold</span>
            <span style={{ color: progression.projectsCompletedInPeriod >= 50 ? "#16a34a" : "#0f172a" }}>
              {progression.projectsCompletedInPeriod} / 50 Projects Done
            </span>
          </div>
          <div style={{ width: '100%', backgroundColor: '#f1f5f9', height: '8px', borderRadius: '10px', overflow: 'hidden' }}>
            <div style={{ 
              backgroundColor: '#10b981', 
              height: '100%', 
              transition: 'all 0.5s ease-out',
              width: `${Math.min(100, (progression.projectsCompletedInPeriod / 50) * 100)}%` 
            }} />
          </div>
        </div>

        {/* Metric 3: Historical Profile Rating Status Badge Grid Row */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', paddingTop: '8px' }}>
          <div style={{ backgroundColor: '#f8fafc', padding: '12px', borderRadius: '8px', border: '1px solid #e2e8f0' }}>
            <p style={{ fontSize: '10px', textTransform: 'uppercase', fontWeight: 700, color: '#94a3b8', margin: '0 0 4px 0' }}>Review Rating</p>
            <p style={{ fontSize: '16px', fontWeight: 700, margin: 0, color: progression.historicalRating >= 4.8 ? '#16a34a' : '#ef4444' }}>
              {progression.historicalRating.toFixed(2)} / 5.0
            </p>
            <span style={{ fontSize: '10px', color: '#94a3b8' }}>Min req: 4.8</span>
          </div>

          <div style={{ backgroundColor: '#f8fafc', padding: '12px', borderRadius: '8px', border: '1px solid #e2e8f0' }}>
            <p style={{ fontSize: '10px', textTransform: 'uppercase', fontWeight: 700, color: '#94a3b8', margin: '0 0 4px 0' }}>On-Time Delivery</p>
            <p style={{ fontSize: '16px', fontWeight: 700, margin: 0, color: progression.onTimeCompletionPercentage >= 98 ? '#16a34a' : '#ef4444' }}>
              {progression.onTimeCompletionPercentage}%
            </p>
            <span style={{ fontSize: '10px', color: '#94a3b8' }}>Min req: 98%</span>
          </div>
        </div>
      </div>
    </div>
  );
}
