"use client";

import { Bookmark, Star } from "lucide-react";
import { useProfileRouter } from "@/hooks/useProfileRouter";

type Gig = {
  id: string;
  authorId: string;
  title: string;
  authorName: string;
  authorInitials: string;
  authorLevel: number;
  authorRole?: 'professional' | 'researcher';
  startingPrice: number;
  imageUrl?: string;
  rating?: number;
};

export function ServiceGigCard({ gig }: { gig: Gig }) {
  const { navigateToProfile } = useProfileRouter();

  return (
    <div 
      onClick={() => navigateToProfile(gig.authorId, gig.authorRole || 'professional')}
      style={{ 
        border: '1px solid #e2e8f0', 
        borderRadius: '12px', 
        overflow: 'hidden', 
        backgroundColor: 'white', 
        boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
        display: 'flex',
        flexDirection: 'column',
        height: '340px',
        cursor: 'pointer',
        transition: 'all 0.2s'
      }}
      className="gig-card-hover"
    >
      <style dangerouslySetInnerHTML={{ __html: `
        .gig-card-hover:hover {
          border-color: #02416c !important;
          box-shadow: 0 4px 12px rgba(0,0,0,0.08) !important;
        }
        .gig-card-hover:hover .author-name {
          color: #02416c !important;
        }
        .gig-card-hover:hover .gig-img {
          transform: scale(1.05);
        }
      `}} />
      
      {/* Fixed-Height Visual Container with Gradient Fallback */}
      <div style={{ 
        width: '100%', 
        height: '160px', 
        background: 'linear-gradient(135deg, #02416c 0%, #0f172a 100%)', 
        position: 'relative', 
        overflow: 'hidden', 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center' 
      }}>
        {gig.imageUrl ? (
          <img 
            src={gig.imageUrl} 
            alt={gig.title}
            className="gig-img"
            style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block', transition: 'transform 0.3s ease-out' }}
            onError={(e) => {
              e.currentTarget.style.display = 'none';
            }}
          />
        ) : null}
        <span style={{ 
          position: 'absolute', 
          top: '12px', 
          right: '12px', 
          backgroundColor: 'rgba(255,255,255,0.9)', 
          color: '#0f172a', 
          fontSize: '10px', 
          fontWeight: 700, 
          padding: '2px 8px', 
          borderRadius: '6px', 
          backdropFilter: 'blur(4px)',
          boxShadow: '0 2px 4px rgba(0,0,0,0.05)'
        }}>
          Service Gig
        </span>
      </div>

      {/* Gig Body Information Strip */}
      <div style={{ padding: '16px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', flex: 1 }}>
        <div>
          {/* Author Meta Row */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <div style={{ 
                width: '24px', 
                height: '24px', 
                borderRadius: '50%', 
                backgroundColor: '#02416c', 
                color: 'white', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center', 
                fontSize: '10px', 
                fontWeight: 700 
              }}>
                {gig.authorInitials || 'JD'}
              </div>
              <span className="author-name" style={{ fontSize: '12px', fontWeight: 600, color: '#64748b', transition: 'color 0.2s' }}>{gig.authorName}</span>
            </div>
            
            <span style={{ 
              backgroundColor: '#f0fdf4', 
              color: '#16a34a', 
              border: '1px solid #bbf7d0', 
              fontSize: '10px', 
              fontWeight: 700, 
              padding: '2px 8px', 
              borderRadius: '6px',
              boxShadow: '0 1px 2px rgba(0,0,0,0.02)'
            }}>
              LVL {gig.authorLevel || 1}
            </span>
          </div>

          <h3 style={{ 
            fontSize: '14px', 
            fontWeight: 600, 
            color: '#0f172a', 
            margin: 0, 
            lineHeight: 1.4,
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden'
          }}>
            {gig.title}
          </h3>
        </div>

        {/* Footer Pricing Metadata Strip */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '12px', borderTop: '1px solid #f1f5f9', marginTop: '8px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
            <span style={{ color: '#f59e0b', fontSize: '12px' }}>★</span>
            <span style={{ fontSize: '12px', fontWeight: 700, color: '#0f172a' }}>{gig.rating || '5.0'}</span>
          </div>
          <div style={{ textAlign: 'right' }}>
            <p style={{ fontSize: '10px', color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 600, margin: 0 }}>Starting At</p>
            <p style={{ fontSize: '14px', fontWeight: 700, color: '#10b981', margin: 0 }}>${gig.startingPrice || '600'}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function VisualServiceGigsGrid({ itemLayout, showStartingPrices }: { itemLayout: string, showStartingPrices: boolean }) {
  const gigs: Gig[] = [
    { id: "g1", authorId: "u1", title: "I will develop a secure custom smart contract architecture", authorName: "John Doe", authorInitials: "JD", authorLevel: 3, startingPrice: 450, imageUrl: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=500&auto=format&fit=crop&q=60", rating: 4.9 },
    { id: "g2", authorId: "u2", title: "I will build custom high-fidelity Next.js web architectures", authorName: "Sarah Chen", authorInitials: "SC", authorLevel: 5, startingPrice: 300, imageUrl: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=500&auto=format&fit=crop&q=60", rating: 5.0 },
    { id: "g3", authorId: "u3", title: "I will design premium SaaS dashboard systems in Figma", authorName: "Marcus Aurelius", authorInitials: "MA", authorLevel: 8, startingPrice: 600, imageUrl: "https://images.unsplash.com/photo-1551288049-bbda48658a7d?w=500&auto=format&fit=crop&q=60", rating: 4.8 },
  ];

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 280px), 1fr))', gap: 'var(--space-6)' }}>
      {gigs.map((gig) => (
        <ServiceGigCard key={gig.id} gig={gig} />
      ))}
    </div>
  );
}
