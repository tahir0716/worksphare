import { NextResponse } from 'next/server';
import { getUser } from '@/lib/supabase/server';
import {
  appendChatReport,
  getUserChatSnapshot,
  type ChatReport,
} from '@/lib/messages/chatStore';
import type { Role } from '@/lib/messages/roleChatSeed';

const ROLES: Role[] = ['professional', 'employer', 'organization', 'researcher'];

type ActionBody = {
  action: string;
  role?: Role;
  convId?: string;
  partyName?: string;
  msgId?: string;
};

function isRole(value: unknown): value is Role {
  return typeof value === 'string' && ROLES.includes(value as Role);
}

export async function POST(request: Request) {
  const user = await getUser();
  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = (await request.json()) as ActionBody;
    const { action, role, convId, partyName, msgId } = body;

    if (action === 'report_user') {
      if (!isRole(role) || !convId || !partyName) {
        return NextResponse.json({ error: 'Invalid report payload' }, { status: 400 });
      }

      const report: ChatReport = {
        id: `report-${Date.now()}`,
        convId,
        partyName,
        role,
        createdAt: new Date().toISOString(),
      };

      const existing = await getUserChatSnapshot(user.id);
      if (existing) {
        await appendChatReport(user.id, report);
      }

      return NextResponse.json({ ok: true, report });
    }

    // Other chat actions (clear, delete, mute, block, offers, etc.) are
    // persisted via PUT /api/messages — acknowledge here for client logging.
    return NextResponse.json({
      ok: true,
      action,
      role,
      convId,
      msgId,
      acknowledged: true,
    });
  } catch {
    return NextResponse.json({ error: 'Failed to process action' }, { status: 500 });
  }
}
