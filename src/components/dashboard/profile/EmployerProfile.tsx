'use client';

import React from 'react';
import { 
  Building2, MapPin, Globe, Users, Calendar, 
  ShieldCheck, CheckCircle, BarChart3, Star, 
  FileText, Briefcase, UserPlus, CreditCard
} from 'lucide-react';

export default function EmployerProfile({ data }: { data: any }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', userSelect: 'none' }}>
      
      {/* IDENTITY BLOCK */}
      <div style={{ backgroundColor: 'white', border: '1px solid #e2e8f0', borderRadius: '24px', overflow: 'hidden', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)' }}>
        <div style={{ height: '140px', background: '#0f172a' }} />
        <div style={{ padding: '0 2rem 2rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1.5rem' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1.5rem' }}>
              <div style={{ 
                width: '120px', 
                height: '120px', 
                marginTop: '-60px',
                borderRadius: '24px', 
                backgroundColor: 'white', 
                border: '4px solid white', 
                boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <Building2 size={60} color="#0D4C7A" />
              </div>
              <div style={{ paddingTop: '1rem', paddingBottom: '0.5rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <h1 style={{ fontSize: '1.75rem', fontWeight: 900, color: '#0f172a', margin: 0 }}>{data.companyName}</h1>
                  <span style={{ backgroundColor: '#eff6ff', color: '#2563eb', padding: '4px 10px', borderRadius: '8px', fontSize: '11px', fontWeight: 700, border: '1px solid #bfdbfe' }}>
                    Verified Employer
                  </span>
                </div>
                <p style={{ fontSize: '1rem', color: '#64748b', fontWeight: 500, margin: '4px 0 0 0' }}>{data.tagline}</p>
              </div>
            </div>
            <div style={{ display: 'flex', gap: '0.75rem', paddingTop: '1rem', paddingBottom: '0.5rem' }}>
              <button style={{ backgroundColor: '#0D4C7A', color: 'white', padding: '10px 20px', borderRadius: '12px', fontSize: '14px', fontWeight: 700, border: 'none', cursor: 'pointer' }}>
                Follow Company
              </button>
            </div>
          </div>

          <div style={{ marginTop: '2rem', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '1.5rem', borderTop: '1px solid #f1f5f9', paddingTop: '2rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <div style={{ padding: '10px', borderRadius: '12px', backgroundColor: '#f8fafc', color: '#0D4C7A' }}>
                <MapPin size={20} />
              </div>
              <div>
                <span style={{ fontSize: '11px', color: '#64748b', fontWeight: 600, display: 'block', textTransform: 'uppercase' }}>HQ Location</span>
                <span style={{ fontSize: '14px', fontWeight: 700, color: '#0f172a' }}>{data.location}</span>
              </div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <div style={{ padding: '10px', borderRadius: '12px', backgroundColor: '#f8fafc', color: '#0D4C7A' }}>
                <Users size={20} />
              </div>
              <div>
                <span style={{ fontSize: '11px', color: '#64748b', fontWeight: 600, display: 'block', textTransform: 'uppercase' }}>Company Size</span>
                <span style={{ fontSize: '14px', fontWeight: 700, color: '#0f172a' }}>{data.size}</span>
              </div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <div style={{ padding: '10px', borderRadius: '12px', backgroundColor: '#f8fafc', color: '#0D4C7A' }}>
                <Calendar size={20} />
              </div>
              <div>
                <span style={{ fontSize: '11px', color: '#64748b', fontWeight: 600, display: 'block', textTransform: 'uppercase' }}>Founded</span>
                <span style={{ fontSize: '14px', fontWeight: 700, color: '#0f172a' }}>{data.foundedYear}</span>
              </div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <div style={{ padding: '10px', borderRadius: '12px', backgroundColor: '#f8fafc', color: '#0D4C7A' }}>
                <Star size={20} />
              </div>
              <div>
                <span style={{ fontSize: '11px', color: '#64748b', fontWeight: 600, display: 'block', textTransform: 'uppercase' }}>Employer Score</span>
                <span style={{ fontSize: '14px', fontWeight: 700, color: '#0f172a' }}>{data.employerScore}/100</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '2rem' }}>
        
        {/* LEFT COLUMN */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          
          {/* ABOUT */}
          <div style={{ backgroundColor: 'white', border: '1px solid #e2e8f0', borderRadius: '24px', padding: '2rem' }}>
            <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#0f172a', marginBottom: '1.5rem' }}>About {data.companyName}</h3>
            <p style={{ fontSize: '1rem', lineHeight: 1.7, color: '#334155', marginBottom: '1.5rem' }}>{data.description}</p>
            
            <div style={{ borderTop: '1px solid #f1f5f9', paddingTop: '1.5rem' }}>
              <h4 style={{ fontSize: '14px', fontWeight: 800, color: '#0f172a', marginBottom: '10px' }}>Mission Statement</h4>
              <p style={{ fontSize: '14px', fontStyle: 'italic', color: '#475569', margin: 0 }}>"{data.mission}"</p>
            </div>
          </div>

          {/* HIRING ACTIVITY */}
          <div style={{ backgroundColor: 'white', border: '1px solid #e2e8f0', borderRadius: '24px', padding: '2rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#0f172a', margin: 0 }}>Hiring Activity</h3>
              <div style={{ fontSize: '12px', fontWeight: 700, color: '#00A878', backgroundColor: '#f0fdf4', padding: '4px 12px', borderRadius: '8px' }}>Active Hiring</div>
            </div>
            
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem', marginBottom: '2rem' }}>
              <div style={{ textAlign: 'center', padding: '1.5rem', backgroundColor: '#f8fafc', borderRadius: '16px' }}>
                <div style={{ fontSize: '1.5rem', fontWeight: 900, color: '#0f172a' }}>{data.totalJobsPosted}</div>
                <div style={{ fontSize: '11px', fontWeight: 700, color: '#64748b', textTransform: 'uppercase' }}>Jobs Posted</div>
              </div>
              <div style={{ textAlign: 'center', padding: '1.5rem', backgroundColor: '#f8fafc', borderRadius: '16px' }}>
                <div style={{ fontSize: '1.5rem', fontWeight: 900, color: '#0f172a' }}>{data.totalHires}</div>
                <div style={{ fontSize: '11px', fontWeight: 700, color: '#64748b', textTransform: 'uppercase' }}>Hires Made</div>
              </div>
              <div style={{ textAlign: 'center', padding: '1.5rem', backgroundColor: '#f8fafc', borderRadius: '16px' }}>
                <div style={{ fontSize: '1.5rem', fontWeight: 900, color: '#0f172a' }}>{data.avgTimeToHire}</div>
                <div style={{ fontSize: '11px', fontWeight: 700, color: '#64748b', textTransform: 'uppercase' }}>Avg Time to Hire</div>
              </div>
            </div>

            <h4 style={{ fontSize: '1rem', fontWeight: 800, color: '#0f172a', marginBottom: '1rem' }}>Latest Open Positions</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {data.activeJobs.map((job: any, i: number) => (
                <div key={i} style={{ padding: '1rem', border: '1px solid #f1f5f9', borderRadius: '12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <div style={{ fontWeight: 700, color: '#0f172a' }}>{job.title}</div>
                    <div style={{ fontSize: '12px', color: '#64748b' }}>{job.type} • {job.location}</div>
                  </div>
                  <button style={{ color: '#0D4C7A', backgroundColor: 'transparent', border: '1px solid #0D4C7A', padding: '6px 12px', borderRadius: '8px', fontSize: '12px', fontWeight: 700, cursor: 'pointer' }}>Apply Now</button>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          
          {/* REPUTATION BREAKDOWN */}
          <div style={{ backgroundColor: 'white', border: '1px solid #e2e8f0', borderRadius: '24px', padding: '1.5rem' }}>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#0f172a', marginBottom: '1.25rem' }}>Hiring Integrity</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              {[
                { label: 'Payment Reliability', score: data.paymentScore },
                { label: 'Communication', score: data.communicationScore },
                { label: 'Fairness', score: data.fairnessScore },
                { label: 'Transparency', score: data.transparencyScore },
                { label: 'Hiring Ethics', score: data.ethicsScore }
              ].map((dim, i) => (
                <div key={i}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                    <span style={{ fontSize: '13px', fontWeight: 600, color: '#475569' }}>{dim.label}</span>
                    <span style={{ fontSize: '13px', fontWeight: 700, color: '#0D4C7A' }}>{dim.score}/5.0</span>
                  </div>
                  <div style={{ height: '4px', width: '100%', backgroundColor: '#f1f5f9', borderRadius: '2px' }}>
                    <div style={{ height: '100%', width: `${(dim.score/5)*100}%`, backgroundColor: '#0D4C7A', borderRadius: '2px' }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* VERIFICATION BADGES */}
          <div style={{ backgroundColor: 'white', border: '1px solid #e2e8f0', borderRadius: '24px', padding: '1.5rem' }}>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#0f172a', marginBottom: '1.25rem' }}>Verification Status</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <div style={{ color: '#00A878' }}><ShieldCheck size={20} /></div>
                <div>
                  <div style={{ fontSize: '13px', fontWeight: 700, color: '#0f172a' }}>Business Registered</div>
                  <div style={{ fontSize: '11px', color: '#64748b' }}>Legal entity verified</div>
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <div style={{ color: '#00A878' }}><Globe size={20} /></div>
                <div>
                  <div style={{ fontSize: '13px', fontWeight: 700, color: '#0f172a' }}>Domain Verified</div>
                  <div style={{ fontSize: '11px', color: '#64748b' }}>Official email linked</div>
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <div style={{ color: '#00A878' }}><CreditCard size={20} /></div>
                <div>
                  <div style={{ fontSize: '13px', fontWeight: 700, color: '#0f172a' }}>Payments Verified</div>
                  <div style={{ fontSize: '11px', color: '#64748b' }}>Billing method active</div>
                </div>
              </div>
            </div>
          </div>

          {/* TEAM MEMBERS */}
          <div style={{ backgroundColor: 'white', border: '1px solid #e2e8f0', borderRadius: '24px', padding: '1.5rem' }}>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#0f172a', marginBottom: '1.25rem' }}>Hiring Team</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {data.team.map((member: any, i: number) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <div style={{ width: '32px', height: '32px', borderRadius: '50%', backgroundColor: '#f1f5f9', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Users size={16} color="#64748b" />
                  </div>
                  <div>
                    <div style={{ fontSize: '13px', fontWeight: 700, color: '#0f172a' }}>{member.name}</div>
                    <div style={{ fontSize: '11px', color: '#64748b' }}>{member.role}</div>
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
