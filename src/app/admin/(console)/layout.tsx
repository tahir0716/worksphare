import AdminShell from '@/components/admin/AdminShell';
import { requireAdminSession } from '@/lib/admin/session';
import { redirect } from 'next/navigation';

export default async function AdminConsoleLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await requireAdminSession();
  if (!session) {
    redirect('/login');
  }

  return <AdminShell>{children}</AdminShell>;
}
