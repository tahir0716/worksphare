"use client";

import { useState } from "react";
import { 
  DollarSign, 
  Users,
  Clock,
  Target,
  Bookmark
} from "lucide-react";
import { useWorkspaceContext } from "@/context/WorkspaceContext";
import { registerProposal } from "@/backend/stateEngine";
import { useProfileRouter } from "@/hooks/useProfileRouter";

type Project = {
  id: string;
  clientId?: string;
  title: string;
  client: string;
  duration: string;
  budget: string;
  postedAt: string;
  skills: string[];
  description: string;
  bids_count: number;
  clientTrustTier: string;
  clientReputationScore: number;
};

export default function ProjectsStreamContainer({ bidFloor }: { bidFloor: number }) {
  const { deductBps } = useWorkspaceContext();
  const { navigateToProfile } = useProfileRouter();
  const [projects] = useState<Project[]>([
    {
      id: "lst_2",
      clientId: "e1",
      title: "Next.js App Optimization Task",
      client: "Boutique Brand",
      duration: "1 week",
      budget: "$3,500",
      postedAt: "1h ago",
      skills: ["Next.js", "Performance", "React"],
      description: "Optimize the core landing page and checkout flow for maximum performance scores.",
      bids_count: 5,
      clientTrustTier: 'VIP Client/Recruiter',
      clientReputationScore: 4.9
    },
    {
      id: "lst_3",
      clientId: "e2",
      title: "Blockchain Security Audit",
      client: "DeFi protocol",
      duration: "3 weeks",
      budget: "$5,000",
      postedAt: "5h ago",
      skills: ["Solidity", "Security", "Auditing"],
      description: "Review smart contracts for common vulnerabilities and optimize gas usage.",
      bids_count: 12,
      clientTrustTier: 'VVIP Client/Recruiter',
      clientReputationScore: 5.0
    }
  ]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
      {projects.map((proj: any) => (
        <div key={proj.id} className="card" style={{ border: "1px solid var(--border)" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "var(--space-3)" }}>
            <div style={{ display: "flex", gap: "var(--space-3)" }}>
              <div style={{ width: "48px", height: "48px", borderRadius: "10px", backgroundColor: "#f8fafc", border: "1px solid #e2e8f0", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <Target size={24} color="var(--primary)" />
              </div>
              <div>
                <h3 style={{ fontSize: "16px", fontWeight: 700, margin: 0 }}>{proj.title}</h3>
                
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '12px', color: '#64748b', marginTop: '4px', flexWrap: 'wrap' }}>
                  <span 
                    onClick={(e) => {
                      e.stopPropagation();
                      navigateToProfile(proj.clientId || 'default', 'employer');
                    }}
                    style={{ fontWeight: 700, color: '#0f172a', cursor: 'pointer', textDecoration: 'none' }}
                    onMouseEnter={(e) => e.currentTarget.style.textDecoration = 'underline'}
                    onMouseLeave={(e) => e.currentTarget.style.textDecoration = 'none'}
                  >
                    {proj.client}
                  </span>
                  <span>•</span>
                  <span style={{ display: 'inline-flex', alignItems: 'center', fontSize: '10px', padding: '2px 8px', backgroundColor: '#f8fafc', border: '1px solid #e2e8f0', color: '#475569', borderRadius: '6px', fontWeight: 500 }}>
                    Tier Status: {proj.clientTrustTier}
                  </span>
                  <span>•</span>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>★ {proj.clientReputationScore || '5.0'} Reputation</span>
                </div>

                <div style={{ display: "flex", gap: "12px", marginTop: "4px", fontSize: "12px", color: "var(--text-secondary)" }}>
                  <span style={{ display: "flex", alignItems: "center", gap: "4px" }}><Clock size={12} /> {proj.duration}</span>
                  <span>{proj.postedAt}</span>
                </div>
              </div>
            </div>
            <button style={{ background: "none", border: "none", color: "var(--text-secondary)", cursor: "pointer" }}><Bookmark size={20} /></button>
          </div>

          <p style={{ fontSize: "14px", color: "var(--text-secondary)", marginBottom: "var(--space-4)", lineHeight: 1.5 }}>{proj.description}</p>

          <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginBottom: "var(--space-4)" }}>
            {proj.skills.map((skill: string) => (
              <span key={skill} style={{ fontSize: "11px", backgroundColor: "var(--background)", padding: "4px 10px", borderRadius: "6px", border: "1px solid var(--border)", color: "var(--text-primary)", fontWeight: 500 }}>{skill}</span>
            ))}
          </div>

          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingTop: "var(--space-3)", borderTop: "1px solid var(--border)" }}>
            <div style={{ display: "flex", gap: "var(--space-4)", fontSize: "13px" }}>
              <span style={{ display: "flex", alignItems: "center", gap: "4px", fontWeight: 700, color: "#10b981" }}><DollarSign size={14} /> Budget: {proj.budget}</span>
              <span style={{ display: "flex", alignItems: "center", gap: "4px", color: "var(--text-secondary)" }}><Users size={14} /> {proj.bids_count} Bids</span>
            </div>

            <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
              {/* Refined Bid Input Styling for Perfect Visibility */}
              <div style={{ 
                display: 'flex', 
                alignItems: 'center', 
                gap: '12px', 
                backgroundColor: '#f8fafc', 
                border: '1px solid #e2e8f0', 
                padding: '8px', 
                borderRadius: '12px' 
              }}>
                <label style={{ fontSize: '12px', fontWeight: 600, color: '#64748b', whiteSpace: 'nowrap', paddingLeft: '4px' }}>
                  Stake BPs:
                </label>
                <input
                  type="number"
                  min={bidFloor}
                  defaultValue={bidFloor}
                  id={`bid-input-proj-${proj.id}`}
                  style={{ 
                    width: '80px', 
                    backgroundColor: 'white', 
                    fontSize: '14px', 
                    fontWeight: 700, 
                    color: '#0f172a', 
                    padding: '6px 10px', 
                    border: '1px solid #cbd5e1', 
                    borderRadius: '8px', 
                    outline: 'none',
                    display: 'block',
                    visibility: 'visible'
                  }} 
                />
              </div>

              <button 
                className="btn btn-primary" 
                style={{ height: "40px", fontSize: "13px", backgroundColor: "#10b981", borderColor: "#10b981", padding: '0 20px', fontWeight: 700 }}
                onClick={(e) => {
                  const input = document.getElementById(`bid-input-proj-${proj.id}`) as HTMLInputElement;
                  const amount = parseInt(input.value);
                  
                  if (amount < bidFloor) {
                    alert(`Bids must allocate a minimum of ${bidFloor} BPs to enter the ranking calculation pool.`);
                    return;
                  }

                  if (deductBps(amount)) {
                    registerProposal({
                      id: Math.random().toString(36).substr(2, 9),
                      listingId: proj.id,
                      candidateName: "Current User",
                      profileReputationScore: 9.0,
                      stakedBPs: amount,
                      progression: {
                        currentLevel: 1,
                        monthsAtCurrentLevel: 0,
                        historicalRating: 5.0,
                        onTimeCompletionPercentage: 100,
                        projectsCompletedInPeriod: 0
                      }
                    });
                    const btn = e.currentTarget;
                    btn.innerText = "Bid Staked!";
                    btn.disabled = true;
                    btn.style.backgroundColor = "var(--success)";
                  } else {
                    alert("Insufficient Bidding Points. Please upgrade your plan or top up your tokens.");
                  }
                }}
              >
                Place Bid
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
