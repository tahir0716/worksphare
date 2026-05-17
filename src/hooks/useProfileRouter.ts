'use client';

import { useRouter } from 'next/navigation';

export type UserWorkspaceRole = 'professional' | 'researcher' | 'employer' | 'organization';

export function useProfileRouter() {
  const router = useRouter();

  const navigateToProfile = (userId: string, role: UserWorkspaceRole) => {
    // Fail-safe check: If userId or role is missing, log an accurate warning and break execution
    if (!userId) {
      console.warn("🛡️ Antigravity Routing Monitor: Refused navigation because target 'userId' is null or undefined.");
      return;
    }
    if (!role) {
      console.warn("🛡️ Antigravity Routing Monitor: Refused navigation because target user 'role' is unspecified.");
      return;
    }

    // Explicit path conversion mapping matching the disk architecture
    if (role === 'professional' || role === 'researcher') {
      // Maps directly to src/app/dashboard/profile/professional/[id]/page.tsx
      router.push(`/dashboard/profile/professional/${userId}`);
    } else if (role === 'employer' || role === 'organization') {
      // Maps directly to src/app/dashboard/profile/employer/${userId}`);
      router.push(`/dashboard/profile/employer/${userId}`);
    }
  };

  return { navigateToProfile };
}
