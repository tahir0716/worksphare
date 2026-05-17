import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ShieldCheck, UserCheck, FileText, Award } from "lucide-react";

export const metadata = {
  title: "Trust & Verification | WorkSphere",
  description: "Learn how WorkSphere ensures trust and safety through our multi-dimensional verification system.",
};

export default function VerificationPage() {
  return (
    <main>
      <Navbar />
      
      <section style={{ 
        padding: "var(--space-8) 0", 
        backgroundColor: "var(--surface)",
        borderBottom: "1px solid var(--border)"
      }}>
        <div className="container" style={{ textAlign: "center", maxWidth: "800px" }}>
          <div style={{ 
            display: "inline-flex", 
            alignItems: "center", 
            gap: "var(--space-1)", 
            color: "var(--accent)", 
            fontWeight: 600,
            marginBottom: "var(--space-2)"
          }}>
            <ShieldCheck size={20} /> Trust & Safety
          </div>
          <h1 style={{ fontSize: "48px", color: "var(--navy)" }}>Multi-Dimensional Verification</h1>
          <p style={{ fontSize: "20px", color: "var(--text-secondary)", lineHeight: "1.6" }}>
            WorkSphere is built on trust. Our verification system ensures that every professional and employer on the platform is who they say they are.
          </p>
        </div>
      </section>

      <section style={{ padding: "var(--space-8) 0" }}>
        <div className="container">
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "var(--space-4)" }}>
            <div className="card">
              <div style={{ color: "var(--primary)", marginBottom: "var(--space-2)" }}><UserCheck size={32} /></div>
              <h3>Identity Verification</h3>
              <p style={{ color: "var(--text-secondary)" }}>
                We use state-of-the-art biometrics and government ID checks to verify the identity of every user.
              </p>
            </div>
            <div className="card">
              <div style={{ color: "var(--primary)", marginBottom: "var(--space-2)" }}><Award size={32} /></div>
              <h3>Skill Validation</h3>
              <p style={{ color: "var(--text-secondary)" }}>
                Verified skills through standardized testing and peer reviews. Your reputation is earned and protected.
              </p>
            </div>
            <div className="card">
              <div style={{ color: "var(--primary)", marginBottom: "var(--space-2)" }}><FileText size={32} /></div>
              <h3>Work History</h3>
              <p style={{ color: "var(--text-secondary)" }}>
                Immutable records of past projects and collaborations, ensuring transparency in every professional journey.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
