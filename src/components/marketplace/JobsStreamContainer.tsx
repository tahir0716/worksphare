"use client";

import { useState } from "react";
import { 
  MapPin, 
  DollarSign, 
  Briefcase, 
  Star,
  Bookmark,
  Users
} from "lucide-react";
import { useWorkspaceContext } from "@/context/WorkspaceContext";
import { registerProposal } from "@/backend/stateEngine";
import { useProfileRouter } from "@/hooks/useProfileRouter";

type Opportunity = {
  id: string;
  clientId?: string;
  title: string;
  company: string;
  location: string;
  type: string;
  salary: string;
  postedAt: string;
  skills: string[];
  description: string;
  reputation: number;
  bids_count: number;
  clientTrustTier: string;
  clientReputationScore: number;
};

export default function JobsStreamContainer({ bidFloor }: { bidFloor: number }) {
  const { deductBps } = useWorkspaceContext();
  const { navigateToProfile } = useProfileRouter();
  const [opportunities] = useState<Opportunity[]>([
    {
      id: "lst_1",
      clientId: "e1",
      title: "Senior Full-Stack Developer",
      company: "CloudScale AI",
      location: "Remote (Global)",
      type: "Full-time",
      salary: "$120,000 - $160,000",
      postedAt: "2h ago",
      skills: ["React", "Node.js", "PostgreSQL"],
      description: "We are looking for a senior engineer to lead our core platform team. Experience with AI scaling is a plus.",
      reputation: 4.9,
      bids_count: 14,
      clientTrustTier: 'MVP',
      clientReputationScore: 4.9
    },
    {
      id: "2",
      clientId: "e2",
      title: "UX/UI Designer for FinTech App",
      company: "NeoBank",
      location: "London, UK / Remote",
      type: "Freelance",
      salary: "$85 / hr",
      postedAt: "5h ago",
      skills: ["Figma", "Design Systems", "Prototyping"],
      description: "Need a designer to revamp our mobile banking experience. 3-month contract with potential for extension.",
      reputation: 4.8,
      bids_count: 8,
      clientTrustTier: 'VIP Client/Recruiter',
      clientReputationScore: 4.8
    }
  ]);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-4)" }}>
      {opportunities.map((opt: any) => (
        <div key={opt.id} className="card" style={{ border: "1px solid var(--border)" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "var(--space-2)" }}>
            <div>
              <h3 style={{ fontSize: "18px", fontWeight: 700, margin: 0, color: "var(--text-primary)" }}>{opt.title}</h3>
              
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '12px', color: '#64748b', marginTop: '6px', flexWrap: 'wrap' }}>
                <span 
                  onClick={(e) => {
                    e.stopPropagation();
                    navigateToProfile(opt.clientId || 'default', 'employer');
                  }}
                  style={{ fontWeight: 700, color: '#0f172a', cursor: 'pointer', textDecoration: 'none' }}
                  onMouseEnter={(e) => e.currentTarget.style.textDecoration = 'underline'}
                  onMouseLeave={(e) => e.currentTarget.style.textDecoration = 'none'}
                >
                  {opt.company}
                </span>
                <span>•</span>
                <span style={{ display: 'inline-flex', alignItems: 'center', fontSize: '10px', padding: '2px 8px', backgroundColor: '#f8fafc', border: '1px solid #e2e8f0', color: '#475569', borderRadius: '6px', fontWeight: 500 }}>
                  Tier Status: {opt.clientTrustTier}
                </span>
                <span>•</span>
                <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>★ {opt.clientReputationScore || '5.0'} Reputation</span>
              </div>

              <div style={{ display: "flex", gap: "var(--space-3)", marginTop: "4px", fontSize: "12px", color: "var(--text-secondary)" }}>
                <span style={{ display: "flex", alignItems: "center", gap: "4px" }}><MapPin size={14} /> {opt.location}</span>
                <span>{opt.postedAt}</span>
              </div>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "4px", backgroundColor: "rgba(0, 168, 120, 0.1)", padding: "4px 8px", borderRadius: "6px" }}>
              <Star size={14} color="var(--accent)" fill="var(--accent)" />
              <span style={{ fontSize: "12px", fontWeight: 700, color: "var(--accent)" }}>{opt.reputation} Rep</span>
            </div>
          </div>

          <p style={{ fontSize: "14px", color: "var(--text-secondary)", marginBottom: "var(--space-3)", lineHeight: 1.5 }}>
            {opt.description}
          </p>

          <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginBottom: "var(--space-4)" }}>
            {opt.skills.map((skill: string) => (
              <span key={skill} style={{ fontSize: "11px", backgroundColor: "var(--background)", padding: "4px 10px", borderRadius: "6px", border: "1px solid var(--border)", color: "var(--text-primary)", fontWeight: 500 }}>{skill}</span>
            ))}
          </div>

          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingTop: "var(--space-2)", borderTop: "1px solid var(--border)" }}>
            <div style={{ display: "flex", gap: "var(--space-3)", fontSize: "13px", color: "var(--text-secondary)" }}>
              <span style={{ display: "flex", alignItems: "center", gap: "4px", color: "var(--text-primary)", fontWeight: 600 }}><DollarSign size={14} /> {opt.salary}</span>
              <span style={{ display: "flex", alignItems: "center", gap: "4px" }}><Briefcase size={14} /> {opt.type}</span>
              <span style={{ display: "flex", alignItems: "center", gap: "4px", color: "var(--primary)" }}><Users size={14} /> Bids: {opt.bids_count}</span>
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
                  id={`bid-input-${opt.id}`}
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
                  const input = document.getElementById(`bid-input-${opt.id}`) as HTMLInputElement;
                  const amount = parseInt(input.value);
                  
                  if (amount < bidFloor) {
                    alert(`Bids must allocate a minimum of ${bidFloor} BPs to enter the ranking calculation pool.`);
                    return;
                  }

                  if (deductBps(amount)) {
                    registerProposal({
                      id: Math.random().toString(36).substr(2, 9),
                      listingId: opt.id,
                      candidateName: "Current User",
                      profileReputationScore: 9.2,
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
