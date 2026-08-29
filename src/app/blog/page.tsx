import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { BookOpen, ArrowRight, Calendar, User } from "lucide-react";
import Link from "next/link";

export const metadata = {
  title: "Blog & Success Stories | WorkSphere",
  description: "Read the latest news, professional tips, and success stories from the WorkSphere community.",
};

export default function BlogPage() {
  const posts = [
    {
      title: "How to Build a Global Career in 2026",
      excerpt: "The landscape of remote work is changing. Here's how to stay ahead of the curve.",
      date: "May 12, 2026",
      author: "Sarah Chen",
      category: "Career Advice"
    },
    {
      title: "Verification: Why It Matters for Your Reputation",
      excerpt: "Learn how verified skills can increase your earning potential by up to 40%.",
      date: "May 08, 2026",
      author: "James Wilson",
      category: "Platform"
    },
    {
      title: "Top 10 Emerging Skills in the Global Market",
      excerpt: "Our data reveals what companies are searching for right now.",
      date: "May 02, 2026",
      author: "Elena Rodriguez",
      category: "Market Trends"
    }
  ];

  return (
    <main>
      <Navbar />
      
      <section style={{ padding: "var(--space-8) 0", backgroundColor: "var(--surface)" }}>
        <div className="container">
          <h1 style={{ textAlign: "center", marginBottom: "var(--space-6)" }}>WorkSphere Blog</h1>
          
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 280px), 1fr))", gap: "var(--space-4)" }}>
            {posts.map((post, i) => (
              <div key={i} className="card" style={{ display: "flex", flexDirection: "column", gap: "var(--space-2)" }}>
                <div style={{ fontSize: "12px", color: "var(--accent)", fontWeight: 600, textTransform: "uppercase" }}>{post.category}</div>
                <h3>{post.title}</h3>
                <p style={{ color: "var(--text-secondary)", fontSize: "14px" }}>{post.excerpt}</p>
                <div style={{ marginTop: "auto", display: "flex", alignItems: "center", justifyContent: "space-between", fontSize: "12px", color: "var(--text-secondary)", paddingTop: "var(--space-2)", borderTop: "1px solid var(--border)" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "4px" }}><Calendar size={14} /> {post.date}</div>
                  <div style={{ display: "flex", alignItems: "center", gap: "4px" }}><User size={14} /> {post.author}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
