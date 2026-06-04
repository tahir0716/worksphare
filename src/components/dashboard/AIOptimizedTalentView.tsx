'use client'

import { useState, useEffect } from 'react'
import { createClient } from '@/lib/supabase/client'
import { Crown, Star, ShieldCheck } from 'lucide-react'

export default function AIOptimizedTalentView() {
  const [isSubscribed, setIsSubscribed] = useState<boolean | null>(null)
  const [talent, setTalent] = useState<any[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const fetchSubscriptionAndTalent = async () => {
      const supabase = createClient()
      const { data: { user } } = await supabase.auth.getUser()

      if (user) {
        // Get user profile to check subscription
        const { data: profile } = await supabase
          .from('profiles')
          .select('is_subscribed')
          .eq('id', user.id)
          .single()

        const subscribed = profile?.is_subscribed || false
        setIsSubscribed(subscribed)

        if (subscribed) {
          // Fetch premium talent
          const { data: topTalent } = await supabase
            .from('profiles')
            .select('id, full_name, role, trust_score, rating')
            .or('trust_score.gte.85,rating.gte.4.7')
            .limit(10)
          
          setTalent(topTalent || [])
        }
      }
      setIsLoading(false)
    }

    fetchSubscriptionAndTalent()
  }, [])

  const handleUpgrade = async () => {
    try {
      const response = await fetch('/api/checkout/session', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
      })
      const data = await response.json()
      if (data.url) {
        window.location.href = data.url
      }
    } catch (err) {
      console.error('Failed to initiate checkout', err)
    }
  }

  if (isLoading) {
    return <div style={{ padding: '2rem', textAlign: 'center' }}>Loading AI Curation...</div>
  }

  return (
    <div style={{ position: 'relative', marginTop: '3rem', background: '#fff', borderRadius: '12px', padding: '2rem', border: '1px solid #e2e8f0', overflow: 'hidden' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
        <Crown color="#F59E0B" size={24} />
        <h2 style={{ fontSize: '1.5rem', fontWeight: 800, margin: 0, color: '#0f172a' }}>
          AI-Optimized Top Talent
        </h2>
      </div>

      <div style={{ position: 'relative' }}>
        {/* If not subscribed, blur the content and show upgrade CTA */}
        {!isSubscribed && (
          <div style={{
            position: 'absolute',
            top: 0, left: 0, right: 0, bottom: 0,
            zIndex: 10,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            background: 'rgba(255, 255, 255, 0.4)',
            backdropFilter: 'blur(1px)' // additional blur wrapper if needed
          }}>
            <div style={{
              background: '#0f172a',
              padding: '2rem',
              borderRadius: '16px',
              textAlign: 'center',
              boxShadow: '0 20px 40px rgba(0,0,0,0.2)',
              maxWidth: '400px'
            }}>
              <Crown color="#F59E0B" size={48} style={{ margin: '0 auto 1rem' }} />
              <h3 style={{ color: 'white', fontSize: '1.25rem', marginBottom: '0.5rem' }}>Premium Feature Locked</h3>
              <p style={{ color: '#94a3b8', fontSize: '0.9rem', marginBottom: '1.5rem' }}>
                Upgrade to Premium to unlock AI-curated talent matching. Instantly connect with top-rated professionals.
              </p>
              <button 
                onClick={handleUpgrade}
                style={{
                  background: '#F59E0B',
                  color: 'white',
                  border: 'none',
                  padding: '12px 24px',
                  borderRadius: '8px',
                  fontWeight: 700,
                  cursor: 'pointer',
                  width: '100%',
                  fontSize: '1rem',
                  transition: 'background 0.2s'
                }}
                onMouseEnter={(e) => e.currentTarget.style.background = '#D97706'}
                onMouseLeave={(e) => e.currentTarget.style.background = '#F59E0B'}
              >
                Upgrade to Premium
              </button>
            </div>
          </div>
        )}

        {/* The List of Talent (Blurred if not subscribed) */}
        <div style={{ 
          filter: !isSubscribed ? 'blur(6px)' : 'none', 
          transition: 'filter 0.3s',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
          gap: '1.5rem',
          pointerEvents: !isSubscribed ? 'none' : 'auto',
          userSelect: !isSubscribed ? 'none' : 'auto'
        }}>
          {(!isSubscribed || talent.length === 0) ? (
            // Placeholder Mock Data for Blur effect when not subscribed or no data
            Array.from({ length: 3 }).map((_, i) => (
              <div key={i} style={{ border: '1px solid #e2e8f0', borderRadius: '12px', padding: '1.5rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                  <div style={{ width: '60%', height: '24px', background: '#e2e8f0', borderRadius: '4px' }} />
                  <div style={{ width: '40px', height: '24px', background: '#fef3c7', borderRadius: '4px' }} />
                </div>
                <div style={{ width: '40%', height: '16px', background: '#f1f5f9', borderRadius: '4px', marginBottom: '1rem' }} />
                <div style={{ display: 'flex', gap: '1rem' }}>
                  <div style={{ width: '80px', height: '16px', background: '#e2e8f0', borderRadius: '4px' }} />
                  <div style={{ width: '80px', height: '16px', background: '#e2e8f0', borderRadius: '4px' }} />
                </div>
              </div>
            ))
          ) : (
            talent.map(t => (
              <div key={t.id} style={{ border: '1px solid #e2e8f0', borderRadius: '12px', padding: '1.5rem', background: '#fafaf9' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.5rem' }}>
                  <h4 style={{ margin: 0, fontSize: '1.1rem', color: '#0f172a' }}>{t.full_name || 'Anonymous User'}</h4>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '4px', background: '#fef3c7', color: '#b45309', padding: '2px 8px', borderRadius: '12px', fontSize: '0.75rem', fontWeight: 700 }}>
                    <Star size={12} fill="#b45309" />
                    {t.rating?.toFixed(1) || '0.0'}
                  </div>
                </div>
                <p style={{ color: '#64748b', fontSize: '0.9rem', margin: '0 0 1rem 0' }}>{t.role || 'Professional'}</p>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#059669', fontSize: '0.85rem', fontWeight: 600 }}>
                  <ShieldCheck size={16} />
                  Trust Score: {t.trust_score}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  )
}
