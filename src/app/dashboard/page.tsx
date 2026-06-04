'use client'

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useWorkspace } from '@/context/WorkspaceContext';
import EmployerPostModal from '@/components/dashboard/EmployerPostModal';
import TalentPostModal from '@/components/dashboard/TalentPostModal';

// Views for different roles
import ProfessionalView from '@/components/dashboard/ProfessionalView';
import EmployerView from '@/components/dashboard/EmployerView';
import OrganizationView from '@/components/dashboard/OrganizationView';
import ResearcherView from '@/components/dashboard/ResearcherView';

export default function DashboardRootLayout() {
  const { activeRole, sessionUser } = useWorkspace();
  const router = useRouter();
  const [checkingProfile, setCheckingProfile] = useState(true);
  const [isSubscribedUser, setIsSubscribedUser] = useState(false);
  
  // Single visibility state toggle for the job creation workspace form
  const [isEmployerFormOpen, setIsEmployerFormOpen] = useState(false);
  const [isTalentFormOpen, setIsTalentFormOpen] = useState(false);

  /* -------------------------------------------------------------
     SECURITY GATING: FIRST-TIME GOOGLE ONBOARDING INTERCEPTOR
     ------------------------------------------------------------- */
  useEffect(() => {
    // If the workspace context hasn't loaded the user session yet, wait for it
    if (sessionUser === undefined) return;

    // If there's no active user session whatsoever, push them back to login screen
    if (!sessionUser) {
      router.push('/login');
      return;
    }

    const verifyProfileRegistration = async () => {
      try {
        // Query our clean profile verification api using the session ID
        const response = await fetch(`/api/profile-check?id=${sessionUser.id}`);
        
        if (!response.ok) {
          // If the profile row isn't created yet, drop them to onboarding registration
          router.push('/onboarding');
          return;
        }

        const profileStatus = await response.json();

        if (!profileStatus || !profileStatus.has_completed_onboarding) {
          router.push('/onboarding');
        } else {
          // Store subscription state globally for premium UI logic
          setIsSubscribedUser(!!profileStatus.is_subscribed);
          setCheckingProfile(false); 
        }
      } catch (err) {
        console.error("Workspace configuration clearance check failed:", err);
        setCheckingProfile(false); // Fallback to avoid complete dashboard deadlock on network glitches
      }
    };

    verifyProfileRegistration();
  }, [sessionUser, router]);

  const renderActiveView = () => {
    switch (activeRole) {
      case 'employer':
        return <EmployerView isPremium={isSubscribedUser} />;
      case 'researcher':
        return <ResearcherView />;
      case 'organization':
        return <OrganizationView isPremium={isSubscribedUser} />;
      case 'professional':
      default:
        return <ProfessionalView />;
    }
  };

  // Banner Configuration Helper
  const getBannerConfig = () => {
    if (activeRole === 'employer' || activeRole === 'organization') {
      return {
        title: "Talent Acquisition Hub",
        statement: isSubscribedUser 
          ? "AI Matchmaking Active: Showing high-trust premium candidates." 
          : "You have 24 matches based on your criteria. Upgrade to unlock verified high-trust views.",
        buttonText: "+ Post New Job",
        onClick: () => setIsEmployerFormOpen(true),
        color: "#10b981",
        hoverColor: "#059669"
      };
    } else if (activeRole === 'professional') {
      return {
        title: "Career Command Centre",
        statement: "Your profile has been viewed 47 times this week. 3 new opportunities match your skills.",
        buttonText: "+ Update Availability",
        onClick: () => setIsTalentFormOpen(true),
        color: "#00A878",
        hoverColor: "#008a62"
      };
    } else if (activeRole === 'researcher') {
      return {
        title: "Research & Collaboration Hub",
        statement: "2 new collaboration requests and 1 grant opportunity match your expertise.",
        buttonText: "+ Post a Research Project",
        onClick: () => setIsTalentFormOpen(true),
        color: "#0D4C7A",
        hoverColor: "#093D63"
      };
    }
    return null;
  };

  const config = getBannerConfig();

  // Loading Screen State to mask transition layout shifts while checking registration status
  if (checkingProfile) {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '100vh', backgroundColor: '#fcfbfa', fontFamily: 'sans-serif' }}>
        <div style={{ width: '40px', height: '40px', border: '3px solid #e2e8f0', borderTopColor: '#0f172a', borderRadius: '50%', animation: 'spin 1s linear infinite' }} />
        <p style={{ marginTop: '1rem', color: '#64748b', fontSize: '14px', fontWeight: 500 }}>Synchronizing secure profile workspace rails...</p>
        <style jsx global>{`
          @keyframes spin { to { transform: rotate(360deg); } }
        `}</style>
      </div>
    );
  }

  return (
    <div style={{ padding: '2rem', backgroundColor: '#fcfbfa', minHeight: '100vh' }}>
      
      {/* -------------------------------------------------------------
          DASHBOARD HEADER BANNER (Shared Design System)
          ------------------------------------------------------------- */}
      {config && (
        <div style={{ marginBottom: '2.5rem', display: 'flex', flexDirection: 'column', gap: '1.5rem', maxWidth: '1400px', margin: '0 auto', width: '100%' }}>
          {/* Main Context Title Row */}
          <div>
            <h1 style={{ fontSize: '1.5rem', fontWeight: 900, color: '#0f172a', margin: 0 }}>
              {activeRole ? activeRole.charAt(0).toUpperCase() + activeRole.slice(1) : 'User'} Dashboard
            </h1>
            <p style={{ fontSize: '14px', color: '#64748b', marginTop: '4px' }}>
              {activeRole === 'employer' || activeRole === 'organization' ? 'Manage open vacancies, evaluate bids, and track team recruitments.' : 'Sustain your metrics, stake BPs, and manage your professional reputation.'}
            </p>
          </div>

          {/* Premium Banner - SPLIT LAYOUT (Title/Statement Left, Button Right) */}
          <div style={{ 
            width: '100%', 
            backgroundColor: '#0f172a', 
            border: '1px solid #1e293b', 
            color: 'white', 
            padding: '2rem 3rem', 
            borderRadius: '24px', 
            boxShadow: '0 20px 40px -10px rgba(0, 0, 0, 0.25)', 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'space-between', 
            position: 'relative', 
            overflow: 'hidden' 
          }}>
            {/* Left Side Content */}
            <div style={{ zIndex: 10, display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
              <h2 style={{ fontSize: '1.26rem', fontWeight: 900, letterSpacing: '-0.02em', margin: 0, color: 'white' }}>{config.title}</h2>
              <p style={{ fontSize: '0.95rem', color: '#94a3b8', fontWeight: 500, maxWidth: '40rem', margin: 0 }}>
                {config.statement}
              </p>
            </div>

            {/* Right Side Button */}
            <button
              type="button"
              onClick={config.onClick}
              style={{
                zIndex: 10,
                backgroundColor: config.color,
                color: 'white',
                fontSize: '0.85rem',
                fontWeight: 900,
                padding: '0.85rem 2.1rem',
                borderRadius: '14px',
                border: 'none',
                boxShadow: `0 0 30px ${config.color}26`,
                transition: 'all 0.2s',
                display: 'flex',
                alignItems: 'center',
                gap: '0.6rem',
                cursor: 'pointer',
                whiteSpace: 'nowrap'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = config.hoverColor;
                e.currentTarget.style.transform = 'scale(1.03)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = config.color;
                e.currentTarget.style.transform = 'scale(1)';
              }}
            >
              {config.buttonText}
            </button>

            {/* Premium Decorative elements */}
            <div style={{ position: 'absolute', right: '-80px', bottom: '-80px', width: '320px', height: '320px', backgroundColor: `${config.color}1a`, borderRadius: '50%', filter: 'blur(100px)', pointerEvents: 'none' }} />
            <div style={{ position: 'absolute', left: '-80px', top: '-80px', width: '320px', height: '320px', backgroundColor: 'rgba(255, 255, 255, 0.03)', borderRadius: '50%', filter: 'blur(80px)', pointerEvents: 'none' }} />
          </div>
        </div>
      )}

      {/* -------------------------------------------------------------
          CORE PERFORMANCE PANELS
         ------------------------------------------------------------- */}
      <div style={{ width: '100%', maxWidth: '1400px', margin: '2.5rem auto 0' }}>
        {renderActiveView()}
      </div>

      {/* MODAL CONTEXT INJECTION OUTLETS */}
      {isEmployerFormOpen && (
        <EmployerPostModal 
          onClose={() => setIsEmployerFormOpen(false)} 
          sessionUser={sessionUser}
          activeRole={activeRole}
        />
      )}

      {isTalentFormOpen && (
        <TalentPostModal 
          onClose={() => setIsTalentFormOpen(false)} 
          sessionUser={sessionUser}
          activeRole={activeRole}
        />
      )}

    </div>
  );
}