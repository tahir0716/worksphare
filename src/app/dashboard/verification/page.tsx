"use client";

import { 
  ShieldCheck, 
  Upload, 
  FileText, 
  CheckCircle2, 
  Clock, 
  AlertCircle,
  Building2,
  UserCheck
} from "lucide-react";

export default function VerificationPage() {
  return (
    <div style={{ maxWidth: "800px", margin: "0 auto" }}>
      <div style={{ marginBottom: "var(--space-4)" }}>
        <h1>Trust & Verification</h1>
        <p style={{ color: "var(--text-secondary)" }}>
          Verification badges increase your credibility and visibility on the platform by up to 40%.
        </p>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-4)" }}>
        
        {/* Identity Verification */}
        <div className="card">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
            <div style={{ display: "flex", gap: "var(--space-3)" }}>
              <div style={{ backgroundColor: "rgba(0, 168, 120, 0.1)", width: "48px", height: "48px", borderRadius: "8px", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <UserCheck color="var(--accent)" size={24} />
              </div>
              <div>
                <h3>Identity Verification</h3>
                <p style={{ fontSize: "14px", color: "var(--text-secondary)", marginTop: "4px" }}>
                  Confirm your legal identity via government-issued documents.
                </p>
              </div>
            </div>
            <span style={{ 
              padding: "4px 12px", 
              backgroundColor: "rgba(0, 168, 120, 0.1)", 
              color: "var(--accent)", 
              borderRadius: "20px", 
              fontSize: "12px", 
              fontWeight: 700,
              display: "flex",
              alignItems: "center",
              gap: "4px"
            }}>
              <CheckCircle2 size={14} /> Verified
            </span>
          </div>

          <div style={{ marginTop: "var(--space-3)", padding: "var(--space-3)", border: "1px dashed var(--border)", borderRadius: "var(--radius)", backgroundColor: "rgba(0,0,0,0.01)" }}>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: "14px" }}>
              <span style={{ color: "var(--text-secondary)" }}>Document Type</span>
              <span style={{ fontWeight: 600 }}>Passport</span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: "14px", marginTop: "8px" }}>
              <span style={{ color: "var(--text-secondary)" }}>Verified On</span>
              <span style={{ fontWeight: 600 }}>March 12, 2026</span>
            </div>
          </div>
        </div>

        {/* Employer Verification */}
        <div className="card">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
            <div style={{ display: "flex", gap: "var(--space-3)" }}>
              <div style={{ backgroundColor: "rgba(13, 76, 122, 0.1)", width: "48px", height: "48px", borderRadius: "8px", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <Building2 color="var(--primary)" size={24} />
              </div>
              <div>
                <h3>Organization Verification</h3>
                <p style={{ fontSize: "14px", color: "var(--text-secondary)", marginTop: "4px" }}>
                  Verify your company legitimacy to post high-value opportunities.
                </p>
              </div>
            </div>
            <span style={{ 
              padding: "4px 12px", 
              backgroundColor: "rgba(245, 158, 11, 0.1)", 
              color: "var(--warning)", 
              borderRadius: "20px", 
              fontSize: "12px", 
              fontWeight: 700,
              display: "flex",
              alignItems: "center",
              gap: "4px"
            }}>
              <Clock size={14} /> Pending
            </span>
          </div>

          <p style={{ fontSize: "14px", color: "var(--text-secondary)", marginTop: "var(--space-3)" }}>
            Your business registration documents are currently being reviewed by our compliance team. This typically takes 24-48 hours.
          </p>
        </div>

        {/* Skill Verification */}
        <div className="card">
          <div style={{ display: "flex", gap: "var(--space-3)" }}>
            <div style={{ backgroundColor: "rgba(0, 168, 120, 0.1)", width: "48px", height: "48px", borderRadius: "8px", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <ShieldCheck color="var(--accent)" size={24} />
            </div>
            <div>
              <h3>Skill Verification</h3>
              <p style={{ fontSize: "14px", color: "var(--text-secondary)", marginTop: "4px" }}>
                Take assessments or link credentials to earn verified skill badges.
              </p>
              <button className="btn btn-secondary" style={{ marginTop: "var(--space-3)", height: "36px" }}>
                Browse Assessments
              </button>
            </div>
          </div>
        </div>

        {/* Dispute Submission (Placeholder for Trust) */}
        <div className="card" style={{ border: "1px solid var(--error)", backgroundColor: "rgba(239, 68, 68, 0.02)" }}>
          <div style={{ display: "flex", gap: "var(--space-3)" }}>
            <div style={{ backgroundColor: "rgba(239, 68, 68, 0.1)", width: "48px", height: "48px", borderRadius: "8px", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <AlertCircle color="var(--error)" size={24} />
            </div>
            <div style={{ flex: 1 }}>
              <h3>Raise a Dispute</h3>
              <p style={{ fontSize: "14px", color: "var(--text-secondary)", marginTop: "4px" }}>
                If you have an issue with a contract, our mediation team is here to help.
              </p>
              <div style={{ marginTop: "var(--space-3)" }}>
                <textarea 
                  placeholder="Describe the issue in detail..." 
                  style={{ minHeight: "100px", fontSize: "14px", border: "1px solid var(--error)" }}
                />
                <button className="btn btn-destructive" style={{ marginTop: "var(--space-2)", height: "36px" }}>
                  Submit Claim
                </button>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
