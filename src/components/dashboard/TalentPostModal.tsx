'use client';

import React, { useState } from 'react';
import { addNewFeedPost } from '@/backend/stateEngine';

export default function TalentPostModal({ onClose, sessionUser, activeRole }: { onClose: () => void, sessionUser: any, activeRole: any }) {
  const [contentBody, setContentBody] = useState('');
  const [specialization, setSpecialization] = useState('');
  const [imageUrl, setImageUrl] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contentBody) return;

    addNewFeedPost({
      authorId: sessionUser?.id || 'talent_dev',
      authorName: sessionUser?.name || 'Verified Specialist',
      authorRole: activeRole,
      authorLevel: sessionUser?.talentProgression?.currentLevel || 1,
      contentBody,
      specializationTag: specialization || 'General Update',
      attachedImageUrl: imageUrl || undefined
    });

    onClose();
  };

  return (
    <div style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(15, 23, 42, 0.4)', backdropFilter: 'blur(4px)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, padding: '1rem' }}>
      <div style={{ backgroundColor: 'white', width: '100%', maxWidth: '600px', borderRadius: '1.25rem', border: '1px solid #e2e8f0', boxShadow: '0 20px 25px -5px rgba(0,0,0,0.1)', overflow: 'hidden' }}>
        <div style={{ padding: '1.5rem', borderBottom: '1px solid #f1f5f9', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h2 style={{ fontSize: '1rem', fontWeight: 900, color: '#0f172a', margin: 0 }}>Post What's New</h2>
          <button onClick={onClose} style={{ background: 'none', border: 'none', color: '#64748b', cursor: 'pointer', fontSize: '1.25rem' }}>✕</button>
        </div>

        <form onSubmit={handleSubmit} style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div>
            <label style={{ display: 'block', fontSize: '11px', fontWeight: 700, color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.25rem' }}>What are you working on?</label>
            <textarea required rows={5} placeholder="Share open-source updates, abstract milestones, or showcase recent portfolio uploads..." value={contentBody} onChange={e => setContentBody(e.target.value)} style={{ width: '100%', border: '1px solid #cbd5e1', borderRadius: '8px', padding: '12px', fontSize: '14px', outline: 'none', resize: 'vertical' }} />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div>
              <label style={{ display: 'block', fontSize: '11px', fontWeight: 700, color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.25rem' }}>Specialization Focus</label>
              <input type="text" placeholder="e.g. Linguistics, Next.js Optimization" value={specialization} onChange={e => setSpecialization(e.target.value)} style={{ width: '100%', border: '1px solid #cbd5e1', borderRadius: '8px', padding: '10px', fontSize: '14px', outline: 'none' }} />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '11px', fontWeight: 700, color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.25rem' }}>Portfolio Graphic Link (Optional)</label>
              <input type="url" placeholder="https://images.unsplash.com/..." value={imageUrl} onChange={e => setImageUrl(e.target.value)} style={{ width: '100%', border: '1px solid #cbd5e1', borderRadius: '8px', padding: '10px', fontSize: '14px', outline: 'none' }} />
            </div>
          </div>

          {imageUrl && (
            <div style={{ width: '100%', height: '128px', borderRadius: '8px', backgroundColor: '#f8fafc', border: '1px dashed #cbd5e1', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
              <img src={imageUrl} alt="Asset Preview" style={{ width: '100%', height: '100%', objectFit: 'cover' }} onError={(e) => { e.currentTarget.style.display = 'none'; }} />
            </div>
          )}

          <div style={{ paddingTop: '1rem', borderTop: '1px solid #f1f5f9', display: 'flex', justifyContent: 'flex-end', gap: '0.75rem' }}>
            <button type="button" onClick={onClose} style={{ border: '1px solid #cbd5e1', color: '#475569', fontSize: '12px', fontWeight: 700, padding: '10px 20px', borderRadius: '8px', background: 'none', cursor: 'pointer' }}>Cancel</button>
            <button type="submit" style={{ backgroundColor: '#10b981', color: 'white', fontSize: '12px', fontWeight: 700, padding: '10px 24px', borderRadius: '8px', border: 'none', cursor: 'pointer' }}>Broadcast Update</button>
          </div>
        </form>
      </div>
    </div>
  );
}
