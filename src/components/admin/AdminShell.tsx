'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useState } from 'react';
import {
  LayoutDashboard,
  Users,
  Briefcase,
  CreditCard,
  Shield,
  Settings,
  LogOut,
  Globe,
  Scale,
  Menu,
} from 'lucide-react';

const navItems = [
  { name: 'Overview', href: '/admin', icon: LayoutDashboard },
  { name: 'Users', href: '/admin/users', icon: Users },
  { name: 'Jobs', href: '/admin/jobs', icon: Briefcase },
  { name: 'Subscriptions', href: '/admin/subscriptions', icon: CreditCard },
  { name: 'Verification', href: '/admin/verification', icon: Shield },
  { name: 'Disputes', href: '/admin/disputes', icon: Scale },
  { name: 'Settings', href: '/admin/settings', icon: Settings },
];

export default function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const closeSidebar = () => setIsSidebarOpen(false);

  const handleLogout = async () => {
    await fetch('/api/admin/auth/logout', { method: 'POST' });
    router.push('/login');
    router.refresh();
  };

  return (
    <div className="admin-layout">
      {isSidebarOpen && (
        <div className="admin-overlay visible" onClick={closeSidebar} aria-hidden="true" />
      )}

      <aside className={`admin-sidebar${isSidebarOpen ? ' open' : ''}`}>
        <Link href="/admin" className="admin-brand" onClick={closeSidebar}>
          <Globe size={22} color="var(--accent)" />
          <span>WorkSphere Admin</span>
        </Link>
        <nav className="admin-nav">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`admin-nav-item${active ? ' active' : ''}`}
                onClick={closeSidebar}
              >
                <Icon size={18} />
                {item.name}
              </Link>
            );
          })}
        </nav>
        <button type="button" className="admin-logout" onClick={handleLogout}>
          <LogOut size={18} />
          Sign out
        </button>
      </aside>

      <div className="admin-content-wrap">
        <header className="admin-mobile-header">
          <button
            type="button"
            className="admin-menu-toggle"
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            aria-label="Toggle admin navigation"
          >
            <Menu size={22} />
          </button>
          <span>WorkSphere Admin</span>
        </header>
        <main className="admin-main">{children}</main>
      </div>
    </div>
  );
}
