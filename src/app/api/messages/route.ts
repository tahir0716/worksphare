import { NextResponse } from 'next/server';
import { getUser } from '@/lib/supabase/server';
import {
  getUserChatSnapshot,
  saveUserChatSnapshot,
  type ChatSnapshot,
} from '@/lib/messages/chatStore';
import type { Role } from '@/lib/messages/roleChatSeed';

const ROLES: Role[] = ['professional', 'employer', 'organization', 'researcher'];

function isValidSnapshot(body: unknown): body is ChatSnapshot {
  if (!body || typeof body !== 'object') return false;
  const snapshot = body as ChatSnapshot;
  if (!snapshot.chatByRole || typeof snapshot.chatByRole !== 'object') return false;
  return ROLES.every((role) => Boolean(snapshot.chatByRole[role]));
}

export async function GET() {
  const user = await getUser();
  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const snapshot = await getUserChatSnapshot(user.id);
  return NextResponse.json({ snapshot });
}

export async function PUT(request: Request) {
  const user = await getUser();
  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = await request.json();
    if (!isValidSnapshot(body)) {
      return NextResponse.json({ error: 'Invalid chat snapshot' }, { status: 400 });
    }

    const saved = await saveUserChatSnapshot(user.id, body);
    return NextResponse.json({ snapshot: saved });
  } catch {
    return NextResponse.json({ error: 'Failed to save chat state' }, { status: 500 });
  }
}
