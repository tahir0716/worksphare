import { promises as fs } from 'fs';
import path from 'path';

export type DisputeVerdict = 'RELEASE_FUNDS' | 'REFUND_EMPLOYER';

export type DisputeRecord = {
  id: string;
  convId: string;
  partyName: string;
  contractTerms: string;
  contractPrice: string;
  submittedFiles: Array<{ name: string; size: string }>;
  messages: Array<{ sender: 'me' | 'them' | 'system'; text: string; time: string }>;
  aiVerdict: {
    verdict: DisputeVerdict;
    reasoning: string[];
    confidence: number;
    isFallback?: boolean;
  } | null;
  status: 'pending' | 'resolved_released' | 'resolved_refunded';
  createdAt: string;
  resolvedAt?: string;
};

type DisputeStoreFile = {
  disputes: DisputeRecord[];
};

const STORE_PATH = path.join(process.cwd(), '.data', 'disputes-store.json');

let cache: DisputeRecord[] | null = null;

async function ensureStoreDir() {
  await fs.mkdir(path.dirname(STORE_PATH), { recursive: true });
}

async function readStore(): Promise<DisputeRecord[]> {
  if (cache) return cache;
  try {
    const raw = await fs.readFile(STORE_PATH, 'utf8');
    const parsed = JSON.parse(raw) as DisputeStoreFile;
    cache = parsed.disputes ?? [];
    return cache;
  } catch {
    cache = [];
    return cache;
  }
}

async function writeStore(disputes: DisputeRecord[]) {
  await ensureStoreDir();
  cache = disputes;
  const payload: DisputeStoreFile = { disputes };
  await fs.writeFile(STORE_PATH, JSON.stringify(payload, null, 2), 'utf8');
}

export async function listDisputes() {
  const disputes = await readStore();
  return [...disputes].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
}

export async function getDispute(id: string) {
  const disputes = await readStore();
  return disputes.find((d) => d.id === id) ?? null;
}

export async function upsertDispute(record: DisputeRecord) {
  const disputes = await readStore();
  const idx = disputes.findIndex((d) => d.id === record.id);
  if (idx >= 0) {
    disputes[idx] = record;
  } else {
    disputes.unshift(record);
  }
  await writeStore(disputes);
  return record;
}

export async function endorseDispute(id: string) {
  const disputes = await readStore();
  const dispute = disputes.find((d) => d.id === id);
  if (!dispute || !dispute.aiVerdict || dispute.status !== 'pending') {
    return null;
  }

  const status =
    dispute.aiVerdict.verdict === 'RELEASE_FUNDS'
      ? 'resolved_released'
      : 'resolved_refunded';

  const updated: DisputeRecord = {
    ...dispute,
    status,
    resolvedAt: new Date().toISOString(),
  };

  const idx = disputes.findIndex((d) => d.id === id);
  disputes[idx] = updated;
  await writeStore(disputes);
  return updated;
}
