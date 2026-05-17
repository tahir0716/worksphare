import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Globe, Users, ShieldCheck, Target, Heart, Award, ArrowRight } from "lucide-react";
import Link from "next/link";

export const metadata = {
  title: "About Us | WorkSphere",
  description: "Learn about WorkSphere's mission to revolutionize the global professional ecosystem.",
};

export default function AboutPage() {
  return (
    <main>
      <Navbar />

      {/* Hero Section */}
      <section style={{
        padding: "var(--space-8) 0",
        backgroundColor: "var(--primary)",
        color: "white",
        textAlign: "center"
      }}>
        <div className="container" style={{ maxWidth: "800px" }}>
          <h1 style={{ color: "white", fontSize: "48px", marginBottom: "var(--space-3)" }}>
            Our Mission: Empowering the Global Workforce
          </h1>
          <p style={{
            fontSize: "20px",
            opacity: 0.9,
            marginBottom: "var(--space-4)",
            lineHeight: "1.6"
          }}>
            WorkSphere is dedicated to creating a unified, transparent, and efficient professional ecosystem where talent meets opportunity without borders.
          </p>
        </div>
      </section>

      {/* Our Story */}
      <section style={{ padding: "var(--space-8) 0", backgroundColor: "var(--surface)" }}>
        <div className="container">
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "var(--space-6)", alignItems: "center" }}>
            <div>
              <h2 style={{ fontSize: "32px", color: "var(--primary)" }}>The WorkSphere Story</h2>
              <p style={{ color: "var(--text-secondary)", marginBottom: "var(--space-3)", fontSize: "18px" }}>
                Founded in 2024, WorkSphere was born out of a simple observation: the professional world is fragmented. Professionals juggle multiple platforms for freelancing, job hunting, and networking, while employers struggle with unverified credentials and complex international payments.
              </p>
              <p style={{ color: "var(--text-secondary)", fontSize: "18px" }}>
                We built WorkSphere to be the "Only Professional Identity You'll Ever Need." A single place where your reputation follows you, your skills are verified, and your global collaborations are protected by secure infrastructure.
              </p>
            </div>
            <div style={{
              backgroundColor: "rgba(13, 76, 122, 0.05)",
              borderRadius: "16px",
              padding: "var(--space-6)",
              border: "1px solid var(--border)",
              display: "flex",
              flexDirection: "column",
              gap: "var(--space-4)"
            }}>
              <div style={{ display: "flex", gap: "var(--space-2)" }}>
                <div style={{ color: "var(--accent)" }}><Target size={24} /></div>
                <div>
                  <h4 style={{ margin: 0 }}>Vision</h4>
                  <p style={{ fontSize: "14px", color: "var(--text-secondary)" }}>To become the world's most trusted professional layer.</p>
                </div>
              </div>
              <div style={{ display: "flex", gap: "var(--space-2)" }}>
                <div style={{ color: "var(--accent)" }}><Heart size={24} /></div>
                <div>
                  <h4 style={{ margin: 0 }}>Values</h4>
                  <p style={{ fontSize: "14px", color: "var(--text-secondary)" }}>Transparency, Security, and Global Inclusivity.</p>
                </div>
              </div>
              <div style={{ display: "flex", gap: "var(--space-2)" }}>
                <div style={{ color: "var(--accent)" }}><Award size={24} /></div>
                <div>
                  <h4 style={{ margin: 0 }}>Excellence</h4>
                  <p style={{ fontSize: "14px", color: "var(--text-secondary)" }}>Setting the standard for professional verification.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Pillars */}
      <section style={{ padding: "var(--space-8) 0" }}>
        <div className="container">
          <h2 style={{ textAlign: "center", marginBottom: "var(--space-6)" }}>Built on Three Core Pillars</h2>
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: "var(--space-4)"
          }}>
            <div className="card" style={{ textAlign: "center", padding: "var(--space-6)" }}>
              <div style={{
                margin: "0 auto var(--space-3)",
                backgroundColor: "rgba(13, 76, 122, 0.1)",
                width: "64px",
                height: "64px",
                borderRadius: "50%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center"
              }}>
                <Globe size={32} color="var(--primary)" />
              </div>
              <h3>Global Mobility</h3>
              <p style={{ color: "var(--text-secondary)" }}>
                Work with anyone, anywhere. Our platform handles the complexity of cross-border collaboration so you don't have to.
              </p>
            </div>

            <div className="card" style={{ textAlign: "center", padding: "var(--space-6)" }}>
              <div style={{
                margin: "0 auto var(--space-3)",
                backgroundColor: "rgba(0, 168, 120, 0.1)",
                width: "64px",
                height: "64px",
                borderRadius: "50%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center"
              }}>
                <ShieldCheck size={32} color="var(--accent)" />
              </div>
              <h3>Unrivaled Trust</h3>
              <p style={{ color: "var(--text-secondary)" }}>
                Every profile is verified. Every skill is validated. Our reputation system ensures you're always working with quality.
              </p>
            </div>

            <div className="card" style={{ textAlign: "center", padding: "var(--space-6)" }}>
              <div style={{
                margin: "0 auto var(--space-3)",
                backgroundColor: "rgba(15, 23, 42, 0.1)",
                width: "64px",
                height: "64px",
                borderRadius: "50%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center"
              }}>
                <Users size={32} color="var(--navy)" />
              </div>
              <h3>Unified Experience</h3>
              <p style={{ color: "var(--text-secondary)" }}>
                Stop jumping between tools. One dashboard for your professional life, from first contact to final payment.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section style={{
        padding: "var(--space-8) 0",
        backgroundColor: "var(--background)",
        borderTop: "1px solid var(--border)",
        textAlign: "center"
      }}>
        <div className="container">
          <h2 style={{ marginBottom: "var(--space-3)" }}>Ready to Join the Future of Work?</h2>
          <p style={{ color: "var(--text-secondary)", marginBottom: "var(--space-4)", maxWidth: "600px", margin: "0 auto var(--space-4)" }}>
            Join over 100,000 professionals and companies building the global economy on WorkSphere.
          </p>
          <div style={{ display: "flex", justifyContent: "center", gap: "var(--space-3)" }}>
            <Link href="/register" className="btn btn-primary" style={{ height: "52px", padding: "0 var(--space-4)" }}>
              Create Your Account <ArrowRight size={20} />
            </Link>
            <Link href="/jobs" className="btn btn-secondary" style={{ height: "52px", padding: "0 var(--space-4)" }}>
              Explore Opportunities
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
