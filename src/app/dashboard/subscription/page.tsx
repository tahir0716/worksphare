'use client';

import { useState } from 'react';
import { Check, Zap, ShoppingCart, ShieldCheck, Sparkles, Trophy, Star } from 'lucide-react';
import { useWorkspaceContext } from '@/context/WorkspaceContext';

export default function SubscriptionPage() {
  const { activeRole } = useWorkspaceContext();
  const [currentPlan] = useState('free');
  
  const isEmployerSide = activeRole === 'employer' || activeRole === 'organization';

  const bpPackages = [
    { id: 'pkg_1', tokens: '25 BPs', price: '$1', description: 'Quick entry pack' },
    { id: 'pkg_2', tokens: '55 BPs', price: '$2', description: 'Basic boost' },
    { id: 'pkg_5', tokens: '150 BPs', price: '$5', description: 'Standard top-up' },
    { id: 'pkg_10', tokens: '350 BPs', price: '$10', description: 'Popular choice' },
    { id: 'pkg_20', tokens: '750 BPs', price: '$20', description: 'Pro bundle' },
    { id: 'pkg_50', tokens: '2000 BPs', price: '$50', description: 'Maximum value' }
  ];

  const freelancerPlans = [
    {
      name: 'Free Plan',
      price: '$0',
      period: '/month',
      description: 'Best for students, beginners, casual freelancers, first-time users.',
      limits: ['10 applications/month', 'Limited profile insights', 'Standard visibility'],
      features: [
        '150 BPs on signup & 10 BPs monthly',
        'Professional profile',
        'Portfolio uploads',
        'Apply to jobs',
        'Basic messaging',
        'Join workspaces',
        'Basic AI recommendations',
        'Limited proposals',
        'Basic analytics'
      ]
    },
    {
      name: 'Premium (1 Month)',
      price: '$9.99',
      period: '= 350 BPs',
      highlight: true,
      description: 'Everything in Free PLUS:',
      limits: ['100 applications/month', 'Unlimited portfolio uploads', 'Priority messaging', 'Personal project workspace', 'Collaboration tools'],
      features: [
        'Increased Visibility (Higher placement, Priority matching)',
        'AI Career Assistant (Proposals, Profile, Resume)',
        'Advanced Analytics (Profile views, Skill demand)',
        'Verified Professional Badge (Trust enhancement)'
      ]
    },
    {
      name: 'Premium (3 Months)',
      price: '$25',
      period: '= 1000 BPs',
      description: 'Everything in Free PLUS:',
      limits: ['100 applications/month', 'Unlimited portfolio uploads', 'Priority messaging', 'Personal project workspace', 'Collaboration tools'],
      features: [
        'Increased Visibility (Higher placement, Priority matching)',
        'AI Career Assistant (Proposals, Profile, Resume)',
        'Advanced Analytics (Profile views, Skill demand)',
        'Verified Professional Badge (Trust enhancement)'
      ]
    },
    {
      name: 'Premium (6 Months)',
      price: '$45',
      period: '= 2000 BPs',
      description: 'Everything in Free PLUS:',
      limits: ['100 applications/month', 'Unlimited portfolio uploads', 'Priority messaging', 'Personal project workspace', 'Collaboration tools'],
      features: [
        'Increased Visibility (Higher placement, Priority matching)',
        'AI Career Assistant (Proposals, Profile, Resume)',
        'Advanced Analytics (Profile views, Skill demand)',
        'Verified Professional Badge (Trust enhancement)'
      ]
    },
    {
      name: 'Premium (1 Year)',
      price: '$100',
      period: '= 5000 BPs',
      description: 'Everything in Free PLUS:',
      limits: ['100 applications/month', 'Unlimited portfolio uploads', 'Priority messaging', 'Personal project workspace', 'Collaboration tools'],
      features: [
        'Increased Visibility (Higher placement, Priority matching)',
        'AI Career Assistant (Proposals, Profile, Resume)',
        'Advanced Analytics (Profile views, Skill demand)',
        'Verified Professional Badge (Trust enhancement)'
      ]
    }
  ];

  const employerPlans = [
    {
      name: 'Free Plan',
      price: '$0',
      period: '/month',
      description: 'Best for small startups, individual clients, first-time employers.',
      limits: ['10 invites/month', 'Basic analytics only'],
      features: [
        '2 active job posts',
        'Basic freelancer search',
        'Standard messaging',
        'Limited AI matching',
        'Basic applicant management',
        'Company profile',
        'Community support'
      ]
    },
    {
      name: 'Professional Plan',
      price: '$4.99',
      period: '/month',
      highlight: true,
      description: 'Best for growing startups, remote teams, small businesses.',
      limits: ['100 invites/month'],
      features: [
        '15 active job posts',
        'Advanced talent filters',
        'AI candidate recommendations & summaries',
        'Verified employer badge',
        'Priority job visibility',
        'Video meetings & Collab workspace',
        'Advanced messaging tools',
        'Hiring analytics dashboard',
        'Shortlist management'
      ]
    },
    {
      name: 'Business Plan',
      price: '$9.99',
      period: '/month',
      description: 'Best for agencies, recruitment firms, medium companies.',
      limits: ['Unlimited invites'],
      features: [
        'Unlimited job posts',
        'Multi-admin hiring teams',
        'Talent pipeline management',
        'AI hiring insights',
        'Team collaboration dashboards',
        'Custom company branding',
        'Bulk invitations',
        'Advanced analytics & productivity tracking',
        'Shared project workspaces',
        'Priority support'
      ]
    },
    {
      name: 'Enterprise Plan',
      price: '$25',
      period: '/month',
      description: 'Best for corporations, international orgs.',
      limits: ['Dedicated infrastructure support'],
      features: [
        'Dedicated account manager',
        'Custom AI models',
        'API & HR/payroll integrations',
        'SSO authentication',
        'Enterprise security controls & Audit logs',
        'Advanced compliance tools',
        'Global contract management',
        'White-label collaboration systems',
        'Enterprise analytics'
      ]
    }
  ];

  const activePlans = isEmployerSide ? employerPlans : freelancerPlans;

  return (
    <div style={{ padding: '2rem', backgroundColor: '#f8fafc', minHeight: '100vh', fontFamily: 'system-ui, -apple-system, sans-serif' }}>
      <header style={{ marginBottom: '3rem', textAlign: 'center', maxWidth: '800px', margin: '0 auto 3rem' }}>
        <div style={{ 
          display: 'inline-flex', 
          alignItems: 'center', 
          gap: '8px', 
          backgroundColor: 'rgba(13, 76, 122, 0.1)', 
          padding: '6px 16px', 
          borderRadius: '20px', 
          fontSize: '13px', 
          fontWeight: 700, 
          color: '#0D4C7A',
          marginBottom: '1rem'
        }}>
          <Trophy size={14} /> ROLE-SPECIFIC PREMIUM ACCESS
        </div>
        <h1 style={{ fontSize: '2rem', fontWeight: 800, color: '#0f172a', marginBottom: '1rem' }}>
          {isEmployerSide ? 'WorkSphere Employer Premium Plans' : 'Professional Talent Plans'}
        </h1>
        <p style={{ color: '#64748b', fontSize: '1rem', lineHeight: 1.6 }}>
          Choose the plan that fits your goals. Unlock premium tools, better visibility, and advanced analytics.
        </p>
      </header>

      {/* Subscription Tier Cards */}
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: `repeat(auto-fit, minmax(280px, 1fr))`, 
        gap: '1.5rem', 
        maxWidth: '1200px', 
        margin: '0 auto 4rem' 
      }}>
        {activePlans.map((plan, index) => (
          <div key={index} style={{ 
            backgroundColor: 'white', 
            borderRadius: '20px', 
            padding: '2rem', 
            border: plan.highlight ? '2px solid #00A878' : '1px solid #e2e8f0',
            boxShadow: plan.highlight ? '0 10px 25px -5px rgba(0, 168, 120, 0.15)' : '0 4px 6px -1px rgba(0,0,0,0.05)',
            position: 'relative',
            display: 'flex',
            flexDirection: 'column'
          }}>
            {plan.highlight && (
              <div style={{ 
                position: 'absolute', 
                top: '-14px', 
                left: '50%',
                transform: 'translateX(-50%)',
                backgroundColor: '#00A878', 
                color: 'white', 
                padding: '4px 16px', 
                borderRadius: '20px', 
                fontSize: '12px', 
                fontWeight: 700,
                display: 'flex',
                alignItems: 'center',
                gap: '4px',
                whiteSpace: 'nowrap'
              }}>
                <Sparkles size={12} /> BEST VALUE
              </div>
            )}
            
            <h2 style={{ fontSize: '1.25rem', fontWeight: 700, color: '#0f172a', marginBottom: '0.5rem', textAlign: 'center' }}>{plan.name}</h2>
            <div style={{ textAlign: 'center', marginBottom: '1rem' }}>
              <span style={{ fontSize: '2.5rem', fontWeight: 800, color: '#0f172a' }}>{plan.price}</span>
              <span style={{ fontSize: '0.875rem', color: '#64748b', fontWeight: 500, marginLeft: '4px' }}>{plan.period}</span>
            </div>

            <p style={{ fontSize: '0.875rem', color: '#475569', textAlign: 'center', marginBottom: '1.5rem', lineHeight: 1.5, minHeight: '40px' }}>
              {plan.description}
            </p>
            
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 700, fontSize: '0.875rem', color: '#0f172a', marginBottom: '0.75rem' }}>Limits & Workspaces:</div>
              <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 1.5rem 0' }}>
                {plan.limits.map((limit: string, i: number) => (
                  <li key={i} style={{ display: 'flex', gap: '8px', marginBottom: '8px', fontSize: '0.875rem', color: '#64748b' }}>
                    <ShieldCheck size={16} color="#0D4C7A" style={{ flexShrink: 0, marginTop: '2px' }} /> 
                    <span style={{ lineHeight: 1.4 }}>{limit}</span>
                  </li>
                ))}
              </ul>

              <div style={{ fontWeight: 700, fontSize: '0.875rem', color: '#0f172a', marginBottom: '0.75rem' }}>Core Features:</div>
              <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 2rem 0' }}>
                {plan.features.map((feature: string, i: number) => (
                  <li key={i} style={{ display: 'flex', gap: '8px', marginBottom: '8px', fontSize: '0.875rem', color: '#475569' }}>
                    <Check size={16} color="#00A878" style={{ flexShrink: 0, marginTop: '2px' }} /> 
                    <span style={{ lineHeight: 1.4 }}>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <button style={{ 
              width: '100%', 
              padding: '0.875rem', 
              borderRadius: '10px', 
              border: plan.highlight ? 'none' : '1px solid #cbd5e1', 
              backgroundColor: plan.highlight ? '#00A878' : 'transparent', 
              color: plan.highlight ? 'white' : '#0f172a', 
              fontWeight: 700, 
              cursor: 'pointer',
              fontSize: '0.95rem',
              transition: 'all 0.2s'
            }}>
              {plan.price === '$0' ? 'Current Plan' : 'Select Plan'}
            </button>
          </div>
        ))}
      </div>

      {/* BP Top-up Shop - Only visible for Professionals/Researchers */}
      {!isEmployerSide && (
        <div style={{ maxWidth: '900px', margin: '0 auto', backgroundColor: 'white', borderRadius: '24px', padding: '3rem', border: '1px solid #e2e8f0' }}>
          <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', color: '#f59e0b', marginBottom: '8px', fontWeight: 700 }}>
              <Star size={20} fill="currentColor" /> Bidding Point Packs
            </div>
            <h2 style={{ fontSize: '1.75rem', fontWeight: 800, color: '#0f172a', marginBottom: '8px' }}>
              Refill Your Bidding Points
            </h2>
            <p style={{ color: '#64748b', fontSize: '0.95rem' }}>Boost your visibility with our updated BP rates.</p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1rem' }}>
            {bpPackages.map((pkg) => (
              <div key={pkg.id} style={{ 
                backgroundColor: '#f8fafc', 
                borderRadius: '16px', 
                padding: '1.25rem', 
                border: '1px solid #e2e8f0',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                transition: 'transform 0.2s',
                cursor: 'pointer'
              }}>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '4px' }}>
                    <Zap size={16} color="#f59e0b" fill="#f59e0b" />
                    <span style={{ fontSize: '1.1rem', fontWeight: 800, color: '#0f172a' }}>{pkg.tokens}</span>
                  </div>
                  <p style={{ fontSize: '0.8rem', color: '#64748b', margin: 0 }}>{pkg.description}</p>
                </div>
                
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontSize: '1.25rem', fontWeight: 800, color: '#0f172a', marginBottom: '6px' }}>{pkg.price}</div>
                  <button style={{ 
                    backgroundColor: '#0D4C7A', 
                    color: 'white', 
                    border: 'none', 
                    borderRadius: '8px', 
                    padding: '6px 12px', 
                    fontSize: '0.8rem', 
                    fontWeight: 600,
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px'
                  }}>
                    <ShoppingCart size={12} /> Buy
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <div style={{ marginTop: '3rem', textAlign: 'center', display: 'flex', justifyContent: 'center', gap: '2rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#64748b', fontSize: '0.85rem' }}>
          <ShieldCheck size={16} /> Secure Payment Processing
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#64748b', fontSize: '0.85rem' }}>
          <Zap size={16} /> Instant Account Upgrade
        </div>
      </div>
    </div>
  );
}
