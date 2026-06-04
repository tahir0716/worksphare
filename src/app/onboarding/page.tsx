'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import Navbar from '@/components/Navbar'
import { ArrowRight } from 'lucide-react'

export default function OnboardingPage() {
  const router = useRouter()
  const [role, setRole] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState('')

  // Form State - We'll use a dynamic object that we just serialize to JSON
  const [formData, setFormData] = useState<any>({
    headline: '',
    companyName: '',
    location: '',
    bio: '',
    size: '',
  })

  useEffect(() => {
    const fetchProfile = async () => {
      const supabase = createClient()
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) {
        router.push('/login')
        return
      }

      const { data: profile } = await supabase
        .from('profiles')
        .select('role, onboarding_completed, profile_data')
        .eq('id', user.id)
        .single()

      if (profile) {
        if (profile.onboarding_completed) {
          router.push('/dashboard')
        } else {
          setRole(profile.role)
          if (profile.profile_data) {
            setFormData((prev: any) => ({ ...prev, ...profile.profile_data }))
          }
        }
      } else {
        // If there's no profile at all, default to something or let them choose.
        setRole('PROFESSIONAL') // or ask them for a role
      }
      setIsLoading(false)
    }
    fetchProfile()
  }, [router])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleRoleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setRole(e.target.value)
  }

  const handleComplete = async (skipped = false) => {
    setIsSubmitting(true)
    setError('')
    try {
      // First, ensure they have a profile row created if it doesn't exist.
      // The update API won't work if the row is missing.
      // However, we can just use an upsert on the backend or have the backend handle it.
      // Wait, `/api/profile/update` uses `.update(updates).eq('id', user.id)`.
      // If the row doesn't exist, this will return 0 rows updated but not throw an error.
      // To fix this, we should change `/api/profile/update` to use upsert.

      const payload: any = { onboarding_completed: true, role }
      if (!skipped) {
        // Clean up empty strings before saving
        const cleanedData = Object.fromEntries(
          Object.entries(formData).filter(([_, v]) => v !== '')
        )
        payload.profile_data = cleanedData
      }

      const res = await fetch('/api/profile/update', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      })

      if (!res.ok) {
        const errorData = await res.json()
        throw new Error(errorData.error || 'Failed to update profile')
      }

      router.push('/dashboard')
    } catch (err: any) {
      setError(err.message)
      setIsSubmitting(false)
    }
  }

  if (isLoading) {
    return (
      <main style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
        <Navbar />
        <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          Loading your workspace...
        </div>
      </main>
    )
  }

  return (
    <main style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar />
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 'var(--space-6) var(--space-2)', backgroundColor: '#fcfbfa' }}>
        <div className="card" style={{ width: '100%', maxWidth: '600px', padding: 'var(--space-6)' }}>
          <h2 style={{ textAlign: 'center', marginBottom: 'var(--space-1)' }}>Complete Your Profile</h2>
          <p style={{ textAlign: 'center', color: 'var(--text-secondary)', marginBottom: 'var(--space-4)' }}>
            Tell us more about yourself to help the platform match you effectively.
          </p>

          {error && (
            <div style={{ padding: "var(--space-2)", backgroundColor: "rgba(239,68,68,0.1)", color: "rgb(239,68,68)", borderRadius: "var(--radius)", fontSize: "14px", textAlign: "center", marginBottom: "var(--space-3)" }}>
              {error}
            </div>
          )}

          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
            
            <div className="input-group">
              <label className="input-label">I want to join as a:</label>
              <select value={role || 'PROFESSIONAL'} onChange={handleRoleChange} style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid var(--border)', fontSize: '14px', backgroundColor: 'white' }}>
                <option value="PROFESSIONAL">Professional (Looking for Work)</option>
                <option value="EMPLOYER">Employer (Looking to Hire)</option>
                <option value="ORGANIZATION">Organization / Boutique Studio</option>
                <option value="ACADEMIC">Researcher / Academic</option>
              </select>
            </div>

            {/* Dynamic fields based on role */}
            {(role === 'EMPLOYER' || role === 'ORGANIZATION') && (
              <>
                <div className="input-group">
                  <label className="input-label">Company / Organization Name</label>
                  <input type="text" name="companyName" placeholder="e.g. GlobalTech Solutions" value={formData.companyName || ''} onChange={handleChange} />
                </div>
                <div className="input-group">
                  <label className="input-label">Company Size</label>
                  <input type="text" name="size" placeholder="e.g. 50-200 Employees" value={formData.size || ''} onChange={handleChange} />
                </div>
              </>
            )}

            {(role === 'PROFESSIONAL' || role === 'ACADEMIC') && (
              <div className="input-group">
                <label className="input-label">Professional Headline</label>
                <input type="text" name="headline" placeholder="e.g. Senior UX Designer" value={formData.headline || ''} onChange={handleChange} />
              </div>
            )}

            {/* Common fields */}
            <div className="input-group">
              <label className="input-label">Location</label>
              <input type="text" name="location" placeholder="e.g. Austin, Texas or Remote" value={formData.location || ''} onChange={handleChange} />
            </div>

            <div className="input-group">
              <label className="input-label">Bio / Description</label>
              <textarea 
                name="bio" 
                placeholder="A brief summary about you or your organization..." 
                value={formData.bio || ''} 
                onChange={handleChange}
                rows={4}
                style={{ resize: 'vertical' }}
              />
            </div>

            <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
              <button 
                type="button" 
                className="btn btn-secondary" 
                style={{ flex: 1 }} 
                onClick={() => handleComplete(true)}
                disabled={isSubmitting}
              >
                Skip for now
              </button>
              <button 
                type="button" 
                className="btn btn-primary" 
                style={{ flex: 2 }} 
                onClick={() => handleComplete(false)}
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Saving...' : 'Save & Continue'} <ArrowRight size={18} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}