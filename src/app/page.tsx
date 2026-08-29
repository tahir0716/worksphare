import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Briefcase, Users, ShieldCheck, CreditCard, Star, ArrowRight } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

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
          <Badge variant="secondary" className="mb-4 bg-accent text-[var(--brand-accent)] uppercase tracking-wide">
            Global Professional Ecosystem
          </Badge>
          <h1 className="hero-title" style={{ color: "var(--navy)", marginBottom: "var(--space-3)" }}>
            The Only Professional Identity You’ll Ever Need
          </h1>
          <p className="hero-subtitle" style={{ 
            color: "var(--text-secondary)", 
            marginBottom: "var(--space-4)",
            lineHeight: "1.6"
          }}>
            WorkSphere consolidates freelancing, job hunting, and recruitment into a single trusted ecosystem. 
            Build your reputation, find opportunities, and collaborate globally.
          </p>
          <div className="flex-center-wrap">
            <Link href="/register">
              <Button size="lg" className="h-12 gap-2 px-6 text-base bg-[var(--brand-accent)] text-white hover:bg-[var(--brand-accent)]/90">
                Get Started for Free <ArrowRight className="size-5" />
              </Button>
            </Link>
            <Link href="/jobs">
              <Button variant="outline" size="lg" className="h-12 px-6 text-base">
                Browse Opportunities
              </Button>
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
            <Card className="h-full shadow-sm">
              <CardHeader>
                <div style={{ backgroundColor: "rgba(13, 76, 122, 0.1)", width: "48px", height: "48px", borderRadius: "8px", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "var(--space-2)" }}>
                  <Briefcase color="var(--primary)" size={24} />
                </div>
                <CardTitle>Opportunity Marketplace</CardTitle>
              </CardHeader>
              <CardContent className="pt-0">
                <p style={{ color: "var(--text-secondary)" }}>
                  From freelance gigs to full-time remote roles. Filter by pay, location, and skills to find your perfect match.
                </p>
              </CardContent>
            </Card>

            <Card className="h-full shadow-sm">
              <CardHeader>
                <div style={{ backgroundColor: "rgba(0, 168, 120, 0.1)", width: "48px", height: "48px", borderRadius: "8px", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "var(--space-2)" }}>
                  <ShieldCheck color="var(--brand-accent)" size={24} />
                </div>
                <CardTitle>Trust & Verification</CardTitle>
              </CardHeader>
              <CardContent className="pt-0">
                <p style={{ color: "var(--text-secondary)" }}>
                  Verified identities and skills. Our multi-dimensional reputation system ensures you work with the best.
                </p>
              </CardContent>
            </Card>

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
