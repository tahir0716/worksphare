"use client";
import { useState } from "react";

import { 
  CreditCard, 
  Wallet, 
  ArrowUpRight, 
  ArrowDownLeft, 
  Clock, 
  CheckCircle2, 
  Search,
  Download,
  Info
} from "lucide-react";

type Transaction = {
  id: string;
  description: string;
  amount: string;
  commission: string;
  date: string;
  status: "completed" | "pending" | "escrow";
  type: "earning" | "payout";
};

export default function PaymentsPage() {
  const transactions: Transaction[] = [
    { id: "TX-90821", description: "UI Kit Design - Milestone 2", amount: "$1,200.00", commission: "$60.00", date: "May 12, 2026", status: "completed", type: "earning" },
    { id: "TX-90745", description: "CloudScale AI Project", amount: "$3,500.00", commission: "$175.00", date: "May 10, 2026", status: "escrow", type: "earning" },
    { id: "TX-90612", description: "Bank Transfer Payout", amount: "$4,800.00", commission: "$0.00", date: "May 05, 2026", status: "completed", type: "payout" },
    { id: "TX-90588", description: "Portfolio Consultation", amount: "$150.00", commission: "$7.50", date: "May 01, 2026", status: "completed", type: "earning" },
  ];

  const [searchQuery, setSearchQuery] = useState("");


  return (
    <div className="page-shell">
      <div className="flex-page-header">
        <div>
          <h1>Payments & Earnings</h1>
          <p style={{ color: "var(--text-secondary)" }}>Manage your earnings, payouts, and escrow history.</p>
        </div>
        <button className="btn btn-primary" style={{ backgroundColor: "var(--accent)" }}>
          Request Payout
        </button>
      </div>

      {/* Stats Grid */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "var(--space-4)", marginBottom: "var(--space-6)" }}>
        <div className="card" style={{ backgroundColor: "var(--primary)", color: "white" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <Wallet size={24} color="rgba(255,255,255,0.6)" />
            <span style={{ fontSize: "12px", backgroundColor: "rgba(255,255,255,0.1)", padding: "2px 8px", borderRadius: "10px" }}>Available</span>
          </div>
          <div style={{ fontSize: "32px", fontWeight: 700, margin: "var(--space-2) 0" }}>$8,420.50</div>
          <p style={{ fontSize: "12px", color: "rgba(255,255,255,0.7)" }}>Ready for international payout</p>
        </div>

        <div className="card">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <Clock size={24} color="var(--warning)" />
            <span style={{ fontSize: "12px", backgroundColor: "rgba(245, 158, 11, 0.1)", color: "var(--warning)", padding: "2px 8px", borderRadius: "10px" }}>Escrow</span>
          </div>
          <div style={{ fontSize: "32px", fontWeight: 700, margin: "var(--space-2) 0", color: "var(--text-primary)" }}>$3,500.00</div>
          <p style={{ fontSize: "12px", color: "var(--text-secondary)" }}>Held securely until milestones are approved</p>
        </div>

        <div className="card">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <ArrowUpRight size={24} color="var(--accent)" />
            <span style={{ fontSize: "12px", backgroundColor: "rgba(0, 168, 120, 0.1)", color: "var(--accent)", padding: "2px 8px", borderRadius: "10px" }}>Total Earnings</span>
          </div>
          <div style={{ fontSize: "32px", fontWeight: 700, margin: "var(--space-2) 0", color: "var(--text-primary)" }}>$24,150.00</div>
          <p style={{ fontSize: "12px", color: "var(--text-secondary)" }}>Last 12 months on WorkSphere</p>
        </div>
      </div>

      {/* Transaction History */}
      <div className="card">
        <div className="flex-toolbar" style={{ justifyContent: "space-between", marginBottom: "var(--space-4)" }}>
          <h3 style={{ width: "100%" }}>Transaction History</h3>
          <div className="flex-toolbar" style={{ flex: 1, justifyContent: "flex-end" }}>
            <div style={{ position: "relative", flex: "1 1 180px", maxWidth: "280px", minWidth: "140px" }}>
              <Search size={16} style={{ position: "absolute", left: "10px", top: "50%", transform: "translateY(-50%)", color: "var(--text-secondary)", cursor: "pointer", zIndex: 2 }} onClick={() => searchQuery.trim() && alert("Searching payments for: " + searchQuery)} />
              <input 
                type="text" 
                placeholder="Search TX ID..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && searchQuery.trim() && alert("Searching payments for: " + searchQuery)}
                style={{ paddingLeft: "34px", height: "36px", fontSize: "14px", width: "100%" }}
              />
            </div>
            <button className="btn btn-secondary" style={{ height: "36px", padding: "0 var(--space-2)" }}>
              <Download size={16} /> Export
            </button>
          </div>
        </div>

        <div className="table-scroll-wrap">
        <table style={{ width: "100%", borderCollapse: "collapse", minWidth: "640px" }}>
          <thead>
            <tr style={{ borderBottom: "1px solid var(--border)", textAlign: "left" }}>
              <th style={{ padding: "var(--space-2) 0", fontSize: "14px", color: "var(--text-secondary)" }}>Description / ID</th>
              <th style={{ padding: "var(--space-2) 0", fontSize: "14px", color: "var(--text-secondary)" }}>Status</th>
              <th style={{ padding: "var(--space-2) 0", fontSize: "14px", color: "var(--text-secondary)" }}>Amount</th>
              <th style={{ padding: "var(--space-2) 0", fontSize: "14px", color: "var(--text-secondary)" }}>Commission (5%)</th>
              <th style={{ padding: "var(--space-2) 0", fontSize: "14px", color: "var(--text-secondary)" }}>Date</th>
            </tr>
          </thead>
          <tbody>
            {transactions.map((t) => (
              <tr key={t.id} style={{ borderBottom: "1px solid rgba(0,0,0,0.03)" }}>
                <td style={{ padding: "var(--space-3) 0" }}>
                  <div style={{ fontWeight: 600, fontSize: "14px" }}>{t.description}</div>
                  <div style={{ fontSize: "12px", color: "var(--text-secondary)" }}>{t.id}</div>
                </td>
                <td style={{ padding: "var(--space-3) 0" }}>
                  <span style={{ 
                    fontSize: "12px", 
                    fontWeight: 600,
                    color: t.status === "completed" ? "var(--accent)" : t.status === "escrow" ? "var(--warning)" : "var(--text-secondary)",
                    display: "flex",
                    alignItems: "center",
                    gap: "4px"
                  }}>
                    {t.status === "completed" ? <CheckCircle2 size={14} /> : <Clock size={14} />}
                    {t.status.charAt(0).toUpperCase() + t.status.slice(1)}
                  </span>
                </td>
                <td style={{ padding: "var(--space-3) 0" }}>
                  <div style={{ 
                    fontSize: "14px", 
                    fontWeight: 700,
                    color: t.type === "payout" ? "var(--text-primary)" : "var(--accent)"
                  }}>
                    {t.type === "payout" ? `-${t.amount}` : `+${t.amount}`}
                  </div>
                </td>
                <td style={{ padding: "var(--space-3) 0", fontSize: "14px", color: "var(--text-secondary)" }}>
                  {t.commission}
                </td>
                <td style={{ padding: "var(--space-3) 0", fontSize: "14px", color: "var(--text-secondary)" }}>
                  {t.date}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        </div>

        <div style={{ marginTop: "var(--space-4)", display: "flex", alignItems: "center", gap: "8px", padding: "var(--space-2)", backgroundColor: "rgba(13, 76, 122, 0.05)", borderRadius: "var(--radius)", fontSize: "13px" }}>
          <Info size={16} color="var(--primary)" />
          <p style={{ color: "var(--primary)" }}>
            Platform commission is automatically deducted from every transaction. Your payouts are processed within 3-5 business days.
          </p>
        </div>
      </div>
    </div>
  );
}
