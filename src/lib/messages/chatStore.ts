import { promises as fs } from 'fs';
import path from 'path';
import type { Role, RoleChatData } from '@/lib/messages/roleChatSeed';

export type DeliverableMeta = { name: string; size: string };

export type ChatReport = {
  id: string;
  convId: string;
  partyName: string;
  role: Role;
  createdAt: string;
};

export type ChatSnapshot = {
  chatByRole: Record<Role, RoleChatData>;
  mutedByRole: Record<Role, string[]>;
  blockedByRole: Record<Role, string[]>;
  submittedDeliverablesByRole: Record<Role, Record<string, DeliverableMeta[]>>;
  disputedOffers: Record<string, 'pending' | 'resolved_released' | 'resolved_refunded'>;
  aiChatHistoryByRole: Record<Role, Array<{ role: 'user' | 'model'; text: string }>>;
  reports: ChatReport[];
  updatedAt: string;
};

type ChatStoreFile = {
  users: Record<string, ChatSnapshot>;
};

const STORE_PATH = path.join(process.cwd(), '.data', 'chat-store.json');

async function ensureStoreDir() {
  await fs.mkdir(path.dirname(STORE_PATH), { recursive: true });
}

async function readStore(): Promise<ChatStoreFile> {
  try {
    const raw = await fs.readFile(STORE_PATH, 'utf8');
    return JSON.parse(raw) as ChatStoreFile;
  } catch {
    return { users: {} };
  }
}

async function writeStore(store: ChatStoreFile) {
  await ensureStoreDir();
  await fs.writeFile(STORE_PATH, JSON.stringify(store, null, 2), 'utf8');
}

export async function getUserChatSnapshot(userId: string): Promise<ChatSnapshot | null> {
  const store = await readStore();
  return store.users[userId] ?? null;
}

export async function saveUserChatSnapshot(userId: string, snapshot: ChatSnapshot) {
  const store = await readStore();
  store.users[userId] = {
    ...snapshot,
    updatedAt: new Date().toISOString(),
  };
  await writeStore(store);
  return store.users[userId];
}

export async function appendChatReport(userId: string, report: ChatReport) {
  const store = await readStore();
  const existing = store.users[userId];
  if (!existing) return null;

  existing.reports = [report, ...(existing.reports ?? [])];
  existing.updatedAt = new Date().toISOString();
  store.users[userId] = existing;
  await writeStore(store);
  return report;
}
