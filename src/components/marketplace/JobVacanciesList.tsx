"use client";

import { useState } from "react";
import Link from "next/link";
import { 
  Search, 
  Filter, 
  MapPin, 
  Clock, 
  DollarSign, 
  Briefcase, 
  Star,
  Bookmark,
  Users,
  ChevronRight
} from "lucide-react";
import { useWorkspaceContext } from "@/context/WorkspaceContext";
import { addProposal } from "@/backend/mockDatabase";

type Opportunity = {
  id: string;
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
};

interface JobVacanciesListProps {
  searchPlaceholder: string;
  filterHeading: string;
}

export default function JobVacanciesList({ searchPlaceholder, filterHeading }: JobVacanciesListProps) {
  const { deductBps } = useWorkspaceContext();
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [opportunities] = useState<Opportunity[]>([
    {
      id: "1",
      title: "Senior Full-Stack Developer",
      company: "CloudScale AI",
      location: "Remote (Global)",
      type: "Full-time",
      salary: "$120,000 - $160,000",
      postedAt: "2h ago",
      skills: ["React", "Node.js", "PostgreSQL"],
      description: "We are looking for a senior engineer to lead our core platform team. Experience with AI scaling is a plus.",
      reputation: 4.9,
      bids_count: 14
    },
    {
      id: "2",
      title: "UX/UI Designer for FinTech App",
      company: "NeoBank",
      location: "London, UK / Remote",
      type: "Freelance",
      salary: "$85 / hr",
      postedAt: "5h ago",
      skills: ["Figma", "Design Systems", "Prototyping"],
      description: "Need a designer to revamp our mobile banking experience. 3-month contract with potential for extension.",
      reputation: 4.8,
      bids_count: 8
    },
    {
      id: "3",
      title: "Blockchain Research Associate",
      company: "Oxford Research Lab",
      location: "Oxford, UK",
      type: "Research",
      salary: "£45,000 / yr",
      postedAt: "1d ago",
      skills: ["Cryptography", "Ethereum", "Academic Writing"],
      description: "Join our team exploring Layer 2 scalability solutions. Requires a background in Computer Science.",
      reputation: 5.0,
      bids_count: 5
    }
  ]);

  return (
    <div className={`grid-sidebar-layout${filtersOpen ? " filters-open" : ""}`}>
      <button
        type="button"
        className="filter-toggle-btn btn btn-secondary"
        style={{ height: "38px", gridColumn: "1 / -1" }}
        onClick={() => setFiltersOpen(!filtersOpen)}
      >
        <Filter size={16} />
        {filtersOpen ? "Hide Filters" : "Show Filters"}
      </button>
      {/* Filters Sidebar */}
      <aside className="filter-panel-mobile" style={{ display: "flex", flexDirection: "column", gap: "var(--space-4)" }}>
        <div className="card">
          <div style={{ display: "flex", alignItems: "center", gap: "var(--space-1)", marginBottom: "var(--space-3)" }}>
            <Filter size={18} color="var(--primary)" />
            <h3>Filters</h3>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-3)" }}>
            <div>
              <label className="input-label">{filterHeading}</label>
              <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                {["Freelance Gig", "Remote Job", "Full-time", "Internship", "Research"].map(t => (
                  <label key={t} style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "14px", cursor: "pointer" }}>
                    <input type="checkbox" style={{ width: "16px", height: "16px" }} /> {t}
                  </label>
                ))}
              </div>
            </div>

            <div>
              <label className="input-label">Pay Range (Hourly)</label>
              <input type="range" min="0" max="200" style={{ accentColor: "var(--primary)" }} />
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: "12px", color: "var(--text-secondary)", marginTop: "4px" }}>
                <span>$0</span>
                <span>$200+</span>
              </div>
            </div>

            <div>
              <label className="input-label">Location</label>
              <input type="text" placeholder="City or Remote" style={{ fontSize: "14px" }} />
            </div>

            <button className="btn btn-primary" style={{ width: "100%", marginTop: "var(--space-2)" }}>
              Apply Filters
            </button>
          </div>
        </div>
      </aside>

      {/* Opportunities List */}
      <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-3)" }}>
        {/* Search Header */}
        <div className="card" style={{ display: "flex", gap: "var(--space-2)", padding: "var(--space-2)" }}>
          <div style={{ position: "relative", flex: 1 }}>
            <Search size={18} style={{ position: "absolute", left: "12px", top: "50%", transform: "translateY(-50%)", color: "var(--text-secondary)" }} />
            <input 
              type="text" 
              placeholder={searchPlaceholder} 
              style={{ paddingLeft: "40px", border: "none", height: "44px", width: "100%" }}
            />
          </div>
          <button className="btn btn-primary">Search</button>
        </div>

        {/* Opportunity Cards */}
        {opportunities.map((opt) => (
          <div key={opt.id} className="card" style={{ transition: "transform 0.2s, box-shadow 0.2s" }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "var(--space-1)" }}>
              <div style={{ display: "flex", gap: "var(--space-2)" }}>
                <div style={{ width: "48px", height: "48px", borderRadius: "8px", backgroundColor: "var(--background)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "20px", fontWeight: 700, color: "var(--primary)" }}>
                  {opt.company.charAt(0)}
                </div>
                <div>
                  <Link href={`/profile/${opt.company.toLowerCase().replace(/\s+/g, '-')}`} style={{ margin: 0, fontSize: '16px', fontWeight: 700, color: '#0f172a', textDecoration: 'none' }}>{opt.company}</Link>
                  <div style={{ display: "flex", alignItems: "center", gap: "var(--space-2)", fontSize: "14px", color: "var(--text-secondary)" }}>
                    <h3 style={{ margin: 0, fontSize: '14px', fontWeight: 500, color: "var(--text-primary)" }}>{opt.title}</h3>
                    <span>•</span>
                    <span style={{ display: "flex", alignItems: "center", gap: "4px" }}><Star size={14} color="var(--warning)" /> {opt.reputation} Reputation</span>
                  </div>
                </div>
              </div>
              <button style={{ background: "none", border: "none", color: "var(--text-secondary)" }}>
                <Bookmark size={20} />
              </button>
            </div>

            <p style={{ color: "var(--text-secondary)", fontSize: "14px", margin: "var(--space-2) 0", display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden" }}>
              {opt.description}
            </p>

            <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginBottom: "var(--space-3)" }}>
              {opt.skills.map(s => (
                <span key={s} style={{ padding: "4px 10px", backgroundColor: "rgba(13, 76, 122, 0.05)", color: "var(--primary)", borderRadius: "4px", fontSize: "12px", fontWeight: 500 }}>
                  {s}
                </span>
              ))}
            </div>

            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingTop: "var(--space-2)", borderTop: "1px solid var(--border)" }}>
              <div style={{ display: "flex", gap: "var(--space-3)", fontSize: "13px", color: "var(--text-secondary)" }}>
                <span style={{ display: "flex", alignItems: "center", gap: "4px", color: "var(--text-primary)", fontWeight: 600 }}><DollarSign size={14} /> {opt.salary}</span>
                <span style={{ display: "flex", alignItems: "center", gap: "4px" }}><Briefcase size={14} /> {opt.type}</span>
                <span style={{ display: "flex", alignItems: "center", gap: "4px", color: "var(--primary)" }}><Users size={14} /> Total Bids: {opt.bids_count}</span>
              </div>
              <div style={{ display: "flex", gap: "var(--space-2)", alignItems: "center" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "8px", backgroundColor: "var(--background)", padding: "4px 8px", borderRadius: "8px", border: "1px solid var(--border)" }}>
                  <span style={{ fontSize: "12px", color: "var(--text-secondary)", fontWeight: 600 }}>Stake:</span>
                  <input 
                    type="number" 
                    min="5" 
                    defaultValue="5"
                    id={`bid-input-${opt.id}`}
                    style={{ width: "50px", border: "none", background: "none", fontSize: "14px", fontWeight: 700, outline: "none" }}
                  />
                </div>
                <Link href={`/profile/${opt.company.toLowerCase().replace(/\s+/g, '-')}`} className="btn btn-secondary" style={{ height: '36px', fontSize: '13px', display: 'flex', alignItems: 'center', gap: '4px', textDecoration: 'none' }}>
                  View Profile Details <ChevronRight size={14} />
                </Link>
                <button 
                  className="btn btn-primary" 
                  style={{ height: "36px", fontSize: "14px", backgroundColor: "#10b981", borderColor: "#10b981" }}
                  onClick={(e) => {
                    const input = document.getElementById(`bid-input-${opt.id}`) as HTMLInputElement;
                    const amount = parseInt(input.value);
                    
                    if (amount < 5) {
                      alert("Minimum allocation of 5 BPs required to place a bid.");
                      return;
                    }

                    if (deductBps(amount)) {
                      addProposal({
                        id: Math.random().toString(36).substr(2, 9),
                        projectId: opt.id,
                        professionalName: "Current User",
                        profileReputation: 9.2,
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
    </div>
  );
}
