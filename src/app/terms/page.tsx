import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Terms of Service | WorkSphere",
  description: "Read the terms and conditions for using the WorkSphere platform.",
};

export default function TermsPage() {
  return (
    <main>
      <Navbar />
      
      <article className="container" style={{ padding: "var(--space-8) 0", maxWidth: "800px" }}>
        <h1 style={{ marginBottom: "var(--space-4)" }}>Terms of Service</h1>
        <p style={{ color: "var(--text-secondary)", marginBottom: "var(--space-4)" }}>Last updated: May 16, 2026</p>
        
        <section style={{ marginBottom: "var(--space-4)" }}>
          <h2>1. Acceptance of Terms</h2>
          <p style={{ color: "var(--text-secondary)" }}>
            By accessing or using the WorkSphere platform, you agree to be bound by these Terms of Service and all applicable laws and regulations.
          </p>
        </section>

        <section style={{ marginBottom: "var(--space-4)" }}>
          <h2>2. User Accounts</h2>
          <p style={{ color: "var(--text-secondary)" }}>
            You are responsible for maintaining the confidentiality of your account and password. You agree to provide accurate and complete information during registration.
          </p>
        </section>

        <section style={{ marginBottom: "var(--space-4)" }}>
          <h2>3. Professional Conduct</h2>
          <p style={{ color: "var(--text-secondary)" }}>
            Users must act professionally and honestly. Misrepresentation of skills or identity is strictly prohibited and will result in account termination.
          </p>
        </section>

        <section style={{ marginBottom: "var(--space-4)" }}>
          <h2>4. Payments and Escrow</h2>
          <p style={{ color: "var(--text-secondary)" }}>
            WorkSphere provides a secure escrow system for payments. Users agree to use this system for all transactions initiated on the platform to ensure protection for both parties.
          </p>
        </section>
      </article>

      <Footer />
    </main>
  );
}
