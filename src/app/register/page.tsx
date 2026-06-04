"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import Navbar from "@/components/Navbar";
import { User, Building2, Briefcase, GraduationCap, CheckCircle2, ArrowRight } from "lucide-react";
import Link from "next/link";

type Role = "Professional" | "Employer" | "Organization" | "Academic";

export default function RegisterPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [step, setStep] = useState(1);
  const [role, setRole] = useState<Role | "">("");

  const handleOAuthSignIn = async (provider: "github" | "google") => {
    try {
      const supabase = createClient();
      const { data, error: oauthError } = await supabase.auth.signInWithOAuth({
        provider,
        options: { redirectTo: `${window.location.origin}/auth/callback` },
      });
      if (oauthError) {
        setError(oauthError.message);
      }
    } catch (err: any) {
      console.error(err);
      setError(err.message || `Failed to initialize ${provider} login.`);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (step === 1) { setStep(2); return; }
    setIsLoading(true);
    setError("");
    setSuccess("");
    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password, role }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to register");
      setSuccess(data.message);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const roles = [
    { id: "PROFESSIONAL" as Role, title: "Professional", desc: "Apply for jobs, freelance, and build your portfolio.", icon: <Briefcase size={32} color="var(--primary)" /> },
    { id: "EMPLOYER" as Role, title: "Employer", desc: "Post opportunities and hire global talent.", icon: <User size={32} color="var(--accent)" /> },
    { id: "ORGANIZATION" as Role, title: "Organization", desc: "Recruit at scale and manage departments.", icon: <Building2 size={32} color="var(--warning)" /> },
    { id: "ACADEMIC" as Role, title: "Research / Academic", desc: "Post research projects and find collaborators.", icon: <GraduationCap size={32} color="var(--primary)" /> },
  ];

  return (
    <main style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <Navbar />
      <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", padding: "var(--space-6) var(--space-2)" }}>
        <div className="card" style={{ width: "100%", maxWidth: "600px", padding: "var(--space-6)" }}>
          <form onSubmit={handleSubmit}>
            {error && <div style={{ padding: "var(--space-2)", backgroundColor: "rgba(239,68,68,0.1)", color: "rgb(239,68,68)", borderRadius: "var(--radius)", fontSize: "14px", textAlign: "center", marginBottom: "var(--space-3)" }}>{error}</div>}
            {success && <div style={{ padding: "var(--space-2)", backgroundColor: "rgba(0,168,120,0.1)", color: "var(--accent)", borderRadius: "var(--radius)", fontSize: "14px", textAlign: "center", marginBottom: "var(--space-3)" }}>{success}</div>}

            {step === 1 ? (
              <>
                <h2 style={{ textAlign: "center", marginBottom: "var(--space-1)" }}>Join WorkSphere</h2>
                <p style={{ textAlign: "center", color: "var(--text-secondary)", marginBottom: "var(--space-4)" }}>Start your journey in the global ecosystem.</p>

                <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-2)", marginBottom: "var(--space-3)" }}>
                  {/* Google OAuth Button */}
                  <button
                    type="button"
                    onClick={() => handleOAuthSignIn("google")}
                    style={{ width: "100%", height: "48px", display: "flex", alignItems: "center", justifyContent: "center", gap: "10px", border: "1px solid var(--border)", borderRadius: "var(--radius)", backgroundColor: "white", color: "var(--text-primary)", fontWeight: 600, fontSize: "15px", cursor: "pointer", transition: "background-color 0.2s" }}
                  >
                    <svg width="20" height="20" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
                      <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                      <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
                      <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
                    </svg>
                    Continue with Google
                  </button>

                  {/* GitHub OAuth Button */}
                  <button
                    type="button"
                    onClick={() => handleOAuthSignIn("github")}
                    style={{ width: "100%", height: "48px", display: "flex", alignItems: "center", justifyContent: "center", gap: "10px", border: "1px solid var(--border)", borderRadius: "var(--radius)", backgroundColor: "#24292e", color: "white", fontWeight: 600, fontSize: "15px", cursor: "pointer" }}
                  >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="white"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"/></svg>
                    Continue with GitHub
                  </button>
                </div>

                <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "var(--space-3)" }}>
                  <div style={{ flex: 1, height: "1px", backgroundColor: "var(--border)" }}></div>
                  <span style={{ fontSize: "13px", color: "var(--text-secondary)" }}>or register with email</span>
                  <div style={{ flex: 1, height: "1px", backgroundColor: "var(--border)" }}></div>
                </div>

                <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-3)" }}>
                  <div className="input-group">
                    <label className="input-label">Email Address</label>
                    <input type="email" placeholder="name@company.com" value={email} onChange={(e) => setEmail(e.target.value)} required />
                  </div>
                  <div className="input-group">
                    <label className="input-label">Password</label>
                    <input type="password" placeholder="········" value={password} onChange={(e) => setPassword(e.target.value)} required />
                  </div>
                  <button type="submit" className="btn btn-primary" style={{ width: "100%", marginTop: "var(--space-2)" }}>
                    Next: Choose Role
                  </button>
                  <p style={{ textAlign: "center", fontSize: "14px", marginTop: "var(--space-2)" }}>
                    Already have an account? <Link href="/login" style={{ fontWeight: 600 }}>Sign In</Link>
                  </p>
                </div>
              </>
            ) : (
              <>
                <h2 style={{ textAlign: "center", marginBottom: "var(--space-1)" }}>Select Your Primary Role</h2>
                <p style={{ textAlign: "center", color: "var(--text-secondary)", marginBottom: "var(--space-4)" }}>This helps us personalize your experience.</p>
                {isLoading ? (
                  <div style={{ textAlign: "center", padding: "var(--space-8)" }}>
                    <div className="spinner" style={{ marginBottom: "var(--space-4)" }}></div>
                    <h3>Setting up your account...</h3>
                    <p style={{ color: "var(--text-secondary)" }}>Configuring your professional workspace.</p>
                  </div>
                ) : (
                  <>
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "var(--space-2)", marginBottom: "var(--space-4)" }}>
                      {roles.map((r) => (
                        <div key={r.id} onClick={() => setRole(r.id)} style={{ border: role === r.id ? "2px solid var(--primary)" : "1px solid var(--border)", borderRadius: "var(--radius)", padding: "var(--space-3)", cursor: "pointer", transition: "all 0.2s", backgroundColor: role === r.id ? "rgba(13,76,122,0.05)" : "transparent", position: "relative" }}>
                          {role === r.id && <CheckCircle2 size={18} color="var(--primary)" style={{ position: "absolute", top: "8px", right: "8px" }} />}
                          <div style={{ marginBottom: "var(--space-1)" }}>{r.icon}</div>
                          <div style={{ fontWeight: 600, fontSize: "16px" }}>{r.title}</div>
                          <div style={{ fontSize: "12px", color: "var(--text-secondary)", marginTop: "4px" }}>{r.desc}</div>
                        </div>
                      ))}
                    </div>
                    <div style={{ display: "flex", gap: "var(--space-2)" }}>
                      <button type="button" className="btn btn-secondary" style={{ flex: 1 }} onClick={() => setStep(1)}>Back</button>
                      <button type="submit" className="btn btn-primary" style={{ flex: 2 }} disabled={!role || isLoading}>
                        {isLoading ? "Creating..." : "Complete Registration"} <ArrowRight size={18} />
                      </button>
                    </div>
                  </>
                )}
              </>
            )}
          </form>
        </div>
      </div>
    </main>
  );
}