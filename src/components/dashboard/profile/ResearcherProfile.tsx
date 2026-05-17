'use client';

import React from 'react';
import { 
  User, MapPin, BookOpen, Microscope, FileText, 
  Award, CheckCircle, Star, Users, Link as LinkIcon,
  Search, Terminal, Globe, ShieldCheck, Mail
} from 'lucide-react';

export default function ResearcherProfile({ data }: { data: any }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', userSelect: 'none' }}>
      
      {/* IDENTITY BLOCK */}
      <div style={{ backgroundColor: 'white', border: '1px solid #e2e8f0', borderRadius: '24px', overflow: 'hidden', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)' }}>
        <div style={{ height: '120px', background: 'linear-gradient(135deg, #0D4C7A 0%, #1e293b 100%)' }} />
        <div style={{ padding: '0 2rem 2rem', marginTop: '-48px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '1.5rem' }}>
            <div style={{ display: 'flex', alignItems: 'flex-end', gap: '1.5rem' }}>
              <div style={{ 
                width: '128px', 
                height: '128px', 
                borderRadius: '24px', 
                backgroundColor: 'white', 
                border: '4px solid white', 
                boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <User size={64} color="#64748b" />
              </div>
              <div style={{ paddingBottom: '0.5rem' }}>
                <h1 style={{ fontSize: '2rem', fontWeight: 900, color: '#0f172a', margin: 0 }}>{data.title} {data.name}</h1>
                <p style={{ fontSize: '1.1rem', color: '#64748b', fontWeight: 600, margin: '4px 0 0 0' }}>{data.institution} • {data.department}</p>
              </div>
            </div>
            <div style={{ display: 'flex', gap: '0.75rem', paddingBottom: '0.5rem' }}>
              {data.openToCollaboration && (
                <span style={{ backgroundColor: '#f0fdf4', color: '#16a34a', padding: '6px 12px', borderRadius: '10px', fontSize: '12px', fontWeight: 700, border: '1px solid #bbf7d0', display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <Users size={14} /> Open to Collaboration
                </span>
              )}
            </div>
          </div>

          <div style={{ marginTop: '2rem', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem', borderTop: '1px solid #f1f5f9', paddingTop: '2rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <div style={{ padding: '10px', borderRadius: '12px', backgroundColor: '#f8fafc', color: '#0D4C7A' }}>
                <MapPin size={20} />
              </div>
              <div>
                <span style={{ fontSize: '12px', color: '#64748b', fontWeight: 600, display: 'block' }}>Location</span>
                <span style={{ fontSize: '14px', fontWeight: 700, color: '#0f172a' }}>{data.location}</span>
              </div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <div style={{ padding: '10px', borderRadius: '12px', backgroundColor: '#f8fafc', color: '#0D4C7A' }}>
                <LinkIcon size={20} />
              </div>
              <div>
                <span style={{ fontSize: '12px', color: '#64748b', fontWeight: 600, display: 'block' }}>ORCID / ID</span>
                <span style={{ fontSize: '14px', fontWeight: 700, color: '#0f172a' }}>{data.orcid}</span>
              </div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <div style={{ padding: '10px', borderRadius: '12px', backgroundColor: '#f8fafc', color: '#0D4C7A' }}>
                <Star size={20} />
              </div>
              <div>
                <span style={{ fontSize: '12px', color: '#64748b', fontWeight: 600, display: 'block' }}>Reputation Score</span>
                <span style={{ fontSize: '14px', fontWeight: 700, color: '#0f172a' }}>{data.reputationScore}/100</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '2rem' }}>
        
        {/* LEFT COLUMN */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          
          {/* RESEARCH BIO */}
          <div style={{ backgroundColor: 'white', border: '1px solid #e2e8f0', borderRadius: '24px', padding: '2rem' }}>
            <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#0f172a', marginBottom: '1.5rem' }}>Research Identity & Bio</h3>
            <p style={{ fontSize: '1rem', lineHeight: 1.7, color: '#334155', marginBottom: '1.5rem' }}>{data.bio}</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
              {data.interests.map((interest: string, i: number) => (
                <span key={i} style={{ backgroundColor: '#f1f5f9', color: '#475569', padding: '6px 14px', borderRadius: '10px', fontSize: '13px', fontWeight: 600 }}>{interest}</span>
              ))}
            </div>
          </div>

          {/* RESEARCH PROJECTS */}
          <div style={{ backgroundColor: 'white', border: '1px solid #e2e8f0', borderRadius: '24px', padding: '2rem' }}>
            <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#0f172a', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Microscope size={20} color="#0D4C7A" /> Active & Completed Research
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              {data.projects.map((project: any, i: number) => (
                <div key={i} style={{ padding: '1.5rem', border: '1px solid #f1f5f9', borderRadius: '16px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
                    <h4 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#0f172a', margin: 0 }}>{project.title}</h4>
                    <span style={{ fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', color: project.status === 'Active' ? '#00A878' : '#64748b' }}>{project.status}</span>
                  </div>
                  <p style={{ fontSize: '14px', color: '#64748b', marginBottom: '1rem', lineHeight: 1.6 }}>{project.description}</p>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div style={{ fontSize: '12px', fontWeight: 600, color: '#475569' }}>Collaborators: {project.collaborators}</div>
                    <div style={{ fontSize: '12px', fontWeight: 700, color: '#0D4C7A' }}>Source: {project.funding}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* PUBLICATIONS */}
          <div style={{ backgroundColor: 'white', border: '1px solid #e2e8f0', borderRadius: '24px', padding: '2rem' }}>
            <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#0f172a', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <FileText size={20} color="#0D4C7A" /> Scholarly Publications
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              {data.publications.map((pub: any, i: number) => (
                <div key={i} style={{ paddingBottom: '1.25rem', borderBottom: i === data.publications.length - 1 ? 'none' : '1px solid #f1f5f9' }}>
                  <h4 style={{ fontSize: '1rem', fontWeight: 800, color: '#0f172a', margin: '0 0 4px 0' }}>{pub.title}</h4>
                  <p style={{ fontSize: '13px', color: '#64748b', margin: '0 0 8px 0' }}>{pub.journal} ({pub.year})</p>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <a href="#" style={{ fontSize: '12px', fontWeight: 700, color: '#0D4C7A', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '4px' }}>
                      DOI: {pub.doi} <ExternalLink size={12} />
                    </a>
                    <span style={{ fontSize: '12px', fontWeight: 600, color: '#94a3b8' }}>Citations: {pub.citations}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          
          {/* SKILLS & TOOLS */}
          <div style={{ backgroundColor: 'white', border: '1px solid #e2e8f0', borderRadius: '24px', padding: '1.5rem' }}>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#0f172a', marginBottom: '1.25rem' }}>Methods & Stack</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <div>
                <span style={{ fontSize: '11px', fontWeight: 800, color: '#94a3b8', textTransform: 'uppercase', marginBottom: '10px', display: 'block' }}>Research Methods</span>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                  {data.methods.map((m: string, i: number) => (
                    <span key={i} style={{ fontSize: '12px', fontWeight: 600, backgroundColor: '#eff6ff', color: '#2563eb', padding: '4px 10px', borderRadius: '6px' }}>{m}</span>
                  ))}
                </div>
              </div>
              <div>
                <span style={{ fontSize: '11px', fontWeight: 800, color: '#94a3b8', textTransform: 'uppercase', marginBottom: '10px', display: 'block' }}>Tools & Analysis</span>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                  {data.tools.map((t: string, i: number) => (
                    <span key={i} style={{ fontSize: '12px', fontWeight: 600, backgroundColor: '#f8fafc', color: '#334155', border: '1px solid #e2e8f0', padding: '4px 10px', borderRadius: '6px' }}>{t}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* ACADEMIC BACKGROUND */}
          <div style={{ backgroundColor: 'white', border: '1px solid #e2e8f0', borderRadius: '24px', padding: '1.5rem' }}>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#0f172a', marginBottom: '1.25rem' }}>Academic Background</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              {data.education.map((edu: any, i: number) => (
                <div key={i}>
                  <div style={{ fontWeight: 800, fontSize: '14px', color: '#0f172a' }}>{edu.degree}</div>
                  <div style={{ fontSize: '13px', color: '#64748b', margin: '2px 0' }}>{edu.institution}</div>
                  <div style={{ fontSize: '12px', color: '#94a3b8', fontWeight: 600 }}>{edu.year} • {edu.field}</div>
                </div>
              ))}
            </div>
          </div>

          {/* COLLABORATION PREFS */}
          <div style={{ backgroundColor: 'white', border: '1px solid #e2e8f0', borderRadius: '24px', padding: '1.5rem' }}>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#0f172a', marginBottom: '1.25rem' }}>Collaboration Card</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {data.collabPrefs.map((pref: string, i: number) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '13px', fontWeight: 600, color: '#334155' }}>
                  <CheckCircle size={16} color="#00A878" /> {pref}
                </div>
              ))}
            </div>
          </div>

          {/* AWARDS & GRANTS */}
          <div style={{ backgroundColor: 'white', border: '1px solid #e2e8f0', borderRadius: '24px', padding: '1.5rem' }}>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#0f172a', marginBottom: '1.25rem' }}>Awards & Grants</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              {data.awards.map((award: any, i: number) => (
                <div key={i}>
                  <div style={{ fontWeight: 800, fontSize: '13px', color: '#0f172a' }}>{award.name}</div>
                  <div style={{ fontSize: '11px', color: '#64748b', textTransform: 'uppercase', marginTop: '2px' }}>{award.issuer} • {award.year}</div>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
