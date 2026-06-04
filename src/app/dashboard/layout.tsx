"use client";

import Link from "next/link";
import { 
  LayoutDashboard, 
  Briefcase, 
  User, 
  MessageSquare, 
  Shield, 
  CreditCard, 
  Settings, 
  LogOut,
  Bell,
  Search,
  Globe,
  X,
  ArrowRight,
  Clock,
  Eye,
  EyeOff
} from "lucide-react";
import { usePathname, useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import { createClient } from "@/lib/supabase/client";
import { WorkspaceProvider, useWorkspaceContext } from "@/context/WorkspaceContext";

function DashboardLayoutContent({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const { activeRole, setActiveRole, isNotificationOpen, setIsNotificationOpen, availableBps } = useWorkspaceContext();

  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isWalletVisible, setIsWalletVisible] = useState(true);
  const [profileData, setProfileData] = useState<any>(null);
  const [availableRoles, setAvailableRoles] = useState<any[]>([]);
  const [switching, setSwitching] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  const handleSearch = () => {
    if (searchQuery.trim()) alert("Global Search triggered for: " + searchQuery);
  };

  useEffect(() => {
    const fetchProfile = async () => {
      const supabase = createClient();
      const { data: { user } } = await supabase.auth.getUser();
      
      if (user) {
        const { data: profile } = await supabase
          .from('profiles')
          .select('*')
          .eq('id', user.id)
          .single();
        
        if (profile) {
          if (profile.onboarding_completed === false) {
            router.push('/onboarding');
            return;
          }
          
          setProfileData({ ...user, ...profile });
          
          const allRoles = [
            { id: 'professional', label: 'Professional', description: 'Talent & Skills Suite' },
            { id: 'employer', label: 'Employer', description: 'Hiring & Pipelines' },
            { id: 'organization', label: 'Organization', description: 'Admin & Teams' },
            { id: 'researcher', label: 'Researcher', description: 'Data & Analytics' }
          ];
          
          const filteredRoles = allRoles.filter(r => {
            const flagKey = `is_${r.id}`;
            return profile[flagKey] !== false; 
          });

          setAvailableRoles(filteredRoles.length > 0 ? filteredRoles : allRoles);
        } else {
          setProfileData(user);
          // They signed up with OAuth and don't have a profile row yet.
          router.push('/onboarding');
          return;
        }
      }
    };
    fetchProfile();
  }, []);

  const handleWorkspaceSwitch = async (newRole: any) => {
    if (newRole === activeRole) {
      setIsProfileOpen(false);
      return;
    }

    setSwitching(newRole);
    setActiveRole(newRole);
    setIsProfileOpen(false);
    
    // Trigger router refresh to update server-side components if they depend on cookies
    setTimeout(() => {
      router.refresh();
      setSwitching(null);
    }, 100);
  };

  const navItems = [
    { name: "Dashboard", icon: <LayoutDashboard size={20} />, path: "/dashboard" },
    { 
      name: (activeRole === 'employer' || activeRole === 'organization') ? "Find Talent" : "Marketplace", 
      icon: <Briefcase size={20} />, 
      path: "/dashboard/marketplace" 
    },
    // Role-specific navigation injection
    ...(activeRole === 'employer' || activeRole === 'organization' 
      ? [{ name: "Requests", icon: <ArrowRight size={20} />, path: "/dashboard/requests" }]
      : [{ name: "Offers & Track", icon: <Clock size={20} />, path: "/dashboard/offers" }]
    ),
    { name: "Premium Plans", icon: <CreditCard size={20} />, path: "/dashboard/subscription" },
    { name: "Profile", icon: <User size={20} />, path: "/dashboard/profile" },
    { name: "Messages", icon: <MessageSquare size={20} />, path: "/dashboard/messages" },
    { name: "Verification", icon: <Shield size={18} />, path: "/dashboard/verification" },
    { name: "Payments", icon: <CreditCard size={18} />, path: "/dashboard/payments" },
    { name: "Settings", icon: <Settings size={18} />, path: "/dashboard/settings" },
  ];

  return (
    <div className="dashboard-layout">
      {/* Top Header */}
      <header style={{ 
        gridColumn: '2 / 3',
        height: "64px", 
        backgroundColor: "var(--surface)", 
        borderBottom: "1px solid var(--border)",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "0 var(--space-4)",
        zIndex: 10
      }}>
        {/* Right Header Section */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flex: 1 }}>
          <div style={{ display: "flex", alignItems: "center", gap: "var(--space-4)" }}>
            <div style={{ position: "relative" }}>
              <Search size={18} style={{ position: "absolute", left: "10px", top: "50%", transform: "translateY(-50%)", color: "var(--text-secondary)", cursor: "pointer", zIndex: 2 }} onClick={handleSearch} />
              <input 
                type="text" 
                placeholder="Search everything..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                style={{ paddingLeft: "36px", width: "300px", height: "38px", backgroundColor: "var(--background)" }}
              />
            </div>

            {/* Global Header Wallet Integration (Talent Accounts) */}
            {(activeRole === 'professional' || activeRole === 'researcher') && (
              <div style={{ 
                display: 'flex', 
                alignItems: 'center', 
                gap: '8px', 
                backgroundColor: '#f0fdfa', 
                border: '1px solid #ccfbf1', 
                padding: '6px 12px', 
                borderRadius: '8px',
                boxShadow: 'inset 0 1px 2px rgba(0,0,0,0.02)'
              }}>
                <div style={{ 
                  width: '8px', 
                  height: '8px', 
                  borderRadius: '50%', 
                  backgroundColor: '#10b981',
                  animation: 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite'
                }} />
                <style dangerouslySetInnerHTML={{ __html: `
                  @keyframes pulse {
                    0%, 100% { opacity: 1; }
                    50% { opacity: .5; }
                  }
                `}} />
                <span style={{ fontSize: '12px', fontWeight: 500, color: '#115e59' }}>Wallet Balance:</span>
                <span style={{ fontSize: '12px', fontWeight: 700, color: '#0f766e' }}>
                  {isWalletVisible ? `${availableBps ?? 150} BPs` : '*** BPs'}
                </span>
                <div onClick={() => setIsWalletVisible(!isWalletVisible)} style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', color: '#0f766e', marginLeft: '4px' }}>
                  {isWalletVisible ? <EyeOff size={14} /> : <Eye size={14} />}
                </div>
              </div>
            )}
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "var(--space-4)" }}>
            <button 
              onClick={() => setIsNotificationOpen(true)}
              style={{ background: "none", border: "none", color: "var(--text-secondary)", position: "relative", cursor: "pointer" }}
            >
              <Bell size={20} />
              <span style={{ position: "absolute", top: "-2px", right: "-2px", width: "8px", height: "8px", backgroundColor: "var(--accent)", borderRadius: "50%" }}></span>
            </button>
            
            {/* User Profile Dropdown */}
            <div style={{ position: "relative" }}>
              <button 
                onClick={() => setIsProfileOpen(!isProfileOpen)}
                style={{ 
                  display: "flex", 
                  alignItems: "center", 
                  gap: "var(--space-2)", 
                  background: "none", 
                  border: "none", 
                  cursor: "pointer",
                  padding: "var(--space-1)",
                  borderRadius: "var(--radius)",
                  transition: "background 0.2s"
                }}
                onMouseEnter={(e) => e.currentTarget.style.backgroundColor = "rgba(0,0,0,0.03)"}
                onMouseLeave={(e) => e.currentTarget.style.backgroundColor = "transparent"}
              >
                <div style={{ textAlign: "right" }}>
                  <div style={{ fontSize: "14px", fontWeight: 600 }}>
                    {profileData?.full_name || profileData?.user_metadata?.full_name || profileData?.user_metadata?.name || profileData?.email?.split('@')[0] || 'User'}
                  </div>
                  <div style={{ fontSize: "12px", color: "var(--text-secondary)", textTransform: "capitalize" }}>
                    {activeRole}
                  </div>
                </div>
                <div style={{ 
                  width: "40px", 
                  height: "40px", 
                  borderRadius: "50%", 
                  backgroundColor: "var(--primary)", 
                  color: "white", 
                  display: "flex", 
                  alignItems: "center", 
                  justifyContent: "center", 
                  fontWeight: 700,
                  overflow: "hidden"
                }}>
                  {profileData?.user_metadata?.avatar_url || profileData?.avatar_url ? (
                    <img 
                      src={profileData?.user_metadata?.avatar_url || profileData?.avatar_url} 
                      alt="Profile Avatar" 
                      style={{ width: "100%", height: "100%", objectFit: "cover" }} 
                    />
                  ) : (
                    profileData?.full_name 
                      ? profileData.full_name.split(' ').map((n: string) => n[0]).join('').substring(0, 2).toUpperCase() 
                      : (profileData?.email ? profileData.email[0].toUpperCase() : 'U')
                  )}
                </div>
              </button>

              {isProfileOpen && (
                <div style={{
                  position: "absolute",
                  top: "100%",
                  right: 0,
                  marginTop: "8px",
                  width: "260px",
                  backgroundColor: "white",
                  borderRadius: "12px",
                  boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
                  border: "1px solid var(--border)",
                  zIndex: 1100,
                  overflow: "hidden"
                }}>
                  <div style={{ padding: "12px 16px", borderBottom: "1px solid var(--border)", backgroundColor: "var(--background)" }}>
                    <span style={{ fontSize: "12px", fontWeight: 700, color: "var(--text-secondary)", textTransform: "uppercase", letterSpacing: "0.05em" }}>
                      Switch Account Workspace
                    </span>
                  </div>
                  
                  <div style={{ padding: "8px 0" }}>
                    {availableRoles.filter(r => r.id !== activeRole).map((role) => (
                      <button
                        key={role.id}
                        onClick={() => handleWorkspaceSwitch(role.id)}
                        disabled={switching === role.id}
                        style={{
                          width: "100%",
                          padding: "10px 16px",
                          display: "flex",
                          flexDirection: "column",
                          alignItems: "flex-start",
                          background: "none",
                          border: "none",
                          cursor: "pointer",
                          transition: "all 0.2s",
                          position: "relative"
                        }}
                        onMouseEnter={(e) => e.currentTarget.style.backgroundColor = "var(--background)"}
                        onMouseLeave={(e) => e.currentTarget.style.backgroundColor = "transparent"}
                      >
                        <div style={{ display: "flex", alignItems: "center", gap: "8px", width: "100%" }}>
                          <span style={{ 
                            fontSize: "14px", 
                            fontWeight: 500,
                            color: "var(--text-primary)"
                          }}>
                            {role.label}
                          </span>
                        </div>
                        <span style={{ fontSize: "11px", color: "var(--text-secondary)" }}>
                          {role.description}
                        </span>
                      </button>
                    ))}
                  </div>
                  
                  <div style={{ borderTop: "1px solid var(--border)", padding: "8px 0" }}>
                    <Link href="/dashboard/profile" style={{ 
                      display: "block", 
                      padding: "10px 16px", 
                      fontSize: "13px", 
                      color: "var(--text-primary)",
                      textDecoration: "none"
                    }} onClick={() => setIsProfileOpen(false)}>
                      View Profile Settings
                    </Link>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Sidebar */}
      <aside className="sidebar" style={{ gridColumn: '1 / 2', gridRow: '1 / 3', padding: 0 }}>
        {/* Logo Section */}
        <Link href="/dashboard" style={{ height: "64px", padding: "0 var(--space-4)", display: "flex", alignItems: "center", gap: "var(--space-1)", textDecoration: 'none', borderBottom: "1px solid rgba(255,255,255,0.1)" }}>
          <Globe size={24} color="var(--accent)" />
          <span style={{ fontSize: "20px", fontWeight: 700, color: "white" }}>WorkSphere</span>
        </Link>
        
        <nav style={{ padding: "var(--space-3)", display: "flex", flexDirection: "column", gap: "4px", flex: 1 }}>
          {navItems.map((item) => (
            <Link 
              key={item.path} 
              href={item.path} 
              className={`sidebar-nav-item ${pathname === item.path ? 'active' : ''}`}
            >
              {item.icon}
              {item.name}
            </Link>
          ))}
        </nav>
      </aside>

      {/* Main Content Area */}
      <main className="main-content" style={{ gridColumn: '2 / 3', gridRow: '2 / 3', overflowY: 'auto' }}>
        {children}
      </main>

      {/* Notification Slide-out Drawer */}
      {isNotificationOpen && (
        <div style={{
          position: 'fixed',
          top: 0,
          right: 0,
          height: '100vh',
          width: '380px',
          backgroundColor: '#ffffff',
          boxShadow: '-4px 0 24px rgba(0, 0, 0, 0.08)',
          borderLeft: '1px solid #e2e8f0',
          zIndex: 999,
          display: 'flex',
          flexDirection: 'column',
          animation: 'slideIn 0.3s ease-out'
        }}>
          <style dangerouslySetInnerHTML={{ __html: `
            @keyframes slideIn {
              from { transform: translateX(100%); }
              to { transform: translateX(0); }
            }
          `}} />
          <div style={{ 
            padding: 'var(--space-4)', 
            borderBottom: '1px solid var(--border)', 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'space-between',
            backgroundColor: 'var(--surface)'
          }}>
            <h3 style={{ fontSize: '18px', fontWeight: 700, margin: 0 }}>Notifications</h3>
            <button 
              onClick={() => setIsNotificationOpen(false)}
              style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-secondary)' }}
            >
              <X size={20} />
            </button>
          </div>
          
          <div style={{ flex: 1, overflowY: 'auto', padding: 'var(--space-3)' }}>
            {[
              { title: "New contract proposal", desc: "GlobalTech sent a message log for Boutique UI Strategy.", time: "2h ago", unread: true },
              { title: "Verification update", desc: "Your English linguistics credentials have been verified.", time: "Yesterday", unread: false },
              { title: "Marketplace alert", desc: "3 new jobs match your optimized visibility keywords.", time: "2 days ago", unread: false },
              { title: "Payment received", desc: "Escrow payment cleared for ecosystem consulting.", time: "May 12", unread: false }
            ].map((note, i) => (
              <div key={i} style={{ 
                padding: 'var(--space-3)', 
                borderRadius: '12px', 
                marginBottom: 'var(--space-2)', 
                backgroundColor: note.unread ? 'rgba(0, 168, 120, 0.05)' : 'transparent',
                border: '1px solid',
                borderColor: note.unread ? 'rgba(0, 168, 120, 0.2)' : 'transparent',
                cursor: 'pointer',
                transition: 'background 0.2s'
              }}
              onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'var(--background)'}
              onMouseLeave={(e) => e.currentTarget.style.backgroundColor = note.unread ? 'rgba(0, 168, 120, 0.05)' : 'transparent'}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                  <span style={{ fontWeight: 600, fontSize: '14px' }}>{note.title}</span>
                  <span style={{ fontSize: '11px', color: 'var(--text-secondary)' }}>{note.time}</span>
                </div>
                <p style={{ margin: 0, fontSize: '13px', color: 'var(--text-secondary)', lineHeight: 1.4 }}>{note.desc}</p>
              </div>
            ))}
          </div>
          
          <div style={{ padding: 'var(--space-3)', borderTop: '1px solid var(--border)', textAlign: 'center' }}>
            <button style={{ color: 'var(--primary)', fontWeight: 600, fontSize: '13px', background: 'none', border: 'none', cursor: 'pointer' }}>
              Mark all as read
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <WorkspaceProvider>
      <DashboardLayoutContent>{children}</DashboardLayoutContent>
    </WorkspaceProvider>
  );
}
