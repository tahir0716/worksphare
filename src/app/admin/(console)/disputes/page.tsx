'use client';

import { useEffect, useState } from 'react';

type Dispute = {
  id: string;
  partyName: string;
  contractPrice: string;
  contractTerms: string;
  status: 'pending' | 'resolved_released' | 'resolved_refunded';
  aiVerdict: {
    verdict: 'RELEASE_FUNDS' | 'REFUND_EMPLOYER';
    reasoning: string[];
    confidence: number;
  } | null;
  createdAt: string;
};

export default function AdminDisputesPage() {
  const [disputes, setDisputes] = useState<Dispute[]>([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const loadDisputes = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/admin/disputes', { credentials: 'same-origin' });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to load');
      setDisputes(data.disputes || []);
    } catch (err) {
      setMessage(err instanceof Error ? err.message : 'Failed to load disputes');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDisputes();
  }, []);

  const handleAction = async (disputeId: string, action: 'endorse' | 'release' | 'refund') => {
    const res = await fetch('/api/admin/disputes', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'same-origin',
      body: JSON.stringify({ disputeId, action }),
    });
    const data = await res.json();
    if (!res.ok) {
      setMessage(data.error || 'Action failed');
      return;
    }
    setMessage(action === 'endorse' ? 'AI verdict endorsed' : `Funds ${action === 'release' ? 'released' : 'refunded'}`);
    loadDisputes();
  };

  return (
    <div>
      <h1>Disputes</h1>
      <p style={{ color: 'var(--text-secondary)', marginBottom: 'var(--space-4)' }}>
        Escrow disputes raised from messaging. Gemini audits logs and files; admins endorse the verdict.
      </p>

      {message && (
        <div className={message.includes('Failed') ? 'admin-error' : 'admin-success'} style={{ marginBottom: '12px' }}>
          {message}
        </div>
      )}

      {loading ? (
        <p>Loading disputes...</p>
      ) : disputes.length === 0 ? (
        <div className="card">
          <p style={{ color: 'var(--text-secondary)', margin: 0 }}>
            No disputes yet. From Messages: accept an offer, professional submits deliverables, then the employer clicks Raise Dispute. Endorse verdicts here as platform admin.
          </p>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
          {disputes.map((dispute) => (
            <div key={dispute.id} className="card" style={{ borderLeft: '4px solid #7c3aed' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: '12px', flexWrap: 'wrap' }}>
                <div>
                  <h3 style={{ marginBottom: '4px' }}>{dispute.partyName}</h3>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '14px', fontStyle: 'italic' }}>
                    &ldquo;{dispute.contractTerms}&rdquo;
                  </p>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontWeight: 800, color: 'var(--primary)' }}>{dispute.contractPrice}</div>
                  <span className="admin-badge">{dispute.status.replace('_', ' ')}</span>
                </div>
              </div>

              {dispute.aiVerdict && (
                <div className="admin-dispute-verdict" style={{ marginTop: '12px' }}>
                  <span>AI Verdict</span>
                  <strong>{dispute.aiVerdict.verdict.replace('_', ' ')}</strong>
                  <span>{dispute.aiVerdict.confidence}% confidence</span>
                </div>
              )}

              {expandedId === dispute.id && dispute.aiVerdict && (
                <ul style={{ margin: '12px 0 0', paddingLeft: '18px', color: 'var(--text-secondary)', fontSize: '13px', lineHeight: 1.6 }}>
                  {dispute.aiVerdict.reasoning.map((r, i) => (
                    <li key={i}>{r}</li>
                  ))}
                </ul>
              )}

              <div style={{ display: 'flex', gap: '8px', marginTop: '16px', flexWrap: 'wrap' }}>
                <button
                  type="button"
                  className="btn btn-secondary"
                  style={{ height: '36px', fontSize: '13px' }}
                  onClick={() => setExpandedId(expandedId === dispute.id ? null : dispute.id)}
                >
                  {expandedId === dispute.id ? 'Hide analysis' : 'View analysis'}
                </button>
                {dispute.status === 'pending' && (
                  <>
                    <button
                      type="button"
                      className="btn btn-primary"
                      style={{ height: '36px', fontSize: '13px', backgroundColor: '#7c3aed' }}
                      onClick={() => handleAction(dispute.id, 'endorse')}
                    >
                      Endorse AI Verdict
                    </button>
                    <button
                      type="button"
                      className="btn btn-secondary"
                      style={{ height: '36px', fontSize: '13px' }}
                      onClick={() => handleAction(dispute.id, 'release')}
                    >
                      Release to Professional
                    </button>
                    <button
                      type="button"
                      className="btn btn-secondary"
                      style={{ height: '36px', fontSize: '13px' }}
                      onClick={() => handleAction(dispute.id, 'refund')}
                    >
                      Refund Employer
                    </button>
                  </>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
