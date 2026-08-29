'use client';

import { Suspense, useCallback, useEffect, useRef, useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { Check, Zap, ShoppingCart, ShieldCheck, Sparkles, Trophy, Star, Loader2, LayoutGrid, Receipt, Wallet } from 'lucide-react';
import { useWorkspaceContext } from '@/context/WorkspaceContext';
import type { UserPurchase } from '@/lib/profiles/purchases';
import { formatPlanDisplayName, resolveSubscriptionPlanKey } from '@/lib/stripe/plans';

type SubscriptionTab = 'browse' | 'my-plans';

type MyPlansResponse = {
  is_subscribed: boolean;
  bidding_points: number;
  purchases: UserPurchase[];
  subscriptionPurchases: UserPurchase[];
  bpTopUpPurchases: UserPurchase[];
  activeSubscription: UserPurchase | null;
  freePlan: { name: string; status: string };
};

function formatPurchaseAmount(cents: number | null, currency: string) {
  if (cents == null) return '—';
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: currency.toLowerCase(),
  }).format(cents / 100);
}

function formatPurchaseDate(iso: string) {
  return new Date(iso).toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

function SubscriptionPageContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { activeRole, sessionUser, refreshWallet } = useWorkspaceContext();
  const [currentPlan, setCurrentPlan] = useState('free');
  const [loadingPlan, setLoadingPlan] = useState<string | null>(null);
  const [loadingBp, setLoadingBp] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [confirmingPayment, setConfirmingPayment] = useState(false);
  const confirmedSessionRef = useRef<string | null>(null);
  const [activeTab, setActiveTab] = useState<SubscriptionTab>('browse');
  const [myPlans, setMyPlans] = useState<MyPlansResponse | null>(null);
  const [loadingMyPlans, setLoadingMyPlans] = useState(false);
  
  const isEmployerSide = activeRole === 'employer' || activeRole === 'organization';
  const isSubscribed = Boolean(sessionUser?.is_subscribed);

  const fetchMyPlans = useCallback(async () => {
    setLoadingMyPlans(true);
    try {
      const res = await fetch('/api/subscriptions/my-plans');
      if (res.ok) {
        setMyPlans(await res.json());
      }
    } catch (err) {
      console.error('Failed to load my plans:', err);
    } finally {
      setLoadingMyPlans(false);
    }
  }, []);

  useEffect(() => {
    void fetchMyPlans();
  }, [fetchMyPlans]);

  useEffect(() => {
    if (activeTab === 'my-plans') {
      void fetchMyPlans();
    }
  }, [activeTab, fetchMyPlans]);

  useEffect(() => {
    setCurrentPlan(isSubscribed ? 'premium' : 'free');
  }, [isSubscribed]);

  useEffect(() => {
    const success = searchParams.get('success');
    const sessionId = searchParams.get('session_id');

    if (success !== 'true' || !sessionId) return;
    if (confirmedSessionRef.current === sessionId) return;
    confirmedSessionRef.current = sessionId;

    setConfirmingPayment(true);
    setError(null);

    (async () => {
      try {
        const res = await fetch('/api/checkout/confirm', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ sessionId }),
        });
        const data = await res.json();

        if (!res.ok) {
          throw new Error(data.error || 'Failed to confirm payment');
        }

        await refreshWallet();
        await fetchMyPlans();

        const parts: string[] = ['Payment successful! Your account has been updated.'];
        if (data.isSubscribed) parts.push('Premium is now active.');
        if (data.bpsGranted > 0) parts.push(`${data.bpsGranted} BPs were added to your wallet.`);
        if (typeof data.biddingPoints === 'number') {
          parts.push(`Wallet balance: ${data.biddingPoints} BPs.`);
        }

        setSuccessMessage(parts.join(' '));
        setCurrentPlan('premium');
        setActiveTab('my-plans');
        router.replace('/dashboard/subscription');
      } catch (err: unknown) {
        const message = err instanceof Error ? err.message : 'Could not confirm payment';
        setError(message);
      } finally {
        setConfirmingPayment(false);
      }
    })();
  }, [searchParams, refreshWallet, router, fetchMyPlans]);

  // --- Stripe Checkout handler for subscription plans ---
  const handlePlanCheckout = async (planName: string, priceInDollars: number) => {
    if (priceInDollars === 0) return; // Free plan — no checkout needed

    setLoadingPlan(planName);
    setError(null);

    try {
      const res = await fetch('/api/checkout/session', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          mode: 'subscription',
          planName: `WorkSphere ${planName}`,
          amountInCents: Math.round(priceInDollars * 100),
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Failed to create checkout session');
      }

      if (data.url) {
        window.location.href = data.url;
      }
    } catch (err: any) {
      console.error('Checkout error:', err);
      setError(err.message || 'Something went wrong. Please try again.');
    } finally {
      setLoadingPlan(null);
    }
  };

  // --- Stripe Checkout handler for BP top-up (one-time payment) ---
  const handleBpPurchase = async (pkgId: string, pkgTokens: string, priceStr: string) => {
    setLoadingBp(pkgId);
    setError(null);

    // Parse "$5" -> 500 cents
    const priceNum = parseFloat(priceStr.replace('$', ''));
    const amountInCents = Math.round(priceNum * 100);

    try {
      const res = await fetch('/api/checkout/session', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          mode: 'payment',
          planName: `WorkSphere BP Top-up: ${pkgTokens}`,
          amountInCents,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Failed to create checkout session');
      }

      if (data.url) {
        window.location.href = data.url;
      }
    } catch (err: any) {
      console.error('BP purchase error:', err);
      setError(err.message || 'Something went wrong. Please try again.');
    } finally {
      setLoadingBp(null);
    }
  };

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
      priceNum: 0,
      period: '/month',
      description: 'Best for students, beginners, casual freelancers, first-time users.',
      limits: ['10 applications/month', 'Limited profile insights', 'Standard visibility'],
      features: [
        'Buy BP packs below to boost bid visibility',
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
      priceNum: 9.99,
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
      priceNum: 25,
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
      priceNum: 45,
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
      priceNum: 100,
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
      priceNum: 0,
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
      priceNum: 4.99,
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
      priceNum: 9.99,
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
      priceNum: 25,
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

  const orderedSubscriptionPurchases = [...(myPlans?.subscriptionPurchases ?? [])].sort(
    (a, b) => new Date(a.purchasedAt).getTime() - new Date(b.purchasedAt).getTime()
  );

  const activatedPlanKeys = new Set(
    orderedSubscriptionPurchases
      .map((purchase) => resolveSubscriptionPlanKey(purchase.planName))
      .filter((key): key is string => Boolean(key))
  );

  return (
    <div className="page-padding subscription-page">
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
        <h1 style={{ fontSize: 'clamp(1.5rem, 4vw, 2rem)', fontWeight: 800, color: '#0f172a', marginBottom: '1rem' }}>
          {isEmployerSide ? 'WorkSphere Employer Premium Plans' : 'Professional Talent Plans'}
        </h1>
        <p style={{ color: '#64748b', fontSize: '1rem', lineHeight: 1.6 }}>
          Choose the plan that fits your goals. Unlock premium tools, better visibility, and advanced analytics.
        </p>
      </header>

      {confirmingPayment && (
        <div style={{
          maxWidth: '1200px',
          margin: '0 auto 1.5rem',
          padding: '1rem 1.5rem',
          backgroundColor: '#eff6ff',
          border: '1px solid #bfdbfe',
          borderRadius: '12px',
          color: '#1d4ed8',
          fontSize: '0.9rem',
          fontWeight: 500,
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
        }}>
          <Loader2 size={16} style={{ animation: 'spin 1s linear infinite' }} />
          Confirming your payment and updating your account…
        </div>
      )}

      {successMessage && (
        <div style={{
          maxWidth: '1200px',
          margin: '0 auto 1.5rem',
          padding: '1rem 1.5rem',
          backgroundColor: '#ecfdf5',
          border: '1px solid #bbf7d0',
          borderRadius: '12px',
          color: '#047857',
          fontSize: '0.9rem',
          fontWeight: 500,
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
        }}>
          <Check size={16} />
          {successMessage}
        </div>
      )}

      {/* Error Banner */}
      {error && (
        <div style={{
          maxWidth: '1200px',
          margin: '0 auto 1.5rem',
          padding: '1rem 1.5rem',
          backgroundColor: '#fef2f2',
          border: '1px solid #fecaca',
          borderRadius: '12px',
          color: '#dc2626',
          fontSize: '0.9rem',
          fontWeight: 500,
          display: 'flex',
          alignItems: 'center',
          gap: '8px'
        }}>
          <span>⚠</span> {error}
          <button
            onClick={() => setError(null)}
            style={{ marginLeft: 'auto', background: 'none', border: 'none', cursor: 'pointer', color: '#dc2626', fontWeight: 700, fontSize: '1rem' }}
          >
            ✕
          </button>
        </div>
      )}

      <div className="subscription-tabs-wrap">
        <div className="subscription-tabs" role="tablist" aria-label="Premium plans sections">
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'browse'}
            className={`subscription-tab${activeTab === 'browse' ? ' active' : ''}`}
            onClick={() => setActiveTab('browse')}
          >
            <LayoutGrid size={16} />
            Subscriptions &amp; Plans
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'my-plans'}
            className={`subscription-tab${activeTab === 'my-plans' ? ' active' : ''}`}
            onClick={() => setActiveTab('my-plans')}
          >
            <Receipt size={16} />
            My Plans
            {(myPlans?.subscriptionPurchases.length ?? 0) > 0 && (
              <span className="subscription-tab-badge">{myPlans!.subscriptionPurchases.length}</span>
            )}
          </button>
        </div>
      </div>

      {activeTab === 'browse' ? (
      <>
      {/* Subscription Tier Cards */}
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: `repeat(auto-fit, minmax(min(100%, 260px), 1fr))`, 
        gap: '1.5rem', 
        maxWidth: '1200px', 
        margin: '0 auto 4rem' 
      }}>
        {activePlans.map((plan, index) => {
          const isFree = plan.priceNum === 0;
          const isAlreadyActivated =
            !isFree && activatedPlanKeys.has(resolveSubscriptionPlanKey(plan.name) ?? '');
          const isCurrentPlan = isFree ? !isSubscribed : isAlreadyActivated;
          const isLoading = loadingPlan === plan.name;

          return (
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

              <button
                disabled={isCurrentPlan || isLoading || !!loadingPlan}
                onClick={() => handlePlanCheckout(plan.name, plan.priceNum)}
                style={{ 
                  width: '100%', 
                  padding: '0.875rem', 
                  borderRadius: '10px', 
                  border: plan.highlight ? 'none' : '1px solid #cbd5e1', 
                  backgroundColor: isCurrentPlan
                    ? '#e2e8f0'
                    : plan.highlight ? '#00A878' : 'transparent', 
                  color: isCurrentPlan
                    ? '#94a3b8'
                    : plan.highlight ? 'white' : '#0f172a', 
                  fontWeight: 700, 
                  cursor: isCurrentPlan || isLoading ? 'not-allowed' : 'pointer',
                  fontSize: '0.95rem',
                  transition: 'all 0.2s',
                  opacity: (loadingPlan && !isLoading) ? 0.5 : 1,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '8px'
                }}
              >
                {isLoading && <Loader2 size={18} style={{ animation: 'spin 1s linear infinite' }} />}
                {isCurrentPlan ? (isAlreadyActivated ? 'Activated' : 'Current Plan') : isLoading ? 'Redirecting to Stripe...' : isFree ? 'Free Plan' : 'Subscribe Now'}
              </button>
            </div>
          );
        })}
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
            {bpPackages.map((pkg) => {
              const isBpLoading = loadingBp === pkg.id;
              return (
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
                    <button
                      disabled={isBpLoading || !!loadingBp}
                      onClick={() => handleBpPurchase(pkg.id, pkg.tokens, pkg.price)}
                      style={{ 
                        backgroundColor: isBpLoading ? '#64748b' : '#0D4C7A', 
                        color: 'white', 
                        border: 'none', 
                        borderRadius: '8px', 
                        padding: '6px 12px', 
                        fontSize: '0.8rem', 
                        fontWeight: 600,
                        cursor: isBpLoading ? 'not-allowed' : 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '4px',
                        opacity: (loadingBp && !isBpLoading) ? 0.5 : 1,
                        transition: 'all 0.2s'
                      }}
                    >
                      {isBpLoading
                        ? <><Loader2 size={12} style={{ animation: 'spin 1s linear infinite' }} /> Wait...</>
                        : <><ShoppingCart size={12} /> Buy</>
                      }
                    </button>
                  </div>
                </div>
              );
            })}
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
      </>
      ) : (
        <div className="subscription-my-plans" style={{ maxWidth: '900px', margin: '0 auto 4rem' }}>
          {loadingMyPlans ? (
            <div className="subscription-my-plans-empty">
              <Loader2 size={24} style={{ animation: 'spin 1s linear infinite' }} />
              <p>Loading your plans…</p>
            </div>
          ) : (
            <>
              <div className="subscription-my-plans-summary">
                <div className="subscription-summary-card">
                  <span className="subscription-summary-label">Wallet balance</span>
                  <strong>{myPlans?.bidding_points ?? sessionUser?.bidding_points ?? 0} BPs</strong>
                </div>
                <div className="subscription-summary-card">
                  <span className="subscription-summary-label">Membership</span>
                  <strong>{myPlans?.is_subscribed ? 'Premium Active' : 'Free Plan'}</strong>
                </div>
              </div>

              <div className={`subscription-plan-card${!myPlans?.is_subscribed ? ' active' : ''}`}>
                <div>
                  <h3>{myPlans?.freePlan.name ?? 'Free Plan'}</h3>
                  <p>Default workspace access with standard limits.</p>
                </div>
                <span className={`subscription-status-pill${!myPlans?.is_subscribed ? ' active' : ''}`}>
                  {!myPlans?.is_subscribed ? 'Active' : 'Included'}
                </span>
              </div>

              <h3 className="subscription-history-title">
                Your purchased plans
                {orderedSubscriptionPurchases.length > 0 && (
                  <span className="subscription-owned-count">
                    {orderedSubscriptionPurchases.length} total
                  </span>
                )}
              </h3>

              {orderedSubscriptionPurchases.length === 0 ? (
                <div className="subscription-my-plans-empty">
                  <Wallet size={28} color="#94a3b8" />
                  <p>No subscription plans purchased yet.</p>
                  <button type="button" className="subscription-browse-link" onClick={() => setActiveTab('browse')}>
                    Browse plans to subscribe
                  </button>
                </div>
              ) : (
                <div className="subscription-owned-plans-list">
                  {orderedSubscriptionPurchases.map((purchase, index) => (
                    <div
                      key={purchase.id}
                      className="subscription-owned-plan active"
                    >
                      <span className="subscription-owned-plan-index">{index + 1}.</span>
                      <div className="subscription-owned-plan-body">
                        <strong>{formatPlanDisplayName(purchase.planName)}</strong>
                        <p>
                          {formatPurchaseDate(purchase.purchasedAt)}
                          {' · '}
                          {formatPurchaseAmount(purchase.amountCents, purchase.currency)}
                        </p>
                        {purchase.bpsGranted > 0 && (
                          <p className="subscription-plan-meta">+{purchase.bpsGranted} BPs included</p>
                        )}
                      </div>
                      <span className="subscription-status-pill active">
                        Activated
                      </span>
                    </div>
                  ))}
                </div>
              )}

              {(myPlans?.bpTopUpPurchases.length ?? 0) > 0 && (
                <>
                  <h3 className="subscription-history-title">BP top-ups</h3>
                  <div className="subscription-history-list">
                    {myPlans!.bpTopUpPurchases.map((purchase) => (
                      <div key={purchase.id} className="subscription-history-item">
                        <div>
                          <strong>{formatPlanDisplayName(purchase.planName)}</strong>
                          <p>
                            {formatPurchaseDate(purchase.purchasedAt)}
                            {' · '}
                            {formatPurchaseAmount(purchase.amountCents, purchase.currency)}
                          </p>
                          {purchase.bpsGranted > 0 && (
                            <p className="subscription-plan-meta">+{purchase.bpsGranted} BPs</p>
                          )}
                        </div>
                        <span className="subscription-status-pill completed">Completed</span>
                      </div>
                    ))}
                  </div>
                </>
              )}
            </>
          )}
        </div>
      )}

      {/* Spinner keyframe animation */}
      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}

export default function SubscriptionPage() {
  return (
    <Suspense fallback={
      <div style={{ padding: '2rem', textAlign: 'center', color: '#64748b' }}>
        Loading plans…
      </div>
    }>
      <SubscriptionPageContent />
    </Suspense>
  );
}
