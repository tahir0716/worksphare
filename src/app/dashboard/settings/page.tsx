'use client';

import { useState, useEffect, useRef } from 'react';
import { User, Mail, Save, LogOut, Upload, Lock, Shield, Key } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';

export default function SettingsPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [avatarUrl, setAvatarUrl] = useState('');
  const [authProvider, setAuthProvider] = useState('email');
  const [isSaving, setIsSaving] = useState(false);
  
  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [confirmPassword, setConfirmPassword] = useState('');

  // Email Flow States
  const [isChangingEmail, setIsChangingEmail] = useState(false);
  const [currentEmailOtp, setCurrentEmailOtp] = useState('');
  const [isCurrentEmailVerified, setIsCurrentEmailVerified] = useState(false);
  const [newEmail, setNewEmail] = useState('');
  const [isSendingOtp, setIsSendingOtp] = useState(false);

  // Security (Password Update) States
  const [currentPasswordForUpdate, setCurrentPasswordForUpdate] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmNewPassword, setConfirmNewPassword] = useState('');
  const [isUpdatingPassword, setIsUpdatingPassword] = useState(false);
  
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    // Load initial user data
    const fetchUser = async () => {
      const supabase = createClient();
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        setEmail(user.email || '');
        setName(user.user_metadata?.full_name || user.user_metadata?.name || '');
        setAvatarUrl(user.user_metadata?.avatar_url || '');
        setAuthProvider(user.app_metadata?.provider || 'email');
      }
    };
    fetchUser();
  }, []);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const MAX_WIDTH = 150;
        const MAX_HEIGHT = 150;
        let width = img.width;
        let height = img.height;

        if (width > height) {
          if (width > MAX_WIDTH) {
            height *= MAX_WIDTH / width;
            width = MAX_WIDTH;
          }
        } else {
          if (height > MAX_HEIGHT) {
            width *= MAX_HEIGHT / height;
            height = MAX_HEIGHT;
          }
        }

        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx?.drawImage(img, 0, 0, width, height);
        
        // Compress as JPEG to keep metadata lightweight
        const dataUrl = canvas.toDataURL('image/jpeg', 0.8);
        setAvatarUrl(dataUrl);
      };
      img.src = event.target?.result as string;
    };
    reader.readAsDataURL(file);
  };

  const handleStartEmailChange = async () => {
    setIsSendingOtp(true);
    const supabase = createClient();
    try {
      const { error } = await supabase.auth.signInWithOtp({
        email: email,
      });
      if (error) throw error;
      setIsChangingEmail(true);
      alert("An OTP has been sent to your current email address.");
    } catch (err: any) {
      alert("Error sending OTP: " + err.message);
    } finally {
      setIsSendingOtp(false);
    }
  };

  const handleVerifyCurrentEmail = async () => {
    setIsSendingOtp(true);
    const supabase = createClient();
    try {
      const { error } = await supabase.auth.verifyOtp({
        email: email,
        token: currentEmailOtp,
        type: 'email',
      });
      if (error) throw error;
      setIsCurrentEmailVerified(true);
      alert("Current email verified! You may now enter a new email.");
    } catch (err: any) {
      alert("Invalid or expired OTP: " + err.message);
    } finally {
      setIsSendingOtp(false);
    }
  };

  const handleSaveClick = (e: React.FormEvent) => {
    e.preventDefault();
    if (authProvider === 'email') {
      setShowPasswordModal(true);
    } else {
      executeSave();
    }
  };

  const executeSave = async (pwd?: string) => {
    setIsSaving(true);
    try {
      const supabase = createClient();
      
      // Verify password if email provider
      if (authProvider === 'email' && pwd) {
        const { error: signInError } = await supabase.auth.signInWithPassword({
          email,
          password: pwd
        });
        if (signInError) {
          alert("Invalid password. Please try again.");
          setIsSaving(false);
          return;
        }
      }

      await supabase.auth.updateUser({
        data: {
          full_name: name,
          avatar_url: avatarUrl
        }
      });

      if (isCurrentEmailVerified && newEmail && newEmail !== email) {
        const { error: emailError } = await supabase.auth.updateUser({
          email: newEmail
        });
        if (emailError) throw emailError;
        alert("Settings saved. A verification link has been sent to your NEW email address. Please verify it to complete the change.");
      } else {
        alert("Settings updated successfully!");
      }

      setShowPasswordModal(false);
      setConfirmPassword('');
      setIsChangingEmail(false);
      setIsCurrentEmailVerified(false);
      setCurrentEmailOtp('');
      setNewEmail('');
    } catch (error) {
      console.error(error);
      alert("Failed to update settings.");
    } finally {
      setIsSaving(false);
    }
  };

  const handleUpdatePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (newPassword !== confirmNewPassword) {
      alert("New passwords do not match.");
      return;
    }
    if (!currentPasswordForUpdate) {
      alert("Please enter your current password to authorize this change.");
      return;
    }

    setIsUpdatingPassword(true);
    try {
      const supabase = createClient();
      const { error: signInError } = await supabase.auth.signInWithPassword({
        email,
        password: currentPasswordForUpdate
      });
      if (signInError) throw new Error("Invalid current password.");

      const { error: updateError } = await supabase.auth.updateUser({
        password: newPassword
      });
      if (updateError) throw updateError;
      
      alert("Password updated successfully!");
      setCurrentPasswordForUpdate('');
      setNewPassword('');
      setConfirmNewPassword('');
    } catch (err: any) {
      alert(err.message);
    } finally {
      setIsUpdatingPassword(false);
    }
  };

  const handleLogout = async () => {
    const supabase = createClient();
    await supabase.auth.signOut();
    window.location.href = "/";
  };

  return (
    <div className="page-padding page-shell" style={{ maxWidth: '800px', fontFamily: 'system-ui, -apple-system, sans-serif' }}>
      <h1 style={{ fontSize: '1.8rem', fontWeight: 800, marginBottom: '2rem', color: '#0f172a' }}>Account Settings</h1>

      {/* Personal Information & Email Section */}
      <div style={{ backgroundColor: 'white', borderRadius: '16px', padding: '2rem', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)', border: '1px solid #e2e8f0', marginBottom: '2rem' }}>
        <h2 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '1.5rem', borderBottom: '1px solid #e2e8f0', paddingBottom: '0.5rem' }}>Personal Information</h2>
        
        <form onSubmit={handleSaveClick} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <div>
            <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 600, color: '#475569', marginBottom: '0.5rem' }}>Full Name</label>
            <div style={{ position: 'relative' }}>
              <User size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }} />
              <input 
                type="text" 
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your full name" 
                style={{ width: '100%', padding: '10px 10px 10px 40px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.95rem', outline: 'none' }}
              />
            </div>
          </div>

          <div style={{ padding: '1.5rem', backgroundColor: '#f8fafc', borderRadius: '8px', border: '1px solid #e2e8f0' }}>
            <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 600, color: '#475569', marginBottom: '0.5rem' }}>Email Address</label>
            {!isChangingEmail ? (
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#334155', fontWeight: 500 }}>
                  <Mail size={18} color="#94a3b8" />
                  {email}
                </div>
                {authProvider === 'email' ? (
                  <button type="button" onClick={handleStartEmailChange} disabled={isSendingOtp} style={{ padding: '6px 12px', fontSize: '0.85rem', borderRadius: '6px', border: '1px solid #cbd5e1', backgroundColor: 'white', cursor: 'pointer' }}>
                    {isSendingOtp ? 'Sending...' : 'Change Email'}
                  </button>
                ) : (
                  <span style={{ fontSize: '0.8rem', color: '#94a3b8' }}>Managed by {authProvider}</span>
                )}
              </div>
            ) : (
              !isCurrentEmailVerified ? (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  <div style={{ fontSize: '0.9rem', color: '#475569' }}>An OTP has been sent to <strong>{email}</strong>. Please enter it below to verify your identity before changing your email.</div>
                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <input type="text" placeholder="Enter OTP" value={currentEmailOtp} onChange={e => setCurrentEmailOtp(e.target.value)} style={{ flex: 1, padding: '10px', borderRadius: '8px', border: '1px solid #cbd5e1', outline: 'none' }} />
                    <button type="button" onClick={handleVerifyCurrentEmail} disabled={isSendingOtp || !currentEmailOtp} style={{ padding: '10px 20px', borderRadius: '8px', border: 'none', backgroundColor: '#0D4C7A', color: 'white', cursor: 'pointer', fontWeight: 600 }}>
                      Verify
                    </button>
                  </div>
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  <div style={{ fontSize: '0.9rem', color: '#059669', fontWeight: 500 }}>✓ Current email verified. Enter your new email below.</div>
                  <div style={{ position: 'relative' }}>
                    <Mail size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }} />
                    <input type="email" placeholder="new.email@example.com" value={newEmail} onChange={e => setNewEmail(e.target.value)} style={{ width: '100%', padding: '10px 10px 10px 40px', borderRadius: '8px', border: '1px solid #cbd5e1', outline: 'none' }} />
                  </div>
                  <div style={{ fontSize: '0.8rem', color: '#64748b' }}>Click "Save Changes" at the bottom when you're done. A verification link will be sent to the new address.</div>
                </div>
              )
            )}
          </div>

          {/* Bottom Row: DP Upload and Save Changes */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginTop: '1rem', borderTop: '1px solid #e2e8f0', paddingTop: '1.5rem' }}>
            
            <div>
              <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 600, color: '#475569', marginBottom: '0.5rem' }}>Profile Picture</label>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div style={{ width: '60px', height: '60px', borderRadius: '50%', backgroundColor: '#e2e8f0', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden', flexShrink: 0 }}>
                  {avatarUrl ? <img src={avatarUrl} alt="Profile Display" style={{ width: '100%', height: '100%', objectFit: 'cover' }} /> : <User size={24} color="#94a3b8" />}
                </div>
                <div>
                  <input type="file" accept="image/*" ref={fileInputRef} onChange={handleFileChange} style={{ display: 'none' }} />
                  <button type="button" onClick={() => fileInputRef.current?.click()} style={{ backgroundColor: 'transparent', color: '#0f766e', border: '1px solid #0f766e', padding: '6px 12px', borderRadius: '6px', fontSize: '0.85rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '6px', cursor: 'pointer' }}>
                    <Upload size={14} /> Upload Picture
                  </button>
                  <div style={{ fontSize: '0.75rem', color: '#94a3b8', marginTop: '4px' }}>Recommended: Square image</div>
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '0.75rem' }}>
              {authProvider !== 'email' && (
                <div style={{ fontSize: '0.8rem', color: '#64748b', fontStyle: 'italic', marginBottom: '8px' }}>Social login: Password not required</div>
              )}
              <button type="submit" disabled={isSaving} style={{ backgroundColor: '#0D4C7A', color: 'white', padding: '10px 24px', borderRadius: '8px', border: 'none', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', opacity: isSaving ? 0.7 : 1, minWidth: '150px', justifyContent: 'center' }}>
                <Save size={16} /> {isSaving ? 'Saving...' : 'Save Changes'}
              </button>
            </div>
          </div>
        </form>
      </div>

      {/* Security Section (Password Update) */}
      {authProvider === 'email' && (
        <div style={{ backgroundColor: 'white', borderRadius: '16px', padding: '2rem', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)', border: '1px solid #e2e8f0', marginBottom: '2rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '1.5rem', borderBottom: '1px solid #e2e8f0', paddingBottom: '0.5rem' }}>
            <Shield size={20} color="#0D4C7A" />
            <h2 style={{ fontSize: '1.2rem', fontWeight: 700, margin: 0 }}>Security</h2>
          </div>
          
          <form onSubmit={handleUpdatePassword} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <div className="grid-2">
              <div>
                <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 600, color: '#475569', marginBottom: '0.5rem' }}>New Password</label>
                <div style={{ position: 'relative' }}>
                  <Key size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }} />
                  <input type="password" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} placeholder="Minimum 8 characters" required style={{ width: '100%', padding: '10px 10px 10px 40px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.95rem', outline: 'none' }} />
                </div>
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 600, color: '#475569', marginBottom: '0.5rem' }}>Confirm New Password</label>
                <div style={{ position: 'relative' }}>
                  <Key size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }} />
                  <input type="password" value={confirmNewPassword} onChange={(e) => setConfirmNewPassword(e.target.value)} placeholder="Confirm your new password" required style={{ width: '100%', padding: '10px 10px 10px 40px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.95rem', outline: 'none' }} />
                </div>
              </div>
            </div>
            
            <div className="settings-password-footer" style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', borderTop: '1px solid #e2e8f0', paddingTop: '1.5rem', marginTop: '0.5rem', gap: '1rem', flexWrap: 'wrap' }}>
              <div className="settings-password-field">
                <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 600, color: '#475569', marginBottom: '0.5rem' }}>Current Password (Required)</label>
                <div style={{ position: 'relative' }}>
                  <Lock size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }} />
                  <input type="password" value={currentPasswordForUpdate} onChange={(e) => setCurrentPasswordForUpdate(e.target.value)} placeholder="Verify your current password" required style={{ width: '100%', padding: '10px 10px 10px 40px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.95rem', outline: 'none' }} />
                </div>
              </div>
              <button type="submit" disabled={isUpdatingPassword} style={{ backgroundColor: '#0f172a', color: 'white', padding: '10px 24px', borderRadius: '8px', border: 'none', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', opacity: isUpdatingPassword ? 0.7 : 1 }}>
                <Shield size={16} /> {isUpdatingPassword ? 'Updating...' : 'Update Password'}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Account Actions Section */}
      <div style={{ backgroundColor: '#fff1f2', borderRadius: '16px', padding: '2rem', border: '1px solid #ffe4e6' }}>
        <h2 style={{ fontSize: '1.2rem', fontWeight: 700, color: '#e11d48', marginBottom: '0.5rem' }}>Account Actions</h2>
        <p style={{ color: '#9f1239', fontSize: '0.9rem', marginBottom: '1.5rem' }}>Securely log out of your WorkSphere session. You will need to sign in again to access your dashboard.</p>
        <button onClick={handleLogout} style={{ backgroundColor: '#e11d48', color: 'white', padding: '10px 24px', borderRadius: '8px', border: 'none', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
          <LogOut size={16} /> Sign Out Securely
        </button>
      </div>

      {/* Password Confirmation Modal for Personal Info Save */}
      {showPasswordModal && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 9999 }}>
          <div style={{ backgroundColor: 'white', padding: '2rem', borderRadius: '12px', width: '100%', maxWidth: '400px', boxShadow: '0 20px 25px -5px rgba(0,0,0,0.1)' }}>
            <h3 style={{ marginTop: 0, marginBottom: '1rem', fontSize: '1.2rem' }}>Confirm Password</h3>
            <p style={{ fontSize: '0.9rem', color: '#64748b', marginBottom: '1.5rem' }}>Please enter your current password to save these changes securely.</p>
            <div style={{ position: 'relative', marginBottom: '1.5rem' }}>
              <Lock size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }} />
              <input type="password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} placeholder="Current password" autoFocus style={{ width: '100%', padding: '10px 10px 10px 40px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.95rem', outline: 'none' }} onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); executeSave(confirmPassword); } }} />
            </div>
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '1rem' }}>
              <button onClick={() => { setShowPasswordModal(false); setConfirmPassword(''); }} style={{ padding: '8px 16px', borderRadius: '6px', border: '1px solid #e2e8f0', backgroundColor: 'transparent', cursor: 'pointer', fontWeight: 600 }}>Cancel</button>
              <button onClick={() => executeSave(confirmPassword)} disabled={!confirmPassword || isSaving} style={{ padding: '8px 16px', borderRadius: '6px', border: 'none', backgroundColor: '#0D4C7A', color: 'white', cursor: 'pointer', fontWeight: 600, opacity: (!confirmPassword || isSaving) ? 0.7 : 1 }}>{isSaving ? 'Verifying...' : 'Confirm'}</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
