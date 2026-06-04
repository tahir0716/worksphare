'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { createClient } from '@/lib/supabase/client';

type Role = 'professional' | 'employer' | 'organization' | 'researcher';

interface WorkspaceContextType {
  activeRole: Role;
  setActiveRole: (role: Role) => void;
  isNotificationOpen: boolean;
  setIsNotificationOpen: (open: boolean) => void;
  availableBps: number;
  setAvailableBps: (val: number) => void;
  deductBps: (amount: number) => boolean;
  getActiveBadgeMetadata: () => { label: string; cssClass: string };
  sessionUser: any;
}

const WorkspaceContext = createContext<WorkspaceContextType | undefined>(undefined);

export function WorkspaceProvider({ children }: { children: React.ReactNode }) {
  const [activeRole, setActiveRoleState] = useState<Role>('professional');
  const [isNotificationOpen, setIsNotificationOpen] = useState(false);
  const [availableBps, setAvailableBps] = useState(150);

  const [sessionUser, setSessionUser] = useState<any>(undefined);

  const getActiveBadgeMetadata = () => {
    if (activeRole === 'employer' || activeRole === 'organization') {
      const tier = sessionUser?.employerProgression?.currentTier || 'Client/Recruiter';
      
      const styles: Record<string, string> = {
        'Client/Recruiter': 'bg-[#f1f5f9] text-[#475569] border-[#cbd5e1]',
        'VIP Client/Recruiter': 'bg-[#eff6ff] text-[#2563eb] border-[#bfdbfe] font-semibold',
        'VVIP Client/Recruiter': 'bg-[#f5f3ff] text-[#7c3aed] border-[#ddd6fe] font-bold tracking-wide',
        'MVP': 'bg-[#fff7ed] text-[#ea580c] border-[#fed7aa] font-black uppercase tracking-wider animate-pulse'
      };

      return {
        label: tier,
        cssClass: `border px-2.5 py-1 text-[11px] rounded-md ${styles[tier as string] || styles['Client/Recruiter']}`
      };
    }

    const level = sessionUser?.talentProgression?.currentLevel || 1;
    return {
      label: `Level ${level}`,
      cssClass: 'bg-[#f0fdf4] text-[#16a34a] border border-[#bbf7d0] px-2.5 py-1 text-[11px] rounded-md font-bold'
    };
  };

  // Sync with cookie/DB on mount
  useEffect(() => {
    const cookieRole = document.cookie
      .split('; ')
      .find(row => row.startsWith('worksphere_active_role='))
      ?.split('=')[1] as Role;

    if (cookieRole) {
      setActiveRoleState(cookieRole);
    }

    const fetchSessionUser = async () => {
      try {
        const supabase = createClient();
        const { data: { user } } = await supabase.auth.getUser();
        if (user) {
          const { data: profile } = await supabase
            .from('profiles')
            .select('*')
            .eq('id', user.id)
            .single();

          setSessionUser({
            id: user.id,
            name: profile?.full_name || user.user_metadata?.full_name || user.user_metadata?.name || user.email?.split('@')[0] || 'User',
            companyName: profile?.profile_data?.companyName || 'Verified Partner',
            talentProgression: { currentLevel: profile?.level || 3 },
            employerProgression: { currentTier: profile?.is_subscribed ? 'VIP Client/Recruiter' : 'Client/Recruiter' },
            email: user.email,
            ...profile
          });
        } else {
          setSessionUser(null);
        }
      } catch (err) {
        console.error("Error loading session user:", err);
        setSessionUser(null);
      }
    };
    fetchSessionUser();
  }, []);

  const setActiveRole = async (role: Role) => {
    setActiveRoleState(role);
    
    // Sync with backend persistent state
    try {
      await fetch('/api/auth/role-switch', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ role }),
      });
    } catch (err) {
      console.error("Failed to sync role with backend:", err);
    }
  };

  const deductBps = (amount: number) => {
    if (availableBps >= amount) {
      setAvailableBps(prev => prev - amount);
      return true;
    }
    return false;
  };

  return (
    <WorkspaceContext.Provider value={{ 
      activeRole, 
      setActiveRole, 
      isNotificationOpen, 
      setIsNotificationOpen,
      availableBps,
      setAvailableBps,
      deductBps,
      getActiveBadgeMetadata,
      sessionUser
    }}>
      {children}
    </WorkspaceContext.Provider>
  );
}

export function useWorkspaceContext() {
  const context = useContext(WorkspaceContext);
  if (context === undefined) {
    throw new Error('useWorkspaceContext must be used within a WorkspaceProvider');
  }
  return context;
}

export const useWorkspace = useWorkspaceContext;
