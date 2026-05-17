'use client';

import React from 'react';
import { 
  Building2, MapPin, Globe, Users, Landmark, 
  ShieldCheck, CheckCircle, BarChart3, TrendingUp,
  FileText, Briefcase, Network, Flag
} from 'lucide-react';

export default function OrganizationProfile({ data }: { data: any }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      
      {/* IDENTITY BLOCK */}
      <div style={{ backgroundColor: 'white', border: '1px solid #e2e8f0', borderRadius: '24px', overflow: 'hidden', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)' }}>
        <div style={{ height: '180px', backgroundImage: `url(${data.bannerImage})`, backgroundSize: 'cover', backgroundPosition: 'center' }}>
          <div style={{ width: '100%', height: '100%', backgroundColor: 'rgba(15, 23, 42, 0.4)' }} />
        </div>
        <div style={{ padding: '0 2rem 2rem', marginTop: '-50px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '1.5rem' }}>
            <div style={{ display: 'flex', alignItems: 'flex-end', gap: '1.5rem' }}>
              <div style={{ 
                width: '140px', 
                height: '140px', 
                borderRadius: '24px', 
                backgroundColor: 'white', 
                border: '4px solid white', 
                boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                overflow: 'hidden'
              }}>
                <Landmark size={80} color="#0D4C7A" />
              </div>
              <div style={{ paddingBottom: '0.5rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <h1 style={{ fontSize: '2.25rem', fontWeight: 900, color: '#0f172a', margin: 0 }}>{data.orgName}</h1>
                  <span style={{ backgroundColor: '#0D4C7A', color: 'white', padding: '6px 12px', borderRadius: '10px', fontSize: '11px', fontWeight: 700 }}>
                    Official Institution
                  </span>
                </div>
                <p style={{ fontSize: '1.1rem', color: '#64748b', fontWeight: 500, margin: '6px 0 0 0' }}>{data.type} • {data.size} Employees</p>
              </div>
            </div>
          </div>

          <div style={{ marginTop: '2.5rem', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem', borderTop: '1px solid #f1f5f9', paddingTop: '2rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <div style={{ padding: '12px', borderRadius: '14px', backgroundColor: '#f8fafc', color: '#0D4C7A' }}>
                <MapPin size={24} />
              </div>
              <div>
                <span style={{ fontSize: '11px', color: '#64748b', fontWeight: 700, display: 'block', textTransform: 'uppercase' }}>Global HQ</span>
                <span style={{ fontSize: '15px', fontWeight: 800, color: '#0f172a' }}>{data.location}</span>
              </div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <div style={{ padding: '12px', borderRadius: '14px', backgroundColor: '#f8fafc', color: '#0D4C7A' }}>
                <Globe size={24} />
              </div>
              <div>
                <span style={{ fontSize: '11px', color: '#64748b', fontWeight: 700, display: 'block', textTransform: 'uppercase' }}>Website</span>
                <span style={{ fontSize: '15px', fontWeight: 800, color: '#0f172a' }}>{data.website}</span>
              </div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <div style={{ padding: '12px', borderRadius: '14px', backgroundColor: '#f8fafc', color: '#0D4C7A' }}>
                <TrendingUp size={24} />
              </div>
              <div>
                <span style={{ fontSize: '11px', color: '#64748b', fontWeight: 700, display: 'block', textTransform: 'uppercase' }}>Ecosystem Impact</span>
                <span style={{ fontSize: '15px', fontWeight: 800, color: '#0f172a' }}>{data.impactScore}/100</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '2rem' }}>
        
        {/* LEFT COLUMN */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          
          {/* MISSION & VISION */}
          <div style={{ backgroundColor: 'white', border: '1px solid #e2e8f0', borderRadius: '24px', padding: '2.5rem' }}>
            <h3 style={{ fontSize: '1.5rem', fontWeight: 900, color: '#0f172a', marginBottom: '1.5rem' }}>Institutional Mission & Vision</h3>
            <p style={{ fontSize: '1.1rem', lineHeight: 1.8, color: '#334155', marginBottom: '2rem' }}>{data.description}</p>
            
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
              <div style={{ padding: '1.5rem', backgroundColor: '#f8fafc', borderRadius: '20px', borderLeft: '6px solid #0D4C7A' }}>
                <h4 style={{ fontSize: '12px', fontWeight: 800, color: '#0D4C7A', textTransform: 'uppercase', marginBottom: '10px' }}>Our Mission</h4>
                <p style={{ fontSize: '14px', color: '#475569', margin: 0, lineHeight: 1.6 }}>{data.mission}</p>
              </div>
              <div style={{ padding: '1.5rem', backgroundColor: '#f8fafc', borderRadius: '20px', borderLeft: '6px solid #00A878' }}>
                <h4 style={{ fontSize: '12px', fontWeight: 800, color: '#00A878', textTransform: 'uppercase', marginBottom: '10px' }}>Our Vision</h4>
                <p style={{ fontSize: '14px', color: '#475569', margin: 0, lineHeight: 1.6 }}>{data.vision}</p>
              </div>
            </div>
          </div>

          {/* DEPARTMENTS & RECRUITMENT */}
          <div style={{ backgroundColor: 'white', border: '1px solid #e2e8f0', borderRadius: '24px', padding: '2.5rem' }}>
            <h3 style={{ fontSize: '1.5rem', fontWeight: 900, color: '#0f172a', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '10px' }}>
              <Network size={28} color="#0D4C7A" /> Global Recruitment Hub
            </h3>
            <p style={{ color: '#64748b', marginBottom: '2rem' }}>Active recruitment across {data.departments.length} departments. {data.totalHires} professionals hired on WorkSphere to date.</p>
            
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
              {data.departments.map((dept: any, i: number) => (
                <div key={i} style={{ padding: '1.5rem', border: '1px solid #f1f5f9', borderRadius: '20px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                    <h4 style={{ fontSize: '1rem', fontWeight: 800, color: '#0f172a', margin: 0 }}>{dept.name}</h4>
                    <span style={{ fontSize: '12px', fontWeight: 700, color: '#00A878' }}>{dept.openings} Openings</span>
                  </div>
                  <button style={{ width: '100%', padding: '10px', borderRadius: '10px', backgroundColor: '#f8fafc', border: '1px solid #e2e8f0', color: '#0D4C7A', fontSize: '13px', fontWeight: 700, cursor: 'pointer' }}>
                    View Department Jobs
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* NOTABLE PROJECTS */}
          <div style={{ backgroundColor: 'white', border: '1px solid #e2e8f0', borderRadius: '24px', padding: '2.5rem' }}>
            <h3 style={{ fontSize: '1.5rem', fontWeight: 900, color: '#0f172a', marginBottom: '1.5rem' }}>Notable Projects & Impact</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              {data.notableProjects.map((project: any, i: number) => (
                <div key={i} style={{ padding: '1.5rem', border: '1px solid #f1f5f9', borderRadius: '20px', display: 'flex', gap: '1.5rem' }}>
                  <div style={{ width: '60px', height: '60px', borderRadius: '12px', backgroundColor: '#eff6ff', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <Flag size={30} color="#2563eb" />
                  </div>
                  <div>
                    <h4 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#0f172a', margin: '0 0 4px 0' }}>{project.title}</h4>
                    <p style={{ fontSize: '14px', color: '#64748b', margin: 0, lineHeight: 1.6 }}>{project.description}</p>
                    <div style={{ marginTop: '12px', display: 'flex', gap: '1rem' }}>
                      <span style={{ fontSize: '12px', fontWeight: 700, color: '#0D4C7A' }}>Outcome: {project.outcome}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          
          {/* VERIFICATION */}
          <div style={{ backgroundColor: 'white', border: '1px solid #e2e8f0', borderRadius: '24px', padding: '1.5rem' }}>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#0f172a', marginBottom: '1.25rem' }}>Institutional Verification</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <div style={{ display: 'flex', gap: '12px' }}>
                <ShieldCheck size={24} color="#00A878" />
                <div>
                  <div style={{ fontSize: '14px', fontWeight: 700 }}>Legal Registration</div>
                  <div style={{ fontSize: '11px', color: '#64748b' }}>Verified by Global Registry</div>
                </div>
              </div>
              <div style={{ display: 'flex', gap: '12px' }}>
                <CheckCircle size={24} color="#00A878" />
                <div>
                  <div style={{ fontSize: '14px', fontWeight: 700 }}>Domain Authenticity</div>
                  <div style={{ fontSize: '11px', color: '#64748b' }}>institutional-mail.org verified</div>
                </div>
              </div>
            </div>
          </div>

          {/* REPUTATION */}
          <div style={{ backgroundColor: 'white', border: '1px solid #e2e8f0', borderRadius: '24px', padding: '1.5rem' }}>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#0f172a', marginBottom: '1.25rem' }}>Public Reputation</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              {data.reputation.map((dim: any, i: number) => (
                <div key={i}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                    <span style={{ fontSize: '13px', fontWeight: 600, color: '#475569' }}>{dim.name}</span>
                    <span style={{ fontSize: '13px', fontWeight: 700, color: '#0D4C7A' }}>{dim.score}/5.0</span>
                  </div>
                  <div style={{ height: '4px', width: '100%', backgroundColor: '#f1f5f9', borderRadius: '2px' }}>
                    <div style={{ height: '100%', width: `${(dim.score/5)*100}%`, backgroundColor: '#0D4C7A', borderRadius: '2px' }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* TEAM / LEADERSHIP */}
          <div style={{ backgroundColor: 'white', border: '1px solid #e2e8f0', borderRadius: '24px', padding: '1.5rem' }}>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#0f172a', marginBottom: '1.25rem' }}>Key Personnel</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              {data.team.map((member: any, i: number) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <div style={{ width: '40px', height: '40px', borderRadius: '50%', backgroundColor: '#f8fafc', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Users size={20} color="#64748b" />
                  </div>
                  <div>
                    <div style={{ fontSize: '14px', fontWeight: 700 }}>{member.name}</div>
                    <div style={{ fontSize: '12px', color: '#64748b' }}>{member.role}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
