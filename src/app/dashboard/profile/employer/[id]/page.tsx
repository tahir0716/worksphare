import React from 'react';

interface PageProps {
  params: { id: string };
}

export default function EmployerPublicProfile({ params }: PageProps) {
  const companyId = params.id;

  return (
    <div style={{ padding: '2rem', backgroundColor: '#fcfbfa', minHeight: '100vh' }}>
      <div style={{ maxWidth: '1000px', margin: '0 auto', backgroundColor: 'white', border: '1px solid #e2e8f0', padding: '1.5rem', borderRadius: '1rem', boxShadow: '0 1px 3px rgba(0,0,0,0.05)' }}>
        <span style={{ 
          fontSize: '12px', 
          fontWeight: 700, 
          color: '#2563eb', 
          backgroundColor: '#eff6ff', 
          padding: '4px 10px', 
          borderRadius: '6px', 
          border: '1px solid #bfdbfe' 
        }}>
          Hiring Organization View
        </span>
        <h1 style={{ fontSize: '1.25rem', fontWeight: 900, color: '#0f172a', marginTop: '1rem' }}>
          Enterprise Hub: {companyId}
        </h1>
        <p style={{ fontSize: '14px', color: '#64748b', marginTop: '4px' }}>
          Displaying business credibility benchmarks, posted active vacancies, and established trust tiers.
        </p>
      </div>
    </div>
  );
}
