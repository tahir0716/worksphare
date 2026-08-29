import { promises as fs } from 'fs';
import path from 'path';
import bcrypt from 'bcryptjs';
import { getAdminConfig } from './config';

type AdminStore = {
  email: string;
  passwordHash: string;
  recoveryEmail: string;
  updatedAt: string;
};

const STORE_PATH = path.join(process.cwd(), '.data', 'admin-store.json');

async function ensureStoreDir() {
  await fs.mkdir(path.dirname(STORE_PATH), { recursive: true });
}

async function readStore(): Promise<AdminStore | null> {
  try {
    const raw = await fs.readFile(STORE_PATH, 'utf8');
    return JSON.parse(raw) as AdminStore;
  } catch {
    return null;
  }
}

async function writeStore(store: AdminStore) {
  await ensureStoreDir();
  await fs.writeFile(STORE_PATH, JSON.stringify(store, null, 2), 'utf8');
}

async function buildStoreFromConfig(existing?: AdminStore | null): Promise<AdminStore> {
  const config = getAdminConfig();
  return {
    email: config.email.toLowerCase(),
    passwordHash: existing?.passwordHash ?? (await bcrypt.hash(config.password, 12)),
    recoveryEmail: config.recoveryEmail.toLowerCase(),
    updatedAt: new Date().toISOString(),
  };
}

export async function getAdminCredentials(): Promise<AdminStore> {
  const existing = await readStore();
  if (existing) return existing;

  const store = await buildStoreFromConfig();
  await writeStore(store);
  return store;
}

/** Keep stored email/recovery aligned with ADMIN_* env vars. */
export async function syncAdminCredentialsFromEnv() {
  const config = getAdminConfig();
  const existing = await readStore();

  if (!existing) {
    const store = await buildStoreFromConfig();
    await writeStore(store);
    return store;
  }

  const store = { ...existing };
  let changed = false;

  const configEmail = config.email.toLowerCase();
  const configRecovery = config.recoveryEmail.toLowerCase();

  if (store.email !== configEmail) {
    store.email = configEmail;
    changed = true;
  }
  if (store.recoveryEmail !== configRecovery) {
    store.recoveryEmail = configRecovery;
    changed = true;
  }

  if (process.env.ADMIN_PASSWORD) {
    const envPasswordValid = await bcrypt.compare(config.password, store.passwordHash);
    if (!envPasswordValid) {
      store.passwordHash = await bcrypt.hash(config.password, 12);
      changed = true;
    }
  }

  if (changed) {
    store.updatedAt = new Date().toISOString();
    await writeStore(store);
  }

  return store;
}

export async function verifyAdminPassword(email: string, password: string) {
  const config = getAdminConfig();
  if (email.toLowerCase() !== config.email.toLowerCase()) return false;

  const store = await syncAdminCredentialsFromEnv();
  if (await bcrypt.compare(password, store.passwordHash)) return true;

  // Recover from a stale credential file by accepting the configured password once.
  if (password === config.password) {
    const fixed: AdminStore = {
      ...store,
      passwordHash: await bcrypt.hash(config.password, 12),
      updatedAt: new Date().toISOString(),
    };
    await writeStore(fixed);
    return true;
  }

  return false;
}

export async function updateAdminPassword(newPassword: string) {
  const store = await getAdminCredentials();
  store.passwordHash = await bcrypt.hash(newPassword, 12);
  store.updatedAt = new Date().toISOString();
  await writeStore(store);
}

export async function getAdminRecoveryEmail() {
  const store = await getAdminCredentials();
  return store.recoveryEmail;
}

export async function getAdminEmail() {
  const store = await getAdminCredentials();
  return store.email;
}
