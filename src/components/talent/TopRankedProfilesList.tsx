"use client";

import { useState } from "react";
import { useProfileRouter } from "@/hooks/useProfileRouter";

type TalentProfile = {
  id: string;
  name: string;
  headlineTitle: string;
  level: number;
  reputationScore: number;
  avatarColor?: string;
  role?: 'professional' | 'researcher';
};

export default function TopRankedProfilesList({ sortCriteria, showReputationBadges }: { sortCriteria: string, showReputationBadges: boolean }) {
  const { navigateToProfile } = useProfileRouter();
  const [profiles] = useState<TalentProfile[]>([
    {
      id: "t1",
      name: "Alex Rivera",
      headlineTitle: "Senior DevOps Engineer & Cloud Architect",
      level: 7,
      reputationScore: 9.8,
      avatarColor: "#02416c",
      role: 'professional'
    },
    {
      id: "t2",
      name: "Priya Sharma",
      headlineTitle: "Full-Stack Web3 Developer | Smart Contract Specialist",
      level: 4,
      reputationScore: 9.6,
      avatarColor: "#0f172a",
      role: 'professional'
    },
    {
      id: "t3",
      name: "David Chen",
      headlineTitle: "Principal Product Designer | Design Systems Lead",
      level: 9,
      reputationScore: 9.9,
      avatarColor: "#1e293b",
      role: 'professional'
    }
  ]);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
      {profiles.map((profile) => (
        <div 
          key={profile.id} 
          onClick={() => navigateToProfile(profile.id, profile.role || 'professional')}
          style={{ 
            display: "flex", 
            justifyContent: "space-between", 
            alignItems: "center", 
            backgroundColor: "white", 
            border: "1px solid #e2e8f0", 
            padding: "16px", 
            borderRadius: "12px", 
            boxShadow: "0 1px 2px rgba(0,0,0,0.05)",
            cursor: "pointer",
            transition: "all 0.2s"
          }}
          className="talent-row-hover"
        >
          <style dangerouslySetInnerHTML={{ __html: `
            .talent-row-hover:hover {
              border-color: #02416c !important;
              box-shadow: 0 4px 12px rgba(0,0,0,0.08) !important;
            }
            .talent-row-hover:hover h3 {
              color: #02416c !important;
            }
          `}} />
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <div style={{ 
              width: "40px", 
              height: "40px", 
              borderRadius: "50%", 
              backgroundColor: profile.avatarColor || "#02416c", 
              color: "white", 
              display: "flex", 
              alignItems: "center", 
              justifyContent: "center", 
              fontWeight: 700, 
              position: "relative",
              transition: "background 0.2s"
            }}>
              {profile.name.charAt(0)}
            </div>
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <h3 style={{ fontSize: "16px", fontWeight: 700, color: "#0f172a", margin: 0, transition: "color 0.2s" }}>{profile.name}</h3>
                <span style={{ 
                  backgroundColor: "#f1f5f9", 
                  color: "#334155", 
                  border: "1px solid #e2e8f0", 
                  fontSize: "10px", 
                  fontWeight: 900, 
                  padding: "2px 6px", 
                  borderRadius: "4px",
                  textTransform: "uppercase"
                }}>
                  LEVEL {profile.level || 1}
                </span>
              </div>
              <p style={{ fontSize: "12px", color: "#64748b", margin: 0 }}>{profile.headlineTitle}</p>
            </div>
          </div>

          <div style={{ textAlign: "right", display: "flex", flexDirection: "column", alignItems: "flex-end", gap: "4px" }}>
            <span style={{ 
              display: "inline-block", 
              backgroundColor: "#eff6ff", 
              color: "#2563eb", 
              fontSize: "12px", 
              fontWeight: 600, 
              padding: "4px 10px", 
              borderRadius: "20px", 
              border: "1px solid #bfdbfe" 
            }}>
              Ecosystem Score: {profile.reputationScore} / 10
            </span>
            <p style={{ fontSize: "10px", color: "#94a3b8", margin: 0 }}>Ranked by Profile Core & Performance Metrics</p>
          </div>
        </div>
      ))}
    </div>
  );
}
