import Link from "next/link";

export default function Footer() {
  return (
    <footer style={{ 
      borderTop: "1px solid var(--border)", 
      padding: "var(--space-6) 0", 
      backgroundColor: "var(--surface)" 
    }}>
      <div className="container" style={{ 
        display: "grid", 
        gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", 
        gap: "var(--space-4)" 
      }}>
        <div>
          <h4 style={{ color: "var(--primary)" }}>WorkSphere</h4>
          <p style={{ color: "var(--text-secondary)", fontSize: "14px" }}>
            The global ecosystem for the modern workforce.
          </p>
        </div>
        <div>
          <h4>Platform</h4>
          <ul style={{ 
            fontSize: "14px", 
            color: "var(--text-secondary)", 
            display: "flex", 
            flexDirection: "column", 
            gap: "8px" 
          }}>
            <li><Link href="/jobs">Find Work</Link></li>
            <li><Link href="/talent">Hire Talent</Link></li>
            <li><Link href="/verification">Verification</Link></li>
          </ul>
        </div>
        <div>
          <h4>Resources</h4>
          <ul style={{ 
            fontSize: "14px", 
            color: "var(--text-secondary)", 
            display: "flex", 
            flexDirection: "column", 
            gap: "8px" 
          }}>
            <li><Link href="/about">About Us</Link></li>
            <li><Link href="/blog">Success Stories</Link></li>
            <li><Link href="/support">Help Center</Link></li>
            <li><Link href="/terms">Terms of Service</Link></li>
          </ul>
        </div>
      </div>
      <div className="container" style={{ 
        marginTop: "var(--space-4)", 
        paddingTop: "var(--space-3)", 
        borderTop: "1px solid var(--border)", 
        textAlign: "center", 
        fontSize: "12px", 
        color: "var(--text-secondary)" 
      }}>
        © 2026 WorkSphere Global. All rights reserved.
      </div>
    </footer>
  );
}
