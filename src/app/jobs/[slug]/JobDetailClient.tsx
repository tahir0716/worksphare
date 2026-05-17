"use client";
import { useState } from "react";
import { MapPin, Clock, Building2, ShieldCheck, Share2, Bookmark, ChevronLeft } from "lucide-react";
import Link from "next/link";

export default function JobDetailClient({ slug }: { slug: string }) {
  const [saved, setSaved] = useState(false);

  const title = slug ? slug.split("-").map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(" ") : "Job Details";

  const job = {
    title,
    company: "CloudScale AI",
    location: "Karachi, Pakistan / Remote",
    type: "Full-time",
    salary: "$120,000 - $150,000",
    description: "We are seeking a highly skilled professional to join our growing team.",
    responsibilities: [
      "Lead technical architecture for core platform components",
      "Collaborate with product managers to define roadmaps",
      "Mentor junior engineers and conduct code reviews",
      "Optimize system performance and scalability"
    ],
    requirements: [
      "8+ years of experience in software engineering",
      "Expertise in React, Node.js, and cloud infrastructure",
      "Strong communication and leadership skills",
      "Proven track record of delivering complex projects"
    ]
  };

  return (
    <main style={{ backgroundColor: "#F8F6F2", minHeight: "100vh", padding: "40px 20px" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        <Link href="/jobs" style={{ display: "flex", alignItems: "center", gap: "4px", fontSize: "14px", color: "#6B7280", marginBottom: "24px", textDecoration: "none" }}>
          <ChevronLeft size={16} /> Back to Opportunities
        </Link>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 350px", gap: "24px" }}>
          <div>
            <div style={{ background: "white", borderRadius: "12px", padding: "32px", border: "1px solid #E5E7EB", marginBottom: "24px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "24px" }}>
                <div style={{ display: "flex", gap: "16px" }}>
                  <div style={{ width: "64px", height: "64px", borderRadius: "12px", backgroundColor: "#0D4C7A", color: "white", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "24px", fontWeight: 700 }}>
                    C
                  </div>
                  <div>
                    <h1 style={{ fontSize: "28px", fontWeight: "bold", color: "#1A1A2E", marginBottom: "4px" }}>{job.title}</h1>
                    <div style={{ display: "flex", alignItems: "center", gap: "16px", color: "#6B7280", fontSize: "14px" }}>
                      <span style={{ fontWeight: 600, color: "#0D4C7A" }}>{job.company}</span>
                      <span style={{ display: "flex", alignItems: "center", gap: "4px" }}><MapPin size={14} /> {job.location}</span>
                      <span style={{ display: "flex", alignItems: "center", gap: "4px" }}><Clock size={14} /> Posted 2 days ago</span>
                    </div>
                  </div>
                </div>
                <div style={{ display: "flex", gap: "8px" }}>
                  <button onClick={() => setSaved(!saved)} style={{ width: "44px", height: "44px", border: "1px solid #E5E7EB", borderRadius: "8px", background: saved ? "#F0F9FF" : "white", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <Bookmark size={20} color={saved ? "#0D4C7A" : "#6B7280"} />
                  </button>
                  <button style={{ width: "44px", height: "44px", border: "1px solid #E5E7EB", borderRadius: "8px", background: "white", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <Share2 size={20} color="#6B7280" />
                  </button>
                </div>
              </div>

              <div style={{ display: "flex", gap: "24px", borderTop: "1px solid #E5E7EB", borderBottom: "1px solid #E5E7EB", padding: "16px 0", margin: "16px 0" }}>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: "12px", color: "#6B7280", marginBottom: "4px" }}>Salary Range</div>
                  <div style={{ fontWeight: 700, color: "#00A878" }}>{job.salary}</div>
                </div>
                <div style={{ flex: 1, borderLeft: "1px solid #E5E7EB", paddingLeft: "24px" }}>
                  <div style={{ fontSize: "12px", color: "#6B7280", marginBottom: "4px" }}>Job Type</div>
                  <div style={{ fontWeight: 700 }}>{job.type}</div>
                </div>
                <div style={{ flex: 1, borderLeft: "1px solid #E5E7EB", paddingLeft: "24px" }}>
                  <div style={{ fontSize: "12px", color: "#6B7280", marginBottom: "4px" }}>Experience</div>
                  <div style={{ fontWeight: 700 }}>Senior Level</div>
                </div>
              </div>

              <div style={{ marginBottom: "24px" }}>
                <h3 style={{ fontWeight: "bold", marginBottom: "12px" }}>Job Description</h3>
                <p style={{ color: "#6B7280", lineHeight: "1.7" }}>{job.description}</p>
              </div>

              <div style={{ marginBottom: "24px" }}>
                <h3 style={{ fontWeight: "bold", marginBottom: "12px" }}>Responsibilities</h3>
                <ul style={{ color: "#6B7280", display: "flex", flexDirection: "column", gap: "8px", listStyle: "none", padding: 0 }}>
                  {job.responsibilities.map((r, i) => (
                    <li key={i} style={{ display: "flex", gap: "12px" }}>
                      <span style={{ color: "#00A878", fontWeight: "bold" }}>✓</span> {r}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 style={{ fontWeight: "bold", marginBottom: "12px" }}>Requirements</h3>
                <ul style={{ color: "#6B7280", display: "flex", flexDirection: "column", gap: "8px", listStyle: "none", padding: 0 }}>
                  {job.requirements.map((r, i) => (
                    <li key={i} style={{ display: "flex", gap: "12px" }}>
                      <span style={{ color: "#0D4C7A" }}>•</span> {r}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <aside>
            <div style={{ background: "white", borderRadius: "12px", padding: "24px", border: "1px solid #E5E7EB", position: "sticky", top: "90px" }}>
              <h3 style={{ fontWeight: "bold", marginBottom: "8px" }}>Apply Now</h3>
              <p style={{ fontSize: "14px", color: "#6B7280", marginBottom: "16px" }}>Use your WorkSphere profile to apply instantly.</p>
              <button style={{ width: "100%", height: "48px", background: "#0D4C7A", color: "white", border: "none", borderRadius: "8px", fontWeight: 600, cursor: "pointer", marginBottom: "8px" }}>
                One-Click Apply
              </button>
              <button style={{ width: "100%", height: "48px", background: "white", color: "#0D4C7A", border: "1px solid #0D4C7A", borderRadius: "8px", fontWeight: 600, cursor: "pointer" }}>
                Submit Proposal
              </button>

              <div style={{ marginTop: "24px", paddingTop: "16px", borderTop: "1px solid #E5E7EB" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "12px" }}>
                  <div style={{ width: "40px", height: "40px", borderRadius: "8px", backgroundColor: "#F8F6F2", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <Building2 color="#0D4C7A" size={20} />
                  </div>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: "14px" }}>About the Employer</div>
                    <div style={{ display: "flex", alignItems: "center", gap: "4px", fontSize: "12px", color: "#00A878" }}>
                      <ShieldCheck size={14} /> Verified Organization
                    </div>
                  </div>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: "12px" }}>
                  <span>Hiring Rate</span>
                  <span style={{ fontWeight: 700 }}>85%</span>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}