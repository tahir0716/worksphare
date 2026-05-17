'use client';

import { useState } from 'react';
import { ChevronRight, Clock, CheckCircle2, AlertCircle } from 'lucide-react';

type Offer = {
  id: string;
  projectTitle: string;
  clientName: string;
  offeredValue: string;
  status: 'pending' | 'shortlisted' | 'contract_issued';
  submittedAt: string;
};

export default function OffersPage() {
  const [outboundProposals] = useState<Offer[]>([
    {
      id: "1",
      projectTitle: "Global Ecosystem Consulting",
      clientName: "WorldBank Tech",
      offeredValue: "$4,200",
      status: "contract_issued",
      submittedAt: "2 days ago"
    },
    {
      id: "2",
      projectTitle: "AI Scaling Architecture",
      clientName: "CloudScale AI",
      offeredValue: "$3,500",
      status: "shortlisted",
      submittedAt: "5h ago"
    },
    {
      id: "3",
      projectTitle: "FinTech UI Redesign",
      clientName: "NeoBank",
      offeredValue: "$85/hr",
      status: "pending",
      submittedAt: "1d ago"
    }
  ]);

  const getStatusBadge = (status: Offer['status']) => {
    switch (status) {
      case 'contract_issued':
        return (
          <span style={{ backgroundColor: '#dcfce7', color: '#15803d', padding: '4px 10px', borderRadius: '20px', fontSize: '11px', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '4px' }}>
            <CheckCircle2 size={12} /> Contract Issued
          </span>
        );
      case 'shortlisted':
        return (
          <span style={{ backgroundColor: '#e0f2fe', color: '#0369a1', padding: '4px 10px', borderRadius: '20px', fontSize: '11px', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '4px' }}>
            <AlertCircle size={12} /> Shortlisted / Highest Rank
          </span>
        );
      case 'pending':
      default:
        return (
          <span style={{ backgroundColor: '#f1f5f9', color: '#64748b', padding: '4px 10px', borderRadius: '20px', fontSize: '11px', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '4px' }}>
            <Clock size={12} /> Pending Evaluation
          </span>
        );
    }
  };

  return (
    <div style={{ padding: 'var(--space-6)', backgroundColor: '#fcfbfa', minHeight: '100vh' }}>
      <header style={{ marginBottom: 'var(--space-6)' }}>
        <h1 style={{ fontSize: '1.75rem', fontWeight: 700, color: '#0f172a', marginBottom: '8px' }}>
          Offers & Proposals Tracking
        </h1>
        <p style={{ color: '#64748b' }}>Monitor the real-time lifecycle of your submitted bids and incoming contracts.</p>
      </header>

      <div style={{ maxWidth: '1000px' }}>
        {outboundProposals.map((offer) => (
          <div key={offer.id} style={{ 
            backgroundColor: 'white', 
            borderRadius: '16px', 
            border: '1px solid #e2e8f0', 
            padding: 'var(--space-4)', 
            marginBottom: 'var(--space-3)',
            boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.03)',
            cursor: 'pointer',
            transition: 'transform 0.2s'
          }}
          onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-2px)'}
          onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div>
                <div style={{ fontSize: '12px', color: '#64748b', marginBottom: '4px' }}>{offer.clientName}</div>
                <h3 style={{ fontSize: '16px', fontWeight: 700, color: '#0f172a', margin: 0 }}>{offer.projectTitle}</h3>
                <div style={{ fontSize: '14px', fontWeight: 600, color: '#10b981', marginTop: '4px' }}>{offer.offeredValue}</div>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '8px' }}>
                {getStatusBadge(offer.status)}
                <div style={{ fontSize: '11px', color: '#94a3b8' }}>Submitted {offer.submittedAt}</div>
              </div>
            </div>
            
            <div style={{ 
              marginTop: '16px', 
              paddingTop: '16px', 
              borderTop: '1px solid #f1f5f9', 
              display: 'flex', 
              justifyContent: 'space-between',
              alignItems: 'center'
            }}>
              <div style={{ fontSize: '11px', color: '#94a3b8' }}>
                Ref ID: #WS-{offer.id}0924
              </div>
              <button style={{ 
                fontSize: '12px', 
                fontWeight: 600, 
                color: '#02416c', 
                background: 'none', 
                border: 'none', 
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '4px'
              }}>
                View Full Terms & Timeline <ChevronRight size={14} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
