import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Briefcase, Users, ShieldCheck, CreditCard, Star, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function Home() {
  return (
    <main>
      <Navbar />
      
      {/* Hero Section */}
      <section style={{ 
        padding: "var(--space-8) 0", 
        backgroundColor: "var(--surface)",
        borderBottom: "1px solid var(--border)"
      }}>
        <div className="container" style={{ textAlign: "center", maxWidth: "900px" }}>
          <span style={{ 
            color: "var(--accent)", 
            fontWeight: 700, 
            letterSpacing: "1px", 
            textTransform: "uppercase",
            fontSize: "14px",
            display: "block",
            marginBottom: "var(--space-2)"
          }}>
            Global Professional Ecosystem
          </span>
          <h1 style={{ fontSize: "48px", color: "var(--navy)", marginBottom: "var(--space-3)" }}>
            The Only Professional Identity You’ll Ever Need
          </h1>
          <p style={{ 
            fontSize: "20px", 
            color: "var(--text-secondary)", 
            marginBottom: "var(--space-4)",
            lineHeight: "1.6"
          }}>
            WorkSphere consolidates freelancing, job hunting, and recruitment into a single trusted ecosystem. 
            Build your reputation, find opportunities, and collaborate globally.
          </p>
          <div style={{ display: "flex", justifyContent: "center", gap: "var(--space-3)" }}>
            <Link href="/register" className="btn btn-primary" style={{ padding: "0 var(--space-4)", fontSize: "18px", height: "52px" }}>
              Get Started for Free <ArrowRight size={20} />
            </Link>
            <Link href="/jobs" className="btn btn-secondary" style={{ padding: "0 var(--space-4)", fontSize: "18px", height: "52px" }}>
              Browse Opportunities
            </Link>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section style={{ padding: "var(--space-8) 0" }}>
        <div className="container">
          <h2 style={{ textAlign: "center", marginBottom: "var(--space-6)" }}>One Platform. Infinite Possibilities.</h2>
          
          <div style={{ 
            display: "grid", 
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", 
            gap: "var(--space-4)" 
          }}>
            <div className="card">
              <div style={{ backgroundColor: "rgba(13, 76, 122, 0.1)", width: "48px", height: "48px", borderRadius: "8px", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "var(--space-3)" }}>
                <Briefcase color="var(--primary)" size={24} />
              </div>
              <h3>Opportunity Marketplace</h3>
              <p style={{ color: "var(--text-secondary)" }}>
                From freelance gigs to full-time remote roles. Filter by pay, location, and skills to find your perfect match.
              </p>
            </div>

            <div className="card">
              <div style={{ backgroundColor: "rgba(0, 168, 120, 0.1)", width: "48px", height: "48px", borderRadius: "8px", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "var(--space-3)" }}>
                <ShieldCheck color="var(--accent)" size={24} />
              </div>
              <h3>Trust & Verification</h3>
              <p style={{ color: "var(--text-secondary)" }}>
                Verified identities and skills. Our multi-dimensional reputation system ensures you work with the best.
              </p>
            </div>

            <div className="card">
              <div style={{ backgroundColor: "rgba(245, 158, 11, 0.1)", width: "48px", height: "48px", borderRadius: "8px", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "var(--space-3)" }}>
                <CreditCard color="var(--warning)" size={24} />
              </div>
              <h3>Secure Payments</h3>
              <p style={{ color: "var(--text-secondary)" }}>
                Our integrated escrow system protects both parties. Get paid on time, every time, anywhere in the world.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Social Proof / Metrics */}
      <section style={{ backgroundColor: "var(--navy)", padding: "var(--space-6) 0", color: "white" }}>
        <div className="container" style={{ display: "flex", justifyContent: "space-around", flexWrap: "wrap", gap: "var(--space-4)" }}>
          <div style={{ textAlign: "center" }}>
            <div style={{ fontSize: "32px", fontWeight: 700, color: "var(--accent)" }}>100K+</div>
            <div style={{ color: "rgba(255,255,255,0.7)" }}>Verified Professionals</div>
          </div>
          <div style={{ textAlign: "center" }}>
            <div style={{ fontSize: "32px", fontWeight: 700, color: "var(--accent)" }}>$50M+</div>
            <div style={{ color: "rgba(255,255,255,0.7)" }}>Payments Processed</div>
          </div>
          <div style={{ textAlign: "center" }}>
            <div style={{ fontSize: "32px", fontWeight: 700, color: "var(--accent)" }}>150+</div>
            <div style={{ color: "rgba(255,255,255,0.7)" }}>Countries Supported</div>
          </div>
          <div style={{ textAlign: "center" }}>
            <div style={{ fontSize: "32px", fontWeight: 700, color: "var(--accent)" }}>4.9/5</div>
            <div style={{ color: "rgba(255,255,255,0.7)" }}>Platform Rating</div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
