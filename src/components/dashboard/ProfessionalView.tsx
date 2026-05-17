'use client'

import { useState } from 'react'
import Link from 'next/link'

export default function ProfessionalView() {
  // State for interactive metric tab filtering
  const [activeMetric, setActiveMetric] = useState<'views' | 'proposals' | 'earnings'>('views')
  
  // State for interactive checklist roadmap management
  const [tasks, setTasks] = useState([
    { id: 1, text: 'Complete professional identity verification profiles', completed: false },
    { id: 2, text: 'Optimize WorkSphere marketplace visibility keywords', completed: true },
    { id: 3, text: 'Respond to ecosystem contract proposal message logs', completed: false },
  ])

  const toggleTask = (id: number) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t))
  }

  // Dynamic content matching the signature WorkSphere ecosystem palette
  const activityData = {
    views: [
      { time: '2 hours ago', text: 'An international investor viewed your short project pitch portfolio.' },
      { time: 'Yesterday', text: 'Recruiter from GlobalTech evaluated your English linguistics credentials.' }
    ],
    proposals: [
      { time: '3 days ago', text: 'Contract proposal submitted to "Boutique Automotive UI Strategy".' },
      { time: '1 week ago', text: 'Short story manuscript translation proposal marked as Under Review.' }
    ],
    earnings: [
      { time: 'May 12', text: 'Milestone escrow payment cleared for ecosystem consulting architecture.' },
      { time: 'May 01', text: 'Monthly active platform contributor stipend deposited successfully.' }
    ]
  }

  return (
    <div style={{ fontFamily: 'system-ui, -apple-system, sans-serif', color: '#0f172a', maxWidth: '1400px', margin: '0 auto' }}>
      

      {/* Analytics Suite Block */}
      <h3 style={{ fontSize: '1.2rem', fontWeight: '700', color: '#0f172a', marginBottom: '1.25rem', letterSpacing: '-0.01em' }}>
        Performance Analytics Suite
      </h3>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2.5rem', marginBottom: '3.5rem' }}>
        
        {/* Metric Card 1 */}
        <div onClick={() => setActiveMetric('views')} style={{ padding: '1.5rem', borderRadius: '12px', background: '#ffffff', border: activeMetric === 'views' ? '2px solid #10b981' : '2px solid #e2e8f0', cursor: 'pointer', transition: 'all 0.2s ease', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.01)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
            <span style={{ color: '#64748b', fontSize: '0.875rem', fontWeight: '600' }}>Profile Reach Metrics</span>
            <svg width="20" height="20" fill="none" stroke={activeMetric === 'views' ? '#10b981' : '#64748b'} strokeWidth="2" viewBox="0 0 24 24"><path d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/><path d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/></svg>
          </div>
          <div style={{ fontSize: '1.8rem', fontWeight: '700', color: '#0f172a', marginBottom: '0.25rem' }}>1,248</div>
          <span style={{ color: '#10b981', fontSize: '0.85rem', fontWeight: '600' }}>+14.2% increased activity</span>
        </div>

        {/* Metric Card 2 */}
        <div onClick={() => setActiveMetric('proposals')} style={{ padding: '1.5rem', borderRadius: '12px', background: '#ffffff', border: activeMetric === 'proposals' ? '2px solid #10b981' : '2px solid #e2e8f0', cursor: 'pointer', transition: 'all 0.2s ease', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.01)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
            <span style={{ color: '#64748b', fontSize: '0.875rem', fontWeight: '600' }}>Active System Proposals</span>
            <svg width="20" height="20" fill="none" stroke={activeMetric === 'proposals' ? '#10b981' : '#64748b'} strokeWidth="2" viewBox="0 0 24 24"><path d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/></svg>
          </div>
          <div style={{ fontSize: '1.8rem', fontWeight: '700', color: '#0f172a', marginBottom: '0.25rem' }}>7 Active</div>
          <span style={{ color: '#64748b', fontSize: '0.85rem', fontWeight: '500' }}>2 reviews scheduled</span>
        </div>

        {/* Metric Card 3 */}
        <div onClick={() => setActiveMetric('earnings')} style={{ padding: '1.5rem', borderRadius: '12px', background: '#ffffff', border: activeMetric === 'earnings' ? '2px solid #10b981' : '2px solid #e2e8f0', cursor: 'pointer', transition: 'all 0.2s ease', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.01)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
            <span style={{ color: '#64748b', fontSize: '0.875rem', fontWeight: '600' }}>Ecosystem Revenue Clearances</span>
            <svg width="20" height="20" fill="none" stroke={activeMetric === 'earnings' ? '#10b981' : '#64748b'} strokeWidth="2" viewBox="0 0 24 24"><path d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
          </div>
          <div style={{ fontSize: '1.8rem', fontWeight: '700', color: '#0f172a', marginBottom: '0.25rem' }}>$3,450.00</div>
          <span style={{ color: '#10b981', fontSize: '0.85rem', fontWeight: '600' }}>Fully settled balance</span>
        </div>
      </div>

      {/* Split Interactive Hub Panels */}
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '2rem' }}>
        
        {/* Left Side: Live Feed Stream */}
        <div style={{ background: '#ffffff', padding: '1.75rem', borderRadius: '12px', border: '1px solid #e2e8f0' }}>
          <h4 style={{ margin: '0 0 1.25rem 0', fontSize: '1.1rem', fontWeight: '700', color: '#0f172a' }}>
            Live Feed Logs: <span style={{ color: '#10b981', textTransform: 'capitalize' }}>{activeMetric}</span>
          </h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {activityData[activeMetric].map((item, index) => (
              <div key={index} style={{ padding: '1rem', borderRadius: '8px', background: '#f8fafc', borderLeft: '4px solid #0f172a' }}>
                <span style={{ display: 'block', fontSize: '0.75rem', color: '#94a3b8', fontWeight: '700', marginBottom: '0.25rem', textTransform: 'uppercase' }}>{item.time}</span>
                <p style={{ margin: 0, fontSize: '0.925rem', color: '#334155', lineHeight: '1.5', fontWeight: '400' }}>{item.text}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Right Side: Checklist Hub */}
        <div style={{ background: '#ffffff', padding: '1.75rem', borderRadius: '12px', border: '1px solid #e2e8f0' }}>
          <h4 style={{ margin: '0 0 1.25rem 0', fontSize: '1.1rem', fontWeight: '700', color: '#0f172a' }}>Ecosystem Progress Roadmap</h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {tasks.map(task => (
              <label key={task.id} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem', cursor: 'pointer', padding: '0.5rem', borderRadius: '6px' }}>
                <input 
                  type="checkbox" 
                  checked={task.completed} 
                  onChange={() => toggleTask(task.id)}
                  style={{ width: '18px', height: '18px', marginTop: '2px', cursor: 'pointer', accentColor: '#10b981' }}
                />
                <span style={{ fontSize: '0.9rem', color: task.completed ? '#94a3b8' : '#334155', textDecoration: task.completed ? 'line-through' : 'none', lineHeight: '1.4', fontWeight: '500' }}>
                  {task.text}
                </span>
              </label>
            ))}
          </div>
        </div>

      </div>

    </div>
  )
}
