'use client';

import React, { useState } from 'react';
import { addNewMarketplaceListing } from '@/backend/stateEngine';

export default function EmployerPostModal({ onClose, sessionUser, activeRole }: { onClose: () => void, sessionUser: any, activeRole: string }) {
  const [listingType, setListingType] = useState<'job' | 'project'>('job');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [specialization, setSpecialization] = useState('');
  const [experience, setExperience] = useState('Mid-Level');
  const [budget, setBudget] = useState('');
  const [imageUrl, setImageUrl] = useState('');

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !description || isSubmitting) return;

    setIsSubmitting(true);

    try {
      const response = await fetch('/api/opportunities', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          clientId: sessionUser?.id || 'client_dev',
          clientName: sessionUser?.companyName || 'Verified Partner',
          clientTrustTier: sessionUser?.employerProgression?.currentTier || 'Client/Recruiter',
          type: listingType,
          title,
          description,
          specializationRequired: specialization,
          experienceLevelRequired: listingType === 'job' ? experience : undefined,
          budgetDisplay: budget,
          attachedImageUrl: imageUrl || undefined
        })
      });

      if (response.ok) {
        // Also update local state for immediate UI feedback if stateEngine is used
        addNewMarketplaceListing({
          clientId: sessionUser?.id || 'client_dev',
          clientName: sessionUser?.companyName || 'Verified Partner',
          clientTrustTier: sessionUser?.employerProgression?.currentTier || 'Client/Recruiter',
          type: listingType,
          title,
          description,
          specializationRequired: specialization,
          experienceLevelRequired: listingType === 'job' ? experience : undefined,
          budgetDisplay: budget,
          attachedImageUrl: imageUrl || undefined
        });
        onClose();
      } else {
        const error = await response.json();
        alert(`Failed to publish: ${error.error}`);
      }
    } catch (err) {
      console.error("Submission error:", err);
      alert("An error occurred while publishing.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(15, 23, 42, 0.4)', backdropFilter: 'blur(4px)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, padding: '1rem' }}>
      <div style={{ backgroundColor: 'white', width: '100%', maxWidth: '600px', borderRadius: '1.25rem', border: '1px solid #e2e8f0', boxShadow: '0 20px 25px -5px rgba(0,0,0,0.1)', overflow: 'hidden' }}>
        <div style={{ padding: '1.5rem', borderBottom: '1px solid #f1f5f9', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h2 style={{ fontSize: '1rem', fontWeight: 900, color: '#0f172a', margin: 0 }}>Create Marketplace Opportunity</h2>
          <button onClick={onClose} style={{ background: 'none', border: 'none', color: '#64748b', cursor: 'pointer', fontSize: '1.25rem' }}>✕</button>
        </div>

        <form onSubmit={handleSubmit} style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem', maxHeight: '75vh', overflowY: 'auto' }}>
          {/* Toggle Type Field */}
          <div>
            <label style={{ display: 'block', fontSize: '11px', fontWeight: 700, color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.5rem' }}>Listing Strategy Type</label>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
              <button
                type="button"
                onClick={() => setListingType('job')}
                style={{
                  padding: '10px',
                  borderRadius: '12px',
                  fontSize: '12px',
                  fontWeight: 700,
                  border: '1px solid',
                  cursor: 'pointer',
                  transition: 'all 0.2s',
                  backgroundColor: listingType === 'job' ? '#eff6ff' : 'white',
                  color: listingType === 'job' ? '#2563eb' : '#64748b',
                  borderColor: listingType === 'job' ? '#bfdbfe' : '#e2e8f0'
                }}
              >
                💼 Corporate Vacancy (Long-Term)
              </button>
              <button
                type="button"
                onClick={() => setListingType('project')}
                style={{
                  padding: '10px',
                  borderRadius: '12px',
                  fontSize: '12px',
                  fontWeight: 700,
                  border: '1px solid',
                  cursor: 'pointer',
                  transition: 'all 0.2s',
                  backgroundColor: listingType === 'project' ? '#f5f3ff' : 'white',
                  color: listingType === 'project' ? '#7c3aed' : '#64748b',
                  borderColor: listingType === 'project' ? '#ddd6fe' : '#e2e8f0'
                }}
              >
                🛠️ Task Contract (Discrete Gig)
              </button>
            </div>
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '11px', fontWeight: 700, color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.25rem' }}>Opportunity Title</label>
            <input type="text" required placeholder="e.g. Senior Full-Stack Next.js Architect" value={title} onChange={e => setTitle(e.target.value)} style={{ width: '100%', border: '1px solid #cbd5e1', borderRadius: '8px', padding: '10px', fontSize: '14px', outline: 'none' }} />
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '11px', fontWeight: 700, color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.25rem' }}>Scope of Requirements</label>
            <textarea required rows={4} placeholder="Detail execution milestones, stack specifications, or testing loops..." value={description} onChange={e => setDescription(e.target.value)} style={{ width: '100%', border: '1px solid #cbd5e1', borderRadius: '8px', padding: '10px', fontSize: '14px', outline: 'none', resize: 'vertical' }} />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div>
              <label style={{ display: 'block', fontSize: '11px', fontWeight: 700, color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.25rem' }}>Target Specialization</label>
              <input type="text" placeholder="e.g. AI/ML, Cyber Security" value={specialization} onChange={e => setSpecialization(e.target.value)} style={{ width: '100%', border: '1px solid #cbd5e1', borderRadius: '8px', padding: '10px', fontSize: '14px', outline: 'none' }} />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '11px', fontWeight: 700, color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.25rem' }}>Financial Allocation / Budget</label>
              <input type="text" placeholder="e.g. $140,000/yr or $4,500 fixed" value={budget} onChange={e => setBudget(e.target.value)} style={{ width: '100%', border: '1px solid #cbd5e1', borderRadius: '8px', padding: '10px', fontSize: '14px', outline: 'none' }} />
            </div>
          </div>

          {listingType === 'job' && (
            <div>
              <label style={{ display: 'block', fontSize: '11px', fontWeight: 700, color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.25rem' }}>Experience Level Benchmark</label>
              <select value={experience} onChange={e => setExperience(e.target.value)} style={{ width: '100%', border: '1px solid #cbd5e1', borderRadius: '8px', padding: '10px', fontSize: '14px', outline: 'none', cursor: 'pointer' }}>
                <option value="Entry-Level">Entry-Level Position</option>
                <option value="Mid-Level">Mid-Level Standard</option>
                <option value="Senior-Level">Senior Executive / Lead</option>
              </select>
            </div>
          )}

          <div>
            <label style={{ display: 'block', fontSize: '11px', fontWeight: 700, color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.25rem' }}>Header Image Asset Link (Optional)</label>
            <input type="url" placeholder="https://images.unsplash.com/... (Forces fallback canvas if empty)" value={imageUrl} onChange={e => setImageUrl(e.target.value)} style={{ width: '100%', border: '1px solid #cbd5e1', borderRadius: '8px', padding: '10px', fontSize: '14px', outline: 'none' }} />
          </div>

          <div style={{ paddingTop: '1rem', borderTop: '1px solid #f1f5f9', display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', marginTop: '0.5rem' }}>
            <button type="button" disabled={isSubmitting} onClick={onClose} style={{ border: '1px solid #cbd5e1', color: '#475569', opacity: isSubmitting ? 0.5 : 1, fontSize: '12px', fontWeight: 700, padding: '10px 20px', borderRadius: '8px', background: 'none', cursor: isSubmitting ? 'not-allowed' : 'pointer' }}>Cancel</button>
            <button type="submit" disabled={isSubmitting} style={{ backgroundColor: isSubmitting ? '#94a3b8' : '#02416c', color: 'white', fontSize: '12px', fontWeight: 700, padding: '10px 24px', borderRadius: '8px', border: 'none', cursor: isSubmitting ? 'not-allowed' : 'pointer' }}>
              {isSubmitting ? 'Publishing...' : 'Publish Listing'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
