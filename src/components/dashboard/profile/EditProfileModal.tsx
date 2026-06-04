import React, { useState } from 'react';
import { X, Save } from 'lucide-react';

export default function EditProfileModal({ 
  isOpen, 
  onClose, 
  currentData, 
  role,
  onSave 
}: { 
  isOpen: boolean; 
  onClose: () => void; 
  currentData: any; 
  role: string;
  onSave: (newData: any) => Promise<void>;
}) {
  const [formData, setFormData] = useState<any>(currentData || {});
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isOpen) return null;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    await onSave(formData);
    setIsSubmitting(false);
    onClose();
  };

  return (
    <div style={{
      position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
      backgroundColor: 'rgba(0,0,0,0.5)', zIndex: 9999,
      display: 'flex', alignItems: 'center', justifyContent: 'center'
    }}>
      <div style={{
        backgroundColor: 'white', borderRadius: '16px', width: '100%', maxWidth: '600px',
        maxHeight: '90vh', overflowY: 'auto', padding: '24px', position: 'relative'
      }}>
        <button 
          onClick={onClose}
          style={{ position: 'absolute', top: '24px', right: '24px', background: 'none', border: 'none', cursor: 'pointer', color: '#64748b' }}
        >
          <X size={24} />
        </button>

        <h2 style={{ margin: '0 0 24px 0', fontSize: '24px', color: '#0f172a' }}>Edit Profile</h2>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          
          {(role === 'employer' || role === 'organization') && (
            <>
              <div className="input-group">
                <label className="input-label">Company Name</label>
                <input type="text" name="companyName" value={formData.companyName || ''} onChange={handleChange} />
              </div>
              <div className="input-group">
                <label className="input-label">Company Size</label>
                <input type="text" name="size" value={formData.size || ''} onChange={handleChange} />
              </div>
              <div className="input-group">
                <label className="input-label">Tagline</label>
                <input type="text" name="tagline" value={formData.tagline || ''} onChange={handleChange} />
              </div>
            </>
          )}

          {(role === 'professional' || role === 'researcher') && (
            <>
              <div className="input-group">
                <label className="input-label">Name</label>
                <input type="text" name="name" value={formData.name || ''} onChange={handleChange} />
              </div>
              <div className="input-group">
                <label className="input-label">Headline</label>
                <input type="text" name="headline" value={formData.headline || ''} onChange={handleChange} />
              </div>
            </>
          )}

          <div className="input-group">
            <label className="input-label">Location</label>
            <input type="text" name="location" value={formData.location || ''} onChange={handleChange} />
          </div>

          <div className="input-group">
            <label className="input-label">Bio / Description</label>
            <textarea 
              name="bio" 
              value={formData.bio || formData.description || ''} 
              onChange={handleChange}
              rows={5}
              style={{ resize: 'vertical' }}
            />
          </div>

          <div style={{ padding: '16px', backgroundColor: '#f1f5f9', borderRadius: '8px', fontSize: '13px', color: '#475569' }}>
            <strong>Note:</strong> Platform metrics (WorkSphere Score, Rating, Compliance, etc.) cannot be edited manually. They are automatically calculated based on your activity.
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px', marginTop: '16px' }}>
            <button type="button" onClick={onClose} className="btn btn-secondary">Cancel</button>
            <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
              {isSubmitting ? 'Saving...' : 'Save Changes'} <Save size={18} style={{ marginLeft: '8px' }} />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
