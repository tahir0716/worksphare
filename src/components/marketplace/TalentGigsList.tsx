"use client";

import { useState } from "react";
import Link from "next/link";
import { 
  Search, 
  Filter, 
  Star,
  Bookmark,
  CheckCircle2,
  ExternalLink,
  Zap,
  Target,
  ChevronRight
} from "lucide-react";

type Gig = {
  id: string;
  title: string;
  author: string;
  authorInitials: string;
  price: number;
  image: string;
  matchScore?: number;
};

type EliteProfile = {
  id: string;
  name: string;
  title: string;
  skills: string[];
  score: number;
  isVerified: boolean;
  matchAccuracy?: number;
};

export default function TalentGigsList() {
  // Simulating premium status for demonstration
  const [isPremium] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const handleSearch = () => {
    if (searchQuery.trim()) alert("Searching profiles for: " + searchQuery);
  };

  const eliteProfiles: EliteProfile[] = [
    { id: "p1", name: "John Doe", title: "Senior Full-Stack Architect", skills: ["Next.js", "TypeScript", "Node.js"], score: 9.9, isVerified: true, matchAccuracy: 98 },
    { id: "p2", name: "Sarah Chen", title: "AI/ML Research Scientist", skills: ["Python", "PyTorch", "NLP"], score: 9.8, isVerified: true, matchAccuracy: 94 },
    { id: "p3", name: "Marcus Aurelius", title: "DevOps Engineer", skills: ["AWS", "Kubernetes", "Docker"], score: 9.5, isVerified: true, matchAccuracy: 91 },
  ];

  const gigs: Gig[] = [
    { id: "g1", title: "I will build custom high-performance Next.js architectures", author: "John Doe", authorInitials: "JD", price: 450, image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=500&auto=format&fit=crop&q=60" },
    { id: "g2", title: "I will design premium SaaS dashboard systems in Figma", author: "Sarah Chen", authorInitials: "SC", price: 300, image: "https://images.unsplash.com/photo-1551288049-bbda48658a7d?w=500&auto=format&fit=crop&q=60" },
    { id: "g3", title: "I will optimize your AWS infrastructure for scale", author: "Marcus Aurelius", authorInitials: "MA", price: 600, image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=500&auto=format&fit=crop&q=60" },
  ];

  return (
    <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
      {/* Search & Intelligence Header */}
      <div style={{ marginBottom: 'var(--space-6)', display: 'flex', gap: 'var(--space-4)', alignItems: 'center' }}>
        <div style={{ position: "relative", flex: 1 }}>
          <Search size={18} style={{ position: "absolute", left: "12px", top: "50%", transform: "translateY(-50%)", color: "var(--text-secondary)", cursor: "pointer", zIndex: 2 }} onClick={handleSearch} />
          <input 
            type="text" 
            placeholder="Search by skills, project domain, or candidate name..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
            style={{ paddingLeft: "40px", height: "48px", borderRadius: '12px', border: '1px solid var(--border)', width: '100%', fontSize: '15px' }}
          />
        </div>
        <button className="btn btn-secondary" style={{ height: '48px', padding: '0 20px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Filter size={18} /> Filters
        </button>
      </div>

      {/* Row 1: High-Ranked Algorithmic Matching Layer (Optimized for Premium) */}
      <section style={{ marginBottom: 'var(--space-8)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-4)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <h2 style={{ fontSize: '18px', fontWeight: 800, margin: 0 }}>Elite Professional Profiles</h2>
            {isPremium && (
              <span style={{ 
                display: 'flex', 
                alignItems: 'center', 
                gap: '4px', 
                fontSize: '11px', 
                fontWeight: 700, 
                backgroundColor: 'rgba(0, 168, 120, 0.1)', 
                color: 'var(--accent)', 
                padding: '2px 8px', 
                borderRadius: '4px' 
              }}>
                <Target size={12} /> 90%+ ACCURACY MATCH ENABLED
              </span>
            )}
          </div>
          <button style={{ background: 'none', border: 'none', color: 'var(--primary)', fontWeight: 600, fontSize: '13px', cursor: 'pointer' }}>View All Profiles</button>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
          {eliteProfiles.map((profile) => (
            <div key={profile.id} className="card" style={{ 
              display: 'flex', 
              justifyContent: 'space-between', 
              alignItems: 'center',
              border: isPremium ? '1px solid rgba(0, 168, 120, 0.2)' : '1px solid var(--border)',
              backgroundColor: isPremium ? 'rgba(255,255,255,1)' : 'white',
              boxShadow: isPremium ? '0 4px 20px rgba(0, 168, 120, 0.05)' : 'none'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                <div style={{ 
                  width: '52px', 
                  height: '52px', 
                  borderRadius: '50%', 
                  backgroundColor: '#02416c', 
                  color: 'white', 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center', 
                  fontSize: '18px', 
                  fontWeight: 700 
                }}>
                  {profile.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <Link href={`/profile/${profile.name.toLowerCase().replace(/\s+/g, '-')}`} style={{ margin: 0, fontSize: '16px', fontWeight: 700, color: '#0f172a', textDecoration: 'none' }}>{profile.name}</Link>
                    {profile.isVerified && <CheckCircle2 size={16} color="var(--accent)" />}
                  </div>
                  <p style={{ fontSize: '13px', color: 'var(--text-secondary)', margin: '2px 0 6px 0' }}>{profile.title}</p>
                  <div style={{ display: 'flex', gap: '6px' }}>
                    {profile.skills.map(s => (
                      <span key={s} style={{ fontSize: '10px', padding: '1px 8px', backgroundColor: 'rgba(13, 76, 122, 0.05)', color: 'var(--primary)', borderRadius: '4px', fontWeight: 600 }}>{s}</span>
                    ))}
                  </div>
                </div>
              </div>
              
              <div style={{ textAlign: 'right', display: 'flex', alignItems: 'center', gap: '24px' }}>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ 
                    backgroundColor: '#f0fdf4', 
                    color: '#16a34a', 
                    fontSize: '11px', 
                    fontWeight: 700, 
                    padding: '4px 10px', 
                    borderRadius: '20px', 
                    border: '1px solid #bbf7d0'
                  }}>
                    Reputation: {profile.score}
                  </div>
                  {isPremium && (
                    <div style={{ fontSize: '10px', color: 'var(--accent)', fontWeight: 700, marginTop: '4px' }}>
                      {profile.matchAccuracy}% System Match
                    </div>
                  )}
                </div>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <button className="btn btn-secondary" style={{ height: '36px', fontSize: '13px', display: 'flex', alignItems: 'center', gap: '4px' }}>
                    View Profile Details <ChevronRight size={14} />
                  </button>
                  {isPremium && (
                    <div style={{ 
                      fontSize: '10px', 
                      color: 'var(--text-secondary)', 
                      fontStyle: 'italic',
                      width: '60px',
                      lineHeight: 1.2
                    }}>
                      No BP Deduction
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Row 2: Fiverr-Style Visual Service Gigs */}
      <section>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-4)' }}>
          <h2 style={{ fontSize: '18px', fontWeight: 800, margin: 0 }}>Trending Service Gigs</h2>
          <button style={{ background: 'none', border: 'none', color: 'var(--primary)', fontWeight: 600, fontSize: '13px', cursor: 'pointer' }}>Browse All Gigs</button>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 280px), 1fr))', gap: 'var(--space-6)' }}>
          {gigs.map((gig) => (
            <div key={gig.id} className="card" style={{ padding: 0, overflow: 'hidden', border: '1px solid var(--border)' }}>
              <div style={{ height: '160px', overflow: 'hidden', position: 'relative' }}>
                <img src={gig.image} alt={gig.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                <div style={{ position: 'absolute', top: '10px', right: '10px', backgroundColor: 'rgba(255,255,255,0.9)', padding: '4px', borderRadius: '50%', cursor: 'pointer' }}>
                  <Bookmark size={16} color="var(--text-secondary)" />
                </div>
              </div>
              <div style={{ padding: 'var(--space-4)' }}>
                <h3 style={{ fontSize: '14px', fontWeight: 600, color: 'var(--text-primary)', height: '40px', overflow: 'hidden', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', marginBottom: '12px', lineHeight: 1.4 }}>
                  {gig.title}
                </h3>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
                  <div style={{ width: '24px', height: '24px', borderRadius: '50%', backgroundColor: 'var(--primary)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '10px', fontWeight: 700 }}>
                    {gig.authorInitials}
                  </div>
                  <span style={{ fontSize: '12px', color: 'var(--text-secondary)', fontWeight: 500 }}>{gig.author}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid #f1f5f9', paddingTop: '12px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <Star size={14} color="var(--warning)" fill="var(--warning)" />
                    <span style={{ fontSize: '12px', fontWeight: 700 }}>4.9</span>
                    <span style={{ fontSize: '11px', color: 'var(--text-secondary)' }}>(124)</span>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: '10px', color: 'var(--text-secondary)', textTransform: 'uppercase' }}>Starting at</div>
                    <div style={{ fontSize: '16px', fontWeight: 800, color: '#10b981' }}>${gig.price}</div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Premium Intelligence Notice */}
      {isPremium && (
        <div style={{ 
          marginTop: 'var(--space-8)', 
          padding: 'var(--space-4)', 
          backgroundColor: 'rgba(0, 168, 120, 0.05)', 
          borderRadius: '12px', 
          border: '1px dashed var(--accent)',
          display: 'flex',
          alignItems: 'center',
          gap: '12px'
        }}>
          <Zap size={20} color="var(--accent)" />
          <div style={{ fontSize: '13px', color: 'var(--text-primary)' }}>
            <strong>Intelligence Layer Active:</strong> Your view is currently optimized with 98% matching accuracy based on your historical hiring patterns. Evaluation of these profiles does not consume Bidding Points.
          </div>
        </div>
      )}
    </div>
  );
}
