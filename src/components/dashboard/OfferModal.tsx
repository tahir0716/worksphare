'use client';

import React, { useState } from 'react';
import { DollarSign, ShieldCheck, Send, X, AlertCircle } from 'lucide-react';

interface OfferModalProps {
  onClose: () => void;
  onSend: (price: string, terms: string) => void;
  recipientName: string;
}

export default function OfferModal({ onClose, onSend, recipientName }: OfferModalProps) {
  const [price, setPrice] = useState('500');
  const [terms, setTerms] = useState(`Project: UI Overhaul\nTimeline: 2 weeks\nDeliverables: High-fidelity Figma prototypes and design system documentation.`);

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: 'rgba(15, 23, 42, 0.6)',
      backdropFilter: 'blur(4px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 2000,
      padding: '1rem'
    }}>
      <div style={{
        backgroundColor: 'white',
        width: '100%',
        maxWidth: '500px',
        borderRadius: '24px',
        boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
        overflow: 'hidden',
        animation: 'modalSlideUp 0.3s ease-out'
      }}>
        <style dangerouslySetInnerHTML={{ __html: `
          @keyframes modalSlideUp {
            from { transform: translateY(20px); opacity: 0; }
            to { transform: translateY(0); opacity: 1; }
          }
        `}} />
        
        {/* Header */}
        <div style={{ padding: '1.5rem', borderBottom: '1px solid #f1f5f9', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 900, color: '#0f172a', margin: 0 }}>Create Formal Offer</h2>
            <p style={{ fontSize: '12px', color: '#64748b', margin: '4px 0 0 0' }}>Negotiation with {recipientName}</p>
          </div>
          <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#94a3b8' }}>
            <X size={20} />
          </button>
        </div>

        <div style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          {/* Price Input */}
          <div>
            <label style={{ fontSize: '14px', fontWeight: 700, color: '#475569', display: 'block', marginBottom: '8px' }}>Proposed Budget ($ USD)</label>
            <div style={{ position: 'relative' }}>
              <div style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: '#10b981' }}>
                <DollarSign size={20} />
              </div>
              <input 
                type="number" 
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                style={{ 
                  width: '100%', 
                  padding: '12px 12px 12px 44px', 
                  fontSize: '1.5rem', 
                  fontWeight: 900, 
                  borderRadius: '12px', 
                  border: '2px solid #e2e8f0', 
                  outline: 'none',
                  color: '#0f172a'
                }}
              />
            </div>
          </div>

          {/* Terms Input */}
          <div>
            <label style={{ fontSize: '14px', fontWeight: 700, color: '#475569', display: 'block', marginBottom: '8px' }}>Engagement Terms & Scope</label>
            <textarea 
              value={terms}
              onChange={(e) => setTerms(e.target.value)}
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
                color: '#334155'
              }}
            />
          </div>

          {/* Escrow Information Notice */}
          <div style={{ 
            backgroundColor: '#f0f9ff', 
            border: '1px solid #bae6fd', 
            padding: '1rem', 
            borderRadius: '12px',
            display: 'flex',
            gap: '12px'
          }}>
            <ShieldCheck size={24} color="#0ea5e9" style={{ flexShrink: 0 }} />
            <div>
              <h4 style={{ fontSize: '13px', fontWeight: 700, color: '#0369a1', margin: 0 }}>WorkSphere Protected Escrow</h4>
              <p style={{ fontSize: '12px', color: '#075985', margin: '4px 0 0 0', lineHeight: 1.4 }}>
                Funds are secured by WorkSphere. Payment will be held until project delivery is verified and accepted by the client.
              </p>
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div style={{ padding: '1.25rem 1.5rem', backgroundColor: '#f8fafc', borderTop: '1px solid #f1f5f9', display: 'flex', justifyContent: 'flex-end', gap: '1rem' }}>
          <button onClick={onClose} style={{ background: 'none', border: 'none', fontSize: '14px', fontWeight: 600, color: '#64748b', cursor: 'pointer' }}>Cancel</button>
          <button 
            onClick={() => onSend(price, terms)}
            style={{ 
              backgroundColor: '#0D4C7A', 
              color: 'white', 
              padding: '10px 24px', 
              borderRadius: '10px', 
              border: 'none', 
              fontWeight: 700, 
              display: 'flex', 
              alignItems: 'center', 
              gap: '8px',
              cursor: 'pointer'
            }}
          >
            Send Formal Offer <Send size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}
