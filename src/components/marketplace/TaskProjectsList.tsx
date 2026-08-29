"use client";

import { useState } from "react";
import { 
  MapPin, 
  DollarSign, 
  Briefcase, 
  Star,
  Bookmark,
  Users,
  Clock,
  Target
} from "lucide-react";
import { useWorkspaceContext } from "@/context/WorkspaceContext";
import { addProposal } from "@/backend/mockDatabase";

type Project = {
  id: string;
  title: string;
  client: string;
  duration: string;
  budget: string;
  postedAt: string;
  skills: string[];
  description: string;
  bids_count: number;
};

export default function TaskProjectsList() {
  const { deductBps } = useWorkspaceContext();
  const [projects] = useState<Project[]>([
    {
      id: "p1",
      title: "Develop custom high-fidelity Next.js web architecture",
      client: "EcoTech Solutions",
      duration: "2 weeks",
      budget: "$1,200",
      postedAt: "1h ago",
      skills: ["Next.js", "TypeScript", "Tailwind"],
      description: "Need a specialist to build the core foundation of our new platform.",
      bids_count: 5
    },
    {
      id: "p2",
      title: "Figma UI Redesign for Crypto Dashboard",
      client: "CoinFlow",
      duration: "1 month",
      budget: "$2,500",
      postedAt: "3h ago",
      skills: ["Figma", "UI/UX", "Crypto"],
      description: "Complete overhaul of our trading dashboard for improved conversion.",
      bids_count: 12
    }
  ]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
      {projects.map((proj) => (
        <div key={proj.id} className="card" style={{ border: "1px solid var(--border)" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "var(--space-3)" }}>
            <div style={{ display: "flex", gap: "var(--space-3)" }}>
              <div style={{ width: "48px", height: "48px", borderRadius: "10px", backgroundColor: "#f8fafc", border: "1px solid #e2e8f0", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <Target size={24} color="var(--primary)" />
              </div>
              <div>
                <h3 style={{ fontSize: "16px", fontWeight: 700, margin: 0 }}>{proj.title}</h3>
                <div style={{ display: "flex", gap: "12px", marginTop: "4px", fontSize: "12px", color: "var(--text-secondary)" }}>
                  <span style={{ fontWeight: 600, color: "var(--primary)" }}>{proj.client}</span>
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

            <div style={{ display: "flex", gap: "var(--space-2)", alignItems: "center" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "8px", backgroundColor: "var(--background)", padding: "4px 8px", borderRadius: "8px", border: "1px solid var(--border)" }}>
                <span style={{ fontSize: "12px", color: "var(--text-secondary)", fontWeight: 600 }}>Stake:</span>
                <input 
                  type="number" 
                  min="5" 
                  defaultValue="5"
                  id={`bid-input-proj-${proj.id}`}
                  style={{ width: "50px", border: "none", background: "none", fontSize: "14px", fontWeight: 700, outline: "none" }}
                />
              </div>
              <button 
                className="btn btn-primary" 
                style={{ height: "36px", fontSize: "13px", backgroundColor: "#10b981", borderColor: "#10b981" }}
                onClick={(e) => {
                  const input = document.getElementById(`bid-input-proj-${proj.id}`) as HTMLInputElement;
                  const amount = parseInt(input.value);
                  
                  if (amount < 5) {
                    alert("Minimum allocation of 5 BPs required to place a bid.");
                    return;
                  }

                  if (deductBps(amount)) {
                    addProposal({
                      id: Math.random().toString(36).substr(2, 9),
                      projectId: proj.id,
                      professionalName: "Current User",
                      profileReputation: 9.0,
                      bidAmount: amount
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
