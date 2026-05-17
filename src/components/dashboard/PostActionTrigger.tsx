'use client';

import React, { useState } from 'react';
import { useWorkspaceContext } from '@/context/WorkspaceContext';
import EmployerPostModal from './EmployerPostModal';
import TalentPostModal from './TalentPostModal';

export default function PostActionTrigger() {
  const { activeRole } = useWorkspaceContext();
  const [isEmployerModalOpen, setIsEmployerModalOpen] = useState(false);
  const [isTalentModalOpen, setIsTalentModalOpen] = useState(false);

  // Mock sessionUser for demonstration (In production this comes from Auth)
  const sessionUser = {
    id: 'user_dev_01',
    name: 'John Doe',
    companyName: 'GlobalTech Solutions',
    talentProgression: { currentLevel: 3 },
    employerProgression: { currentTier: 'VIP Client/Recruiter' }
  };

  // 1. Context Switch: Client Accounts (Employer / Organization)
  if (activeRole === 'employer' || activeRole === 'organization') {
    return (
      <>
        <div style={{ display: 'flex', gap: '12px', marginBottom: '24px' }}>
          <button
            onClick={() => setIsEmployerModalOpen(true)}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              backgroundColor: '#02416c',
              color: 'white',
              fontSize: '12px',
              fontWeight: 700,
              padding: '10px 18px',
              borderRadius: '12px',
              border: 'none',
              cursor: 'pointer',
              boxShadow: '0 1px 2px rgba(0,0,0,0.05)',
              transition: 'all 0.2s'
            }}
            onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#0f172a'}
            onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#02416c'}
          >
            💼 Post a New Job / Vacancy
          </button>
        </div>
        
        {isEmployerModalOpen && (
          <EmployerPostModal 
            onClose={() => setIsEmployerModalOpen(false)} 
            sessionUser={sessionUser}
            activeRole={activeRole}
          />
        )}
      </>
    );
  }

  // 2. Context Switch: Talent Accounts (Professional / Researcher)
  if (activeRole === 'professional' || activeRole === 'researcher') {
    return (
      <>
        <div style={{ display: 'flex', gap: '12px', marginBottom: '24px' }}>
          <button
            onClick={() => setIsTalentModalOpen(true)}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              backgroundColor: '#10b981',
              color: 'white',
              fontSize: '12px',
              fontWeight: 700,
              padding: '10px 18px',
              borderRadius: '12px',
              border: 'none',
              cursor: 'pointer',
              boxShadow: '0 1px 2px rgba(0,0,0,0.05)',
              transition: 'all 0.2s'
            }}
            onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#059669'}
            onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#10b981'}
          >
            ✨ Share What's New
          </button>
        </div>

        {isTalentModalOpen && (
          <TalentPostModal 
            onClose={() => setIsTalentModalOpen(false)} 
            sessionUser={sessionUser}
            activeRole={activeRole}
          />
        )}
      </>
    );
  }

  return null;
}
