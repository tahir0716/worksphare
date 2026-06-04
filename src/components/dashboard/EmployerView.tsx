'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Users, FileText, BarChart3, Search, Filter, ArrowRight } from 'lucide-react'
import IncomingRequests from './IncomingRequests'
import AIOptimizedTalentView from './AIOptimizedTalentView'

export default function EmployerView() {
  const [activeTab, setActiveTab] = useState<'pipeline' | 'postings'>('pipeline')

  const candidates = [
    { id: 1, name: 'Sarah Chen', role: 'Full Stack Engineer', match: 98, status: 'Interview', bidAmount: 150, totalScore: 96.4 },
    { id: 2, name: 'Marcus Miller', role: 'UI/UX Designer', match: 92, status: 'Review', bidAmount: 40, totalScore: 88.2 },
    { id: 3, name: 'Elena Rodriguez', role: 'Product Manager', match: 89, status: 'New', bidAmount: 10, totalScore: 84.5 },
    { id: 4, name: 'David Park', role: 'DevOps Lead', match: 85, status: 'Screening', bidAmount: 80, totalScore: 82.1 },
  ]

  const stats = [
    { label: 'Active Postings', value: '12', color: '#10b981' },
    { label: 'Talent Applications', value: '24', color: '#0f172a' },
    { label: 'Interviews Today', value: '5', color: '#0f172a' },
    { label: 'Time to Hire', value: '18d', color: '#64748b' },
  ]

  return (
    <div style={{ fontFamily: 'system-ui, -apple-system, sans-serif', color: '#0f172a', maxWidth: '1400px', margin: '0 auto' }}>
      
      {/* Analytics Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '2.5rem', marginBottom: '3.5rem' }}>
        {stats.map((stat, i) => (
          <div key={i} style={{ padding: '1.5rem', borderRadius: '12px', background: '#ffffff', border: '1px solid #e2e8f0', boxShadow: '0 1px 3px rgba(0,0,0,0.05)' }}>
            <span style={{ color: '#64748b', fontSize: '0.875rem', fontWeight: '600', display: 'block', marginBottom: '0.5rem' }}>{stat.label}</span>
            <div style={{ fontSize: '2rem', fontWeight: '700', color: stat.color }}>{stat.value}</div>
          </div>
        ))}
      </div>

      {/* AI Optimized Talent Premium Feature */}
      <div style={{ marginBottom: '3.5rem' }}>
        <AIOptimizedTalentView />
      </div>

      {/* Main Pipeline Section */}
      <div style={{ background: '#ffffff', borderRadius: '12px', border: '1px solid #e2e8f0', overflow: 'hidden' }}>
        <div style={{ padding: '1.25rem 1.5rem', borderBottom: '1px solid #e2e8f0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', gap: '1.5rem' }}>
            <button 
              onClick={() => setActiveTab('pipeline')}
              style={{ background: 'none', border: 'none', padding: '0.5rem 0', cursor: 'pointer', fontWeight: '600', fontSize: '0.95rem', color: activeTab === 'pipeline' ? '#00A878' : '#64748b', borderBottom: activeTab === 'pipeline' ? '2px solid #00A878' : 'none' }}
            >
              Recent Activity
            </button>
            <button 
              onClick={() => setActiveTab('postings')}
              style={{ background: 'none', border: 'none', padding: '0.5rem 0', cursor: 'pointer', fontWeight: '600', fontSize: '0.95rem', color: activeTab === 'postings' ? '#00A878' : '#64748b', borderBottom: activeTab === 'postings' ? '2px solid #00A878' : 'none' }}
            >
              Manage Postings
            </button>
          </div>
        </div>

        <div style={{ padding: '3rem', textAlign: 'center', color: '#64748b' }}>
          <FileText size={48} style={{ marginBottom: '1.5rem', opacity: 0.2, color: '#0D4C7A' }} />
          <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#0f172a', marginBottom: '0.5rem' }}>
            {activeTab === 'pipeline' ? 'Ecosystem Activity Stream' : 'Job Postings Management'}
          </h3>
          <p style={{ maxWidth: '400px', margin: '0 auto', lineHeight: 1.6 }}>
            {activeTab === 'pipeline' 
              ? 'Visit the dedicated "Requests" layout in the sidebar to evaluate talent bids and manage incoming project applications.'
              : 'You have 12 active postings. Select a posting to view specific metrics and applicant status.'}
          </p>
          <Link href="/dashboard/requests" style={{ 
            marginTop: '1.5rem', 
            display: 'inline-flex', 
            alignItems: 'center', 
            gap: '8px', 
            backgroundColor: '#0D4C7A', 
            color: 'white', 
            padding: '12px 24px', 
            borderRadius: '12px', 
            textDecoration: 'none', 
            fontWeight: 700 
          }}>
            Go to Requests <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </div>
  )
}
