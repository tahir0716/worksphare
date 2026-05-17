import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Search, MessageCircle, HelpCircle, Mail, Phone } from "lucide-react";

export const metadata = {
  title: "Help Center & Support | WorkSphere",
  description: "Get help with your WorkSphere account, payments, and professional profile.",
};

export default function SupportPage() {
  return (
    <main>
      <Navbar />
      
      <section style={{ padding: "var(--space-8) 0", backgroundColor: "var(--primary)", color: "white", textAlign: "center" }}>
        <div className="container" style={{ maxWidth: "700px" }}>
          <h1 style={{ color: "white" }}>How can we help you?</h1>
          <div style={{ 
            backgroundColor: "white", 
            borderRadius: "var(--radius)", 
            padding: "var(--space-2)", 
            display: "flex", 
            alignItems: "center", 
            gap: "var(--space-2)",
            marginTop: "var(--space-4)"
          }}>
            <Search color="var(--text-secondary)" />
            <input 
              type="text" 
              placeholder="Search help articles..." 
              style={{ border: "none", padding: "10px", fontSize: "18px" }} 
            />
          </div>
        </div>
      </section>

      <section style={{ padding: "var(--space-8) 0" }}>
        <div className="container">
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: "var(--space-4)" }}>
            <div className="card" style={{ textAlign: "center" }}>
              <HelpCircle size={40} color="var(--primary)" style={{ margin: "0 auto var(--space-2)" }} />
              <h3>FAQs</h3>
              <p style={{ color: "var(--text-secondary)", fontSize: "14px" }}>Quick answers to common questions about payments and profiles.</p>
            </div>
            <div className="card" style={{ textAlign: "center" }}>
              <MessageCircle size={40} color="var(--accent)" style={{ margin: "0 auto var(--space-2)" }} />
              <h3>Live Chat</h3>
              <p style={{ color: "var(--text-secondary)", fontSize: "14px" }}>Talk to our support team in real-time for urgent issues.</p>
            </div>
            <div className="card" style={{ textAlign: "center" }}>
              <Mail size={40} color="var(--navy)" style={{ margin: "0 auto var(--space-2)" }} />
              <h3>Email Support</h3>
              <p style={{ color: "var(--text-secondary)", fontSize: "14px" }}>Send us a detailed message and we'll get back to you within 24 hours.</p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
