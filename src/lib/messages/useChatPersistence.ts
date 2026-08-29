'use client';

import { useCallback, useEffect, useRef } from 'react';
import type { ChatSnapshot } from '@/lib/messages/chatStore';
import type { Role } from '@/lib/messages/roleChatSeed';

type PersistableChatState = ChatSnapshot;

export function emptyMutedByRole(): Record<Role, string[]> {
  return {
    professional: [],
    researcher: [],
    employer: [],
    organization: [],
  };
}

export function useChatPersistence(
  state: PersistableChatState,
  hydrated: boolean,
  setHydrated: (value: boolean) => void,
  onHydrate: (snapshot: ChatSnapshot) => void
) {
  const stateRef = useRef(state);
  const persistTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    stateRef.current = state;
  }, [state]);

  useEffect(() => {
    let cancelled = false;

    (async () => {
      try {
        const res = await fetch('/api/messages');
        if (res.ok) {
          const data = await res.json();
          if (!cancelled && data.snapshot) {
            onHydrate(data.snapshot as ChatSnapshot);
          }
        }
      } catch (err) {
        console.error('Failed to load chat from backend:', err);
      } finally {
        if (!cancelled) setHydrated(true);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [onHydrate, setHydrated]);

  const persistNow = useCallback(async () => {
    try {
      await fetch('/api/messages', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...stateRef.current,
          updatedAt: new Date().toISOString(),
        }),
      });
    } catch (err) {
      console.error('Failed to persist chat to backend:', err);
    }
  }, []);

  const schedulePersist = useCallback(() => {
    if (!hydrated) return;
    if (persistTimerRef.current) clearTimeout(persistTimerRef.current);
    persistTimerRef.current = setTimeout(() => {
      void persistNow();
    }, 400);
  }, [hydrated, persistNow]);

  useEffect(() => {
    if (!hydrated) return;
    schedulePersist();
  }, [state, hydrated, schedulePersist]);

  useEffect(() => {
    return () => {
      if (persistTimerRef.current) clearTimeout(persistTimerRef.current);
    };
  }, []);

  const logAction = useCallback(
    async (action: string, extra?: { role?: Role; convId?: string; partyName?: string; msgId?: string }) => {
      try {
        await fetch('/api/messages/actions', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ action, ...extra }),
        });
      } catch (err) {
        console.error(`Failed to log chat action (${action}):`, err);
      }
    },
    []
  );

  return { persistNow, logAction };
}
