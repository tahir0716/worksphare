'use client';

import React from 'react';
import { User, MessageSquare, ArrowRight, ShieldCheck, FileText } from 'lucide-react';
import Link from 'next/link';

export interface TalentRequest {
  id: string;
  name: string;
  level: number;
  role: string;
  totalScore: number;
  avatarColor: string;
}

export default function IncomingRequests({ requests }: { requests: TalentRequest[] }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <div style={{ marginBottom: '1rem' }}>
        <h2 style={{ fontSize: '1.75rem', fontWeight: 900, color: '#0f172a', margin: 0 }}>Incoming Talent Requests</h2>
        <p style={{ fontSize: '14px', color: '#64748b', marginTop: '6px' }}>
          Level-weighted algorithmic ranking. Confirm credentials by visiting detailed profiles.
        </p>
      </div>

      {requests.map((request) => (
        <div key={request.id} style={{ 
          backgroundColor: 'white', 
          border: '1px solid #e2e8f0', 
          borderRadius: '24px', 
          padding: '1.5rem',
          display: 'flex',
          flexDirection: 'column',
          gap: '1rem',
          boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)',
          transition: 'transform 0.2s ease',
          cursor: 'default'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <Link href={`/profile/${request.name.toLowerCase().replace(/\s+/g, '-')}`} style={{ textDecoration: 'none' }}>
                <div style={{ 
                  width: '64px', 
                  height: '64px', 
                  borderRadius: '50%', 
                  backgroundColor: request.avatarColor, 
                  color: 'white', 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center', 
                  fontSize: '24px', 
                  fontWeight: 900,
                  position: 'relative'
                }}>
                  {request.name.split(' ').map(n => n[0]).join('')}
                  <div style={{ 
                    position: 'absolute', 
                    bottom: '-2px', 
                    right: '-2px', 
                    backgroundColor: '#0f172a', 
                    color: 'white', 
                    fontSize: '10px', 
                    fontWeight: 900, 
                    padding: '2px 6px', 
                    borderRadius: '6px',
                    border: '2px solid white'
                  }}>
                    L{request.level}
                  </div>
                </div>
              </Link>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <Link href={`/profile/${request.name.toLowerCase().replace(/\s+/g, '-')}`} style={{ textDecoration: 'none' }}>
                    <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#0f172a', margin: 0 }}>{request.name}</h3>
                  </Link>
                  <span style={{ 
                    fontSize: '10px', 
                    fontWeight: 900, 
                    backgroundColor: '#f1f5f9', 
                    color: '#64748b', 
                    padding: '2px 8px', 
                    borderRadius: '6px',
                    textTransform: 'uppercase'
                  }}>
                    LVL {request.level}
                  </span>
                </div>
                <p style={{ fontSize: '14px', color: '#64748b', margin: '4px 0 0 0' }}>{request.role}</p>
              </div>
            </div>

            <div style={{ textAlign: 'right' }}>
              <div style={{ 
                backgroundColor: '#f0fdf4', 
                border: '1px solid #bbf7d0', 
                color: '#16a34a', 
                padding: '10px 20px', 
                borderRadius: '50px',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px'
              }}>
                <span style={{ fontSize: '18px', fontWeight: 900 }}>{request.totalScore.toFixed(1)} / 100</span>
                <span style={{ fontSize: '12px', fontWeight: 700 }}>BS</span>
              </div>
            </div>
          </div>

          <div style={{ 
            marginTop: '0.5rem', 
            paddingTop: '1rem', 
            borderTop: '1px solid #f1f5f9', 
            display: 'flex', 
            justifyContent: 'flex-end', 
            gap: '1.5rem',
            alignItems: 'center'
          }}>
            <button style={{ 
              background: 'none', 
              border: 'none', 
              color: '#64748b', 
              fontSize: '13px', 
              fontWeight: 700, 
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '6px'
            }}>
              <FileText size={16} /> View CV
            </button>
            <Link href="/dashboard/messages" style={{ 
              color: '#0D4C7A', 
              fontSize: '14px', 
              fontWeight: 800, 
              textDecoration: 'none',
              display: 'flex',
              alignItems: 'center',
              gap: '6px'
            }}>
              Contact Candidate <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      ))}
    </div>
  );
}
