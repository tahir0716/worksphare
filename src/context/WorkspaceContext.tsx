'use client';

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { createClient } from '@/lib/supabase/client';

type Role = 'professional' | 'employer' | 'organization' | 'researcher';

function readBpsFromProfile(profile: Record<string, unknown> | null | undefined): number {
  if (!profile) return 0;
  if (typeof profile.bidding_points === 'number') {
    return Math.max(0, profile.bidding_points);
  }
  const profileData =
    profile.profile_data && typeof profile.profile_data === 'object'
      ? (profile.profile_data as Record<string, unknown>)
      : null;
  if (typeof profileData?.bidding_points === 'number') {
    return Math.max(0, profileData.bidding_points);
  }
  return 0;
}

function readIsSubscribed(profile: Record<string, unknown> | null | undefined): boolean {
  if (!profile) return false;
  if (typeof profile.is_subscribed === 'boolean') return profile.is_subscribed;
  const profileData =
    profile.profile_data && typeof profile.profile_data === 'object'
      ? (profile.profile_data as Record<string, unknown>)
      : null;
  return Boolean(profileData?.is_subscribed);
}

interface WorkspaceContextType {
  activeRole: Role;
  setActiveRole: (role: Role) => void;
  isNotificationOpen: boolean;
  setIsNotificationOpen: (open: boolean) => void;
  availableBps: number;
  setAvailableBps: (val: number) => void;
  deductBps: (amount: number) => boolean;
  refreshWallet: () => Promise<void>;
  getActiveBadgeMetadata: () => { label: string; cssClass: string };
  sessionUser: any;
}

const WorkspaceContext = createContext<WorkspaceContextType | undefined>(undefined);

export function WorkspaceProvider({ children }: { children: React.ReactNode }) {
  const [activeRole, setActiveRoleState] = useState<Role>('professional');
  const [isNotificationOpen, setIsNotificationOpen] = useState(false);
  const [availableBps, setAvailableBps] = useState(0);

  const [sessionUser, setSessionUser] = useState<any>(undefined);

  const applyProfileToSession = useCallback((user: { id: string; email?: string; user_metadata?: Record<string, unknown> }, profile: Record<string, unknown> | null) => {
    const isSubscribed = readIsSubscribed(profile);
    const bps = readBpsFromProfile(profile);

    setAvailableBps(bps);
    setSessionUser({
      id: user.id,
      name:
        profile?.full_name ||
        user.user_metadata?.full_name ||
        user.user_metadata?.name ||
        user.email?.split('@')[0] ||
        'User',
      companyName:
        (profile?.profile_data as Record<string, unknown> | undefined)?.companyName || 'Verified Partner',
      talentProgression: { currentLevel: profile?.level || 1 },
      employerProgression: {
        currentTier: isSubscribed ? 'VIP Client/Recruiter' : 'Client/Recruiter',
      },
      email: user.email,
      is_subscribed: isSubscribed,
      bidding_points: bps,
      ...profile,
    });
  }, []);

  const refreshWallet = useCallback(async () => {
    try {
      const res = await fetch('/api/profile/wallet');
      if (!res.ok) return;
      const data = await res.json();
      setAvailableBps(data.bidding_points ?? 0);
      setSessionUser((prev: Record<string, unknown> | null | undefined) =>
        prev
          ? {
              ...prev,
              bidding_points: data.bidding_points ?? 0,
              is_subscribed: data.is_subscribed ?? prev.is_subscribed,
              employerProgression: {
                currentTier: data.is_subscribed ? 'VIP Client/Recruiter' : 'Client/Recruiter',
              },
            }
          : prev
      );
    } catch (err) {
      console.error('Failed to refresh wallet:', err);
    }
  }, []);

  const getActiveBadgeMetadata = () => {
    if (activeRole === 'employer' || activeRole === 'organization') {
      const tier = sessionUser?.employerProgression?.currentTier || 'Client/Recruiter';

      const styles: Record<string, string> = {
        'Client/Recruiter': 'bg-[#f1f5f9] text-[#475569] border-[#cbd5e1]',
        'VIP Client/Recruiter': 'bg-[#eff6ff] text-[#2563eb] border-[#bfdbfe] font-semibold',
        'VVIP Client/Recruiter': 'bg-[#f5f3ff] text-[#7c3aed] border-[#ddd6fe] font-bold tracking-wide',
        MVP: 'bg-[#fff7ed] text-[#ea580c] border-[#fed7aa] font-black uppercase tracking-wider animate-pulse',
      };

      return {
        label: tier,
        cssClass: `border px-2.5 py-1 text-[11px] rounded-md ${styles[tier as string] || styles['Client/Recruiter']}`,
      };
    }

    const level = sessionUser?.talentProgression?.currentLevel || 1;
    return {
      label: `Level ${level}`,
      cssClass: 'bg-[#f0fdf4] text-[#16a34a] border border-[#bbf7d0] px-2.5 py-1 text-[11px] rounded-md font-bold',
    };
  };

  useEffect(() => {
    const cookieRole = document.cookie
      .split('; ')
      .find((row) => row.startsWith('worksphere_active_role='))
      ?.split('=')[1] as Role;

    if (cookieRole) {
      setActiveRoleState(cookieRole);
    }

    const fetchSessionUser = async () => {
      try {
        const supabase = createClient();
        const {
          data: { user },
        } = await supabase.auth.getUser();
        if (user) {
          const { data: profile } = await supabase
            .from('profiles')
            .select('*')
            .eq('id', user.id)
            .single();

          applyProfileToSession(user, profile as Record<string, unknown> | null);
        } else {
          setSessionUser(null);
          setAvailableBps(0);
        }
      } catch (err) {
        console.error('Error loading session user:', err);
        setSessionUser(null);
        setAvailableBps(0);
      }
    };
    fetchSessionUser();
  }, [applyProfileToSession]);

  const setActiveRole = async (role: Role) => {
    setActiveRoleState(role);

    try {
      await fetch('/api/auth/role-switch', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ role }),
      });
    } catch (err) {
      console.error('Failed to sync role with backend:', err);
    }
  };

  const deductBps = (amount: number) => {
    if (availableBps < amount) return false;

    setAvailableBps((prev) => prev - amount);
    fetch('/api/profile/wallet', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ deduct: amount }),
    })
      .then(async (res) => {
        if (!res.ok) {
          setAvailableBps((prev) => prev + amount);
          return;
        }
        const data = await res.json();
        setAvailableBps(data.bidding_points ?? 0);
      })
      .catch(() => {
        setAvailableBps((prev) => prev + amount);
      });

    return true;
  };

  return (
    <WorkspaceContext.Provider
      value={{
        activeRole,
        setActiveRole,
        isNotificationOpen,
        setIsNotificationOpen,
        availableBps,
        setAvailableBps,
        deductBps,
        refreshWallet,
        getActiveBadgeMetadata,
        sessionUser,
      }}
    >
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
