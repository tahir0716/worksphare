import { promises as fs } from 'fs';
import path from 'path';

const storePath = path.join(process.cwd(), '.data', 'admin-store.json');

try {
  await fs.unlink(storePath);
  console.log('Admin credential store reset. Next login will use ADMIN_EMAIL / ADMIN_PASSWORD from .env.local.');
} catch (error) {
  if (error && typeof error === 'object' && 'code' in error && error.code === 'ENOENT') {
    console.log('No admin credential store found. Nothing to reset.');
  } else {
    throw error;
  }
}
