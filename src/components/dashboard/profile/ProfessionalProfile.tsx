'use client';

import React from 'react';
import { 
  User, MapPin, Briefcase, Award, CheckCircle, 
  ExternalLink, Link2, Globe, Star, 
  Calendar, BookOpen, Layers, Zap, ShieldCheck, Lock, Mail, FileText
} from 'lucide-react';

export default function ProfessionalProfile({ data }: { data: any }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', userSelect: 'none' }}>
      
      {/* IDENTITY BLOCK */}
      <div style={{ backgroundColor: 'white', border: '1px solid #e2e8f0', borderRadius: '24px', overflow: 'hidden', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)' }}>
        <div style={{ height: '120px', background: 'linear-gradient(90deg, #0D4C7A 0%, #00A878 100%)' }} />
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
                justifyContent: 'center',
                overflow: 'hidden'
              }}>
                <User size={64} color="#64748b" />
              </div>
              <div style={{ paddingBottom: '0.5rem' }}>
                <h1 style={{ fontSize: '2rem', fontWeight: 900, color: '#0f172a', margin: 0 }}>{data.name}</h1>
                <p style={{ fontSize: '1.1rem', color: '#64748b', fontWeight: 500, margin: '4px 0 0 0' }}>{data.headline}</p>
              </div>
            </div>
            <div style={{ display: 'flex', gap: '0.75rem', paddingBottom: '0.5rem' }}>
              <span style={{ backgroundColor: '#f0fdf4', color: '#16a34a', padding: '6px 12px', borderRadius: '10px', fontSize: '12px', fontWeight: 700, border: '1px solid #bbf7d0', display: 'flex', alignItems: 'center', gap: '4px' }}>
                <CheckCircle size={14} /> {data.availability}
              </span>
              <span style={{ backgroundColor: '#eff6ff', color: '#2563eb', padding: '6px 12px', borderRadius: '10px', fontSize: '12px', fontWeight: 700, border: '1px solid #bfdbfe', display: 'flex', alignItems: 'center', gap: '4px' }}>
                <ShieldCheck size={14} /> ID Verified
              </span>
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
                <Star size={20} />
              </div>
              <div>
                <span style={{ fontSize: '12px', color: '#64748b', fontWeight: 600, display: 'block' }}>WorkSphere Score</span>
                <span style={{ fontSize: '14px', fontWeight: 700, color: '#0f172a' }}>{data.reputationScore}/100</span>
              </div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <div style={{ padding: '10px', borderRadius: '12px', backgroundColor: '#f8fafc', color: '#0D4C7A' }}>
                <Layers size={20} />
              </div>
              <div>
                <span style={{ fontSize: '12px', color: '#64748b', fontWeight: 600, display: 'block' }}>Ecosystem Level</span>
                <span style={{ fontSize: '14px', fontWeight: 700, color: '#0f172a' }}>Level {data.level} Specialist</span>
              </div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <div style={{ padding: '10px', borderRadius: '12px', backgroundColor: '#f8fafc', color: '#0D4C7A' }}>
                <Zap size={20} />
              </div>
              <div>
                <span style={{ fontSize: '12px', color: '#64748b', fontWeight: 600, display: 'block' }}>Compliance</span>
                <span style={{ fontSize: '14px', fontWeight: 700, color: '#0f172a' }}>{data.compliance}% Accurate</span>
              </div>
            </div>
          </div>

          <div style={{ marginTop: '1.5rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
              <span style={{ fontSize: '12px', fontWeight: 700, color: '#64748b' }}>Profile Completion</span>
              <span style={{ fontSize: '12px', fontWeight: 700, color: '#0D4C7A' }}>{data.completion}%</span>
            </div>
            <div style={{ height: '8px', width: '100%', backgroundColor: '#f1f5f9', borderRadius: '4px', overflow: 'hidden' }}>
              <div style={{ height: '100%', width: `${data.completion}%`, backgroundColor: '#0D4C7A', borderRadius: '4px' }} />
            </div>
          </div>
        </div>
      </div>

      {/* TWO COLUMN CONTENT */}
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '2rem' }}>
        
        {/* LEFT COLUMN */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          
          {/* ABOUT */}
          <div style={{ backgroundColor: 'white', border: '1px solid #e2e8f0', borderRadius: '24px', padding: '2rem' }}>
            <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#0f172a', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <User size={20} color="#0D4C7A" /> Professional Bio
            </h3>
            <p style={{ fontSize: '1rem', lineHeight: 1.7, color: '#334155', margin: 0 }}>{data.bio}</p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem', marginTop: '2rem', padding: '1.5rem', backgroundColor: '#f8fafc', borderRadius: '16px' }}>
              <div>
                <span style={{ fontSize: '12px', color: '#64748b', fontWeight: 600, display: 'block' }}>Experience</span>
                <span style={{ fontSize: '14px', fontWeight: 700, color: '#0f172a' }}>{data.experienceYears} Years</span>
              </div>
              <div>
                <span style={{ fontSize: '12px', color: '#64748b', fontWeight: 600, display: 'block' }}>Work Mode</span>
                <span style={{ fontSize: '14px', fontWeight: 700, color: '#0f172a' }}>{data.workType}</span>
              </div>
              <div>
                <span style={{ fontSize: '12px', color: '#64748b', fontWeight: 600, display: 'block' }}>Rate Range</span>
                <span style={{ fontSize: '14px', fontWeight: 700, color: '#0f172a' }}>{data.rateRange}</span>
              </div>
            </div>
          </div>

          {/* WORK HISTORY */}
          <div style={{ backgroundColor: 'white', border: '1px solid #e2e8f0', borderRadius: '24px', padding: '2rem' }}>
            <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#0f172a', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Briefcase size={20} color="#0D4C7A" /> Career Journey & WorkSphere Records
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
              {data.workHistory.map((work: any, i: number) => (
                <div key={i} style={{ position: 'relative', paddingLeft: '2rem', borderLeft: '2px solid #e2e8f0' }}>
                  <div style={{ position: 'absolute', left: '-9px', top: '0', width: '16px', height: '16px', borderRadius: '50%', backgroundColor: work.isWorkSphere ? '#00A878' : '#0D4C7A', border: '4px solid white' }} />
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '4px' }}>
                    <h4 style={{ fontSize: '1rem', fontWeight: 800, color: '#0f172a', margin: 0 }}>{work.role}</h4>
                    <span style={{ fontSize: '12px', color: '#64748b', fontWeight: 600 }}>{work.duration}</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem' }}>
                    <span style={{ fontSize: '14px', fontWeight: 600, color: '#334155' }}>{work.company}</span>
                    {work.isWorkSphere && (
                      <span style={{ fontSize: '11px', fontWeight: 700, color: '#00A878', backgroundColor: '#f0fdf4', padding: '2px 8px', borderRadius: '4px' }}>Verified WorkSphere Contract</span>
                    )}
                  </div>
                  <p style={{ fontSize: '14px', color: '#64748b', margin: 0, lineHeight: 1.6 }}>{work.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* PORTFOLIO */}
          <div style={{ backgroundColor: 'white', border: '1px solid #e2e8f0', borderRadius: '24px', padding: '2rem' }}>
            <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#0f172a', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Globe size={20} color="#0D4C7A" /> Creative & Technical Portfolio
            </h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' }}>
              {data.portfolio.map((project: any, i: number) => (
                <div key={i} style={{ border: '1px solid #f1f5f9', borderRadius: '16px', overflow: 'hidden', cursor: 'pointer' }}>
                  <div style={{ height: '160px', backgroundColor: '#f8fafc', backgroundImage: `url(${project.image})`, backgroundSize: 'cover', backgroundPosition: 'center' }} />
                  <div style={{ padding: '1.25rem' }}>
                    <h4 style={{ fontSize: '1rem', fontWeight: 800, color: '#0f172a', margin: '0 0 8px 0' }}>{project.title}</h4>
                    <p style={{ fontSize: '13px', color: '#64748b', margin: '0 0 12px 0', lineHeight: 1.5 }}>{project.description}</p>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '12px' }}>
                      {project.skills.map((skill: string, j: number) => (
                        <span key={j} style={{ fontSize: '10px', fontWeight: 700, backgroundColor: '#f1f5f9', color: '#475569', padding: '2px 8px', borderRadius: '4px' }}>{skill}</span>
                      ))}
                    </div>
                    <a href={project.link} style={{ fontSize: '13px', fontWeight: 700, color: '#0D4C7A', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '4px' }}>
                      View Project <ExternalLink size={14} />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          
          {/* SKILLS */}
          <div style={{ backgroundColor: 'white', border: '1px solid #e2e8f0', borderRadius: '24px', padding: '1.5rem' }}>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#0f172a', marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Award size={18} color="#0D4C7A" /> Verified Competencies
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              {data.skillCategories.map((cat: any, i: number) => (
                <div key={i}>
                  <span style={{ fontSize: '11px', fontWeight: 800, color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.05em', display: 'block', marginBottom: '8px' }}>{cat.name}</span>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    {cat.skills.map((skill: any, j: number) => (
                      <div key={j} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                          <span style={{ fontSize: '14px', fontWeight: 600, color: '#334155' }}>{skill.name}</span>
                          {skill.verified && <CheckCircle size={14} color="#00A878" />}
                        </div>
                        <span style={{ fontSize: '11px', fontWeight: 700, color: '#64748b' }}>{skill.level}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* EDUCATION */}
          <div style={{ backgroundColor: 'white', border: '1px solid #e2e8f0', borderRadius: '24px', padding: '1.5rem' }}>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#0f172a', marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <BookOpen size={18} color="#0D4C7A" /> Academic Background
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              {data.education.map((edu: any, i: number) => (
                <div key={i}>
                  <h4 style={{ fontSize: '14px', fontWeight: 800, color: '#0f172a', margin: 0 }}>{edu.degree}</h4>
                  <p style={{ fontSize: '13px', color: '#64748b', margin: '2px 0' }}>{edu.school}</p>
                  <span style={{ fontSize: '12px', color: '#94a3b8', fontWeight: 600 }}>Class of {edu.year}</span>
                </div>
              ))}
            </div>
          </div>

          {/* REPUTATION */}
          <div style={{ backgroundColor: 'white', border: '1px solid #e2e8f0', borderRadius: '24px', padding: '1.5rem' }}>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#0f172a', marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Star size={18} color="#0D4C7A" /> Ecosystem Rating
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {data.reputationDimensions.map((dim: any, i: number) => (
                <div key={i}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                    <span style={{ fontSize: '13px', fontWeight: 600, color: '#475569' }}>{dim.name}</span>
                    <span style={{ fontSize: '13px', fontWeight: 700, color: '#0D4C7A' }}>{dim.score}/5.0</span>
                  </div>
                  <div style={{ height: '4px', width: '100%', backgroundColor: '#f1f5f9', borderRadius: '2px' }}>
                    <div style={{ height: '100%', width: `${(dim.score / 5) * 100}%`, backgroundColor: '#0D4C7A', borderRadius: '2px' }} />
                  </div>
                </div>
              ))}
            </div>
            <div style={{ marginTop: '1.5rem', paddingTop: '1.5rem', borderTop: '1px solid #f1f5f9', textAlign: 'center' }}>
              <div style={{ fontSize: '2rem', fontWeight: 900, color: '#0f172a' }}>{data.totalContracts}</div>
              <div style={{ fontSize: '12px', fontWeight: 700, color: '#64748b', textTransform: 'uppercase' }}>WorkSphere Contracts Completed</div>
            </div>
          </div>

          {/* SOCIAL & VERIFICATION */}
          <div style={{ backgroundColor: 'white', border: '1px solid #e2e8f0', borderRadius: '24px', padding: '1.5rem' }}>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#0f172a', marginBottom: '1.25rem' }}>Verified Handles</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <a href={data.socials.github} style={{ display: 'flex', alignItems: 'center', gap: '10px', textDecoration: 'none', color: '#334155' }}>
                <Link2 size={20} />
                <span style={{ fontSize: '14px', fontWeight: 600 }}>github.com/{data.username}</span>
              </a>
              <a href={data.socials.linkedin} style={{ display: 'flex', alignItems: 'center', gap: '10px', textDecoration: 'none', color: '#334155' }}>
                <Globe size={20} />
                <span style={{ fontSize: '14px', fontWeight: 600 }}>linkedin.com/in/{data.username}</span>
              </a>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: '#334155' }}>
                <Calendar size={20} />
                <span style={{ fontSize: '14px', fontWeight: 600 }}>Member since {data.joinedDate}</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}