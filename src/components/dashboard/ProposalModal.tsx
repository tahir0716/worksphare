'use client';

import React, { useState } from 'react';
import { FileText, Send, X } from 'lucide-react';

interface ProposalModalProps {
  onClose: () => void;
  onSend: (scope: string, timeline: string, budget: string) => void;
  recipientName: string;
}

export default function ProposalModal({ onClose, onSend, recipientName }: ProposalModalProps) {
  const [scope, setScope] = useState(
    'UX/UI design for FinTech mobile app — research, wireframes, high-fidelity screens, and handoff documentation.'
  );
  const [timeline, setTimeline] = useState('2 weeks');
  const [budget, setBudget] = useState('3500');

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        backgroundColor: 'rgba(15, 23, 42, 0.6)',
        backdropFilter: 'blur(4px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 2000,
        padding: '1rem',
      }}
    >
      <div
        style={{
          backgroundColor: 'white',
          width: '100%',
          maxWidth: '500px',
          borderRadius: '24px',
          boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            padding: '1.5rem',
            borderBottom: '1px solid #f1f5f9',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <div>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 900, color: '#0f172a', margin: 0 }}>Send Proposal</h2>
            <p style={{ fontSize: '12px', color: '#64748b', margin: '4px 0 0 0' }}>
              Pitch your scope to {recipientName} — formal escrow offers come from employers
            </p>
          </div>
          <button onClick={onClose} type="button" style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#94a3b8' }}>
            <X size={20} />
          </button>
        </div>

        <div style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          <div>
            <label style={{ fontSize: '14px', fontWeight: 700, color: '#475569', display: 'block', marginBottom: '8px' }}>
              Proposed Budget ($ USD)
            </label>
            <input
              type="number"
              value={budget}
              onChange={(e) => setBudget(e.target.value)}
              style={{
                width: '100%',
                padding: '12px',
                fontSize: '1.125rem',
                fontWeight: 700,
                borderRadius: '12px',
                border: '2px solid #e2e8f0',
                outline: 'none',
              }}
            />
          </div>

          <div>
            <label style={{ fontSize: '14px', fontWeight: 700, color: '#475569', display: 'block', marginBottom: '8px' }}>
              Scope & Deliverables
            </label>
            <textarea
              value={scope}
              onChange={(e) => setScope(e.target.value)}
              rows={4}
              style={{
                width: '100%',
                padding: '12px',
                fontSize: '14px',
                borderRadius: '12px',
                border: '1px solid #e2e8f0',
                outline: 'none',
                resize: 'none',
                fontFamily: 'inherit',
              }}
            />
          </div>

          <div>
            <label style={{ fontSize: '14px', fontWeight: 700, color: '#475569', display: 'block', marginBottom: '8px' }}>
              Estimated Timeline
            </label>
            <input
              type="text"
              value={timeline}
              onChange={(e) => setTimeline(e.target.value)}
              placeholder="e.g. 2 weeks"
              style={{
                width: '100%',
                padding: '12px',
                fontSize: '14px',
                borderRadius: '12px',
                border: '1px solid #e2e8f0',
                outline: 'none',
              }}
            />
          </div>

          <div
            style={{
              backgroundColor: '#f0fdf4',
              border: '1px solid #bbf7d0',
              padding: '1rem',
              borderRadius: '12px',
              display: 'flex',
              gap: '12px',
            }}
          >
            <FileText size={22} color="#16a34a" style={{ flexShrink: 0 }} />
            <p style={{ fontSize: '12px', color: '#166534', margin: 0, lineHeight: 1.45 }}>
              Proposals are non-binding pitches. If {recipientName} wants to hire you, they will send a{' '}
              <strong>Formal Offer</strong> with WorkSphere escrow protection.
            </p>
          </div>
        </div>

        <div
          style={{
            padding: '1.25rem 1.5rem',
            backgroundColor: '#f8fafc',
            borderTop: '1px solid #f1f5f9',
            display: 'flex',
            justifyContent: 'flex-end',
            gap: '1rem',
          }}
        >
          <button onClick={onClose} type="button" style={{ background: 'none', border: 'none', fontSize: '14px', fontWeight: 600, color: '#64748b', cursor: 'pointer' }}>
            Cancel
          </button>
          <button
            type="button"
            onClick={() => onSend(scope, timeline, budget)}
            style={{
              backgroundColor: '#059669',
              color: 'white',
              padding: '10px 24px',
              borderRadius: '10px',
              border: 'none',
              fontWeight: 700,
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              cursor: 'pointer',
            }}
          >
            Send Proposal <Send size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}
