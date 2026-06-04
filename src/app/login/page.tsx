"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();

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
    setIsLoading(true);
    setError("");
    try {
      const supabase = createClient();
      const { error: authError } = await supabase.auth.signInWithPassword({ email, password });
      if (authError) {
        if (authError.message.includes("Email not confirmed")) {
          throw new Error("Please verify your email before signing in.");
        }
        throw authError;
      }
      router.push("/dashboard");
    } catch (err: any) {
      setError(err.message || "Invalid email or password");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <Navbar />
      <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", padding: "var(--space-6) var(--space-2)" }}>
        <div className="card" style={{ width: "100%", maxWidth: "450px", padding: "var(--space-6)" }}>
          <h2 style={{ textAlign: "center", marginBottom: "var(--space-1)" }}>Welcome Back</h2>
          <p style={{ textAlign: "center", color: "var(--text-secondary)", marginBottom: "var(--space-4)" }}>
            Access your professional global identity.
          </p>

          <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "var(--space-3)" }}>
            {error && (
              <div style={{ padding: "var(--space-2)", backgroundColor: "rgba(239,68,68,0.1)", color: "rgb(239,68,68)", borderRadius: "var(--radius)", fontSize: "14px", textAlign: "center" }}>
                {error}
              </div>
            )}

            <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-2)" }}>
              {/* Google Button */}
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

              {/* GitHub Button */}
              <button
                type="button"
                onClick={() => handleOAuthSignIn("github")}
                style={{ width: "100%", height: "48px", display: "flex", alignItems: "center", justifyContent: "center", gap: "10px", border: "1px solid var(--border)", borderRadius: "var(--radius)", backgroundColor: "#24292e", color: "white", fontWeight: 600, fontSize: "15px", cursor: "pointer" }}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="white"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"/></svg>
                Continue with GitHub
              </button>
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: "var(--space-2)", color: "var(--text-secondary)", fontSize: "14px" }}>
              <hr style={{ flex: 1, border: "none", borderTop: "1px solid var(--border)" }} />
              OR
              <hr style={{ flex: 1, border: "none", borderTop: "1px solid var(--border)" }} />
            </div>

            <div className="input-group">
              <label className="input-label">Email Address</label>
              <input type="email" placeholder="name@company.com" value={email} onChange={(e) => setEmail(e.target.value)} required />
            </div>

            <div className="input-group">
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <label className="input-label">Password</label>
                <Link href="/forgot-password" style={{ fontSize: "12px", color: "var(--primary)", fontWeight: 600 }}>Forgot?</Link>
              </div>
              <input type="password" placeholder="········" value={password} onChange={(e) => setPassword(e.target.value)} required />
            </div>

            <button type="submit" className="btn btn-primary" style={{ width: "100%", marginTop: "var(--space-2)" }} disabled={isLoading}>
              {isLoading ? "Signing in..." : "Sign In"} <ArrowRight size={18} />
            </button>

            <p style={{ textAlign: "center", fontSize: "14px", marginTop: "var(--space-2)" }}>
              Don't have an account? <Link href="/register" style={{ fontWeight: 600 }}>Join WorkSphere</Link>
            </p>
          </form>
        </div>
      </div>
    </main>
  );
}