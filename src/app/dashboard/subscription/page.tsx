'use client';

import { useState } from 'react';
import { Check, Zap, ShoppingCart, ShieldCheck, Sparkles, Trophy } from 'lucide-react';
import { useWorkspaceContext } from '@/context/WorkspaceContext';

export default function SubscriptionPage() {
  const { activeRole } = useWorkspaceContext();
  const [currentPlan] = useState('free');

  const isEmployerSide = activeRole === 'employer' || activeRole === 'organization';

  const subscriptionMatrix: any = {
    employer: {
      price: '$4.99',
      billingCycle: 'monthly',
      freeDesc: 'Standard workspace access, basic job posting visibility, and applicant review pipeline.',
      perks: [
        'AI-driven "Find Talent" matching customized to your operational needs (>90% accuracy match)',
        'Zero Bidding Point requirements for active sourcing',
        'Unlimited direct portfolio evaluations',
        'Enterprise workspace pipeline routing'
      ]
    },
    organization: {
      price: '$4.99',
      billingCycle: 'monthly',
      freeDesc: 'Standard workspace access, multi-seat administrative controls, and team pipeline management.',
      perks: [
        'Enterprise workspace pipeline routing',
        'Multi-seat administrative controls',
        'Bulk candidate sourcing tools',
        'Zero BP deduction on verified matches'
      ]
    },
    professional: {
      price: '$9.99',
      billingCycle: 'monthly',
      freeDesc: 'Standard marketplace access, basic profile visibility, and 200 Monthly Bidding Points.',
      perks: [
        '5,000 BPs credited instantly monthly',
        'Priority bid ranking on project proposals',
        'Elite Verification Badge for trust signals',
        'Early access to high-budget project requests'
      ]
    },
    researcher: {
      price: '$9.99',
      billingCycle: 'monthly',
      freeDesc: 'Standard marketplace access, profile visibility, and 200 Monthly Bidding Points.',
      perks: [
        '5,000 BPs credited instantly monthly',
        'Advanced project proposal placements',
        'Full dataset access for market analytics',
        'Academic profile verification & credibility boost'
      ]
    }
  };

  const currentConfig = subscriptionMatrix[activeRole] || subscriptionMatrix.professional;

  const bpPackages = [
    { id: 'pkg_small',  tokens: '500 BPs',   price: '$1', description: 'Quick boost for immediate project bidding' },
    { id: 'pkg_medium', tokens: '1,500 BPs',  price: '$2', description: 'Standard pack for active researchers' },
    { id: 'pkg_large',  tokens: '2,500 BPs',  price: '$3', description: 'Ultimate bundle optimized for team scaling' }
  ];

  return (
    <div style={{ padding: 'var(--space-6)', backgroundColor: '#fcfbfa', minHeight: '100vh' }}>
      <header style={{ marginBottom: 'var(--space-8)', textAlign: 'center', maxWidth: '800px', margin: '0 auto 4rem' }}>
        <div style={{ 
          display: 'inline-flex', 
          alignItems: 'center', 
          gap: '8px', 
          backgroundColor: 'rgba(2, 65, 108, 0.05)', 
          padding: '6px 16px', 
          borderRadius: '20px', 
          fontSize: '12px', 
          fontWeight: 700, 
          color: '#02416c',
          marginBottom: '16px'
        }}>
          <Trophy size={14} /> ROLE-SPECIFIC PREMIUM ACCESS
        </div>
        <h1 style={{ fontSize: '2.5rem', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '16px' }}>
          Tailored for {activeRole.charAt(0).toUpperCase() + activeRole.slice(1)}s
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', lineHeight: 1.6 }}>
          Your premium tier is optimized with asymmetric pricing and custom-built perks to maximize your specific ecosystem outcomes.
        </p>
      </header>

      {/* Subscription Tier Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: 'var(--space-6)', maxWidth: '1000px', margin: '0 auto 5rem' }}>
        {/* Free Plan */}
        <div style={{ 
          backgroundColor: 'white', 
          borderRadius: '24px', 
          padding: 'var(--space-6)', 
          border: '1px solid var(--border)',
          position: 'relative',
          display: 'flex',
          flexDirection: 'column'
        }}>
          <h2 style={{ fontSize: '20px', fontWeight: 700, marginBottom: '8px' }}>Free Basic</h2>
          <div style={{ fontSize: '32px', fontWeight: 800, marginBottom: '24px' }}>$0 <span style={{ fontSize: '14px', color: 'var(--text-secondary)', fontWeight: 500 }}>/ Forever Free</span></div>
          
          <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 32px 0', flex: 1 }}>
            <li style={{ display: 'flex', gap: '10px', marginBottom: '12px', fontSize: '14px', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
              <Check size={18} color="#10b981" style={{ flexShrink: 0 }} /> {currentConfig.freeDesc}
            </li>
          </ul>

          <button disabled style={{ 
            width: '100%', 
            padding: '14px', 
            borderRadius: '12px', 
            border: 'none', 
            backgroundColor: '#f1f5f9', 
            color: '#94a3b8', 
            fontWeight: 700, 
            cursor: 'default' 
          }}>
            Current Plan
          </button>
        </div>

        {/* Premium Plan */}
        <div style={{ 
          backgroundColor: 'white', 
          borderRadius: '24px', 
          padding: 'var(--space-6)', 
          border: '2px solid var(--accent)',
          boxShadow: '0 20px 40px rgba(0, 168, 120, 0.1)',
          position: 'relative',
          display: 'flex',
          flexDirection: 'column'
        }}>
          <div style={{ 
            position: 'absolute', 
            top: '-16px', 
            right: '24px', 
            backgroundColor: 'var(--accent)', 
            color: 'white', 
            padding: '4px 12px', 
            borderRadius: '20px', 
            fontSize: '12px', 
            fontWeight: 700,
            display: 'flex',
            alignItems: 'center',
            gap: '4px'
          }}>
            <Sparkles size={12} /> BEST VALUE
          </div>
          
          <h2 style={{ fontSize: '20px', fontWeight: 700, marginBottom: '8px' }}>Premium Growth</h2>
          <div style={{ fontSize: '32px', fontWeight: 800, marginBottom: '24px' }}>{currentConfig.price} <span style={{ fontSize: '14px', color: 'var(--text-secondary)', fontWeight: 500 }}>/ {currentConfig.billingCycle}</span></div>
          
          <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 32px 0', flex: 1 }}>
            {currentConfig.perks.map((perk: string, i: number) => (
              <li key={i} style={{ display: 'flex', gap: '10px', marginBottom: '12px', fontSize: '14px', fontWeight: 600 }}>
                <Check size={18} color="#10b981" style={{ flexShrink: 0 }} /> {perk}
              </li>
            ))}
          </ul>

          <button className="btn btn-primary" style={{ 
            width: '100%', 
            padding: '14px', 
            borderRadius: '12px', 
            backgroundColor: '#10b981', 
            borderColor: '#10b981', 
            fontWeight: 700 
          }}>
            Subscribe as {activeRole.charAt(0).toUpperCase() + activeRole.slice(1)}
          </button>
        </div>
      </div>

      {/* BP Top-up Shop - Only visible for Professionals/Researchers */}
      {!isEmployerSide && (
        <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 'var(--space-6)' }}>
            <h2 style={{ fontSize: '24px', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '8px' }}>
              Bidding Point Marketplace
            </h2>
            <p style={{ color: 'var(--text-secondary)' }}>Instant standalone BP bundles for ecosystem priority.</p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 'var(--space-4)' }}>
            {bpPackages.map((pkg) => (
              <div key={pkg.id} style={{ 
                backgroundColor: 'white', 
                borderRadius: '20px', 
                padding: 'var(--space-5)', 
                border: '1px solid var(--border)',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
              }}>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                    <Zap size={18} color="var(--warning)" fill="var(--warning)" />
                    <span style={{ fontSize: '18px', fontWeight: 800 }}>{pkg.tokens}</span>
                  </div>
                  <p style={{ fontSize: '12px', color: 'var(--text-secondary)', margin: 0, maxWidth: '180px' }}>{pkg.description}</p>
                </div>
                
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontSize: '20px', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '8px' }}>{pkg.price}</div>
                  <button className="btn btn-secondary" style={{ height: '36px', padding: '0 12px', fontSize: '12px' }}>
                    <ShoppingCart size={14} /> Buy
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <div style={{ marginTop: 'var(--space-8)', textAlign: 'center', display: 'flex', justifyContent: 'center', gap: '32px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-secondary)', fontSize: '13px' }}>
          <ShieldCheck size={18} /> Role-Locked Security
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-secondary)', fontSize: '13px' }}>
          <Zap size={18} /> Zero Deduction Logic
        </div>
      </div>
    </div>
  );
}
