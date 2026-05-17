'use client';

import React from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { 
  User, MapPin, Briefcase, Award, CheckCircle, 
  ExternalLink, Link2, Globe, Star, 
  Calendar, BookOpen, Layers, Zap, ShieldCheck,
  MessageSquare, FileText
} from 'lucide-react';
import ProfessionalProfile from '@/components/dashboard/profile/ProfessionalProfile';
import EmployerProfile from '@/components/dashboard/profile/EmployerProfile';
import OrganizationProfile from '@/components/dashboard/profile/OrganizationProfile';
import ResearcherProfile from '@/components/dashboard/profile/ResearcherProfile';
import Navbar from '@/components/Navbar';

export default function PublicProfilePage() {
  const params = useParams();
  const username = params.username as string;

  // MOCK LOOKUP: In a real app, you would fetch user by username from Supabase
  let role = 'professional';
  if (username.toLowerCase().includes('tech') || username.toLowerCase().includes('corp')) role = 'employer';
  else if (username.toLowerCase().includes('front') || username.toLowerCase().includes('global') || username.toLowerCase().includes('united')) role = 'organization';
  else if (username.toLowerCase().includes('dr') || username.toLowerCase().includes('research') || username.toLowerCase().includes('prof')) role = 'researcher';

  // MOCK DATA GENERATOR
  const getMockData = (userRole: string) => {
    switch (userRole) {
      case 'employer':
        return {
          companyName: username.charAt(0).toUpperCase() + username.slice(1),
          tagline: "Leading the future of ecosystem infrastructure.",
          location: "Austin, Texas",
          size: "500 - 1000 Employees",
          foundedYear: "2012",
          employerScore: 92,
          description: "A major player in the WorkSphere ecosystem, dedicated to hiring top-tier talent for high-impact projects.",
          mission: "Empowering the global workforce through strategic technology partnerships.",
          totalJobsPosted: 48,
          totalHires: 124,
          avgTimeToHire: "14 days",
          activeJobs: [{ title: "Senior Cloud Engineer", type: "Full-Time", location: "Remote" }],
          paymentScore: 4.9,
          communicationScore: 4.7,
          fairnessScore: 4.8,
          transparencyScore: 5.0,
          ethicsScore: 4.9,
          team: [{ name: "Sarah Williams", role: "Head of Talent" }]
        };
      case 'organization':
        return {
          orgName: username.charAt(0).toUpperCase() + username.slice(1).replace('-', ' '),
          bannerImage: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=1200",
          type: "Institutional Presence",
          size: "5,000+",
          location: "New York City, NY",
          website: `${username}.org`,
          impactScore: 96,
          description: "An institutional hub focused on global technological equity and digital innovation through WorkSphere contracts.",
          mission: "Driving global progress through unified digital standards.",
          vision: "A world where technology serves humanity without borders.",
          totalHires: 842,
          departments: [{ name: "Global Infrastructure", openings: 14 }],
          notableProjects: [{ title: "Digital ID Security Standard", description: "Implementing decentralized identity protocols.", outcome: "Adopted by 15 EU partners" }],
          reputation: [{ name: "Payment Reliability", score: 5.0 }, { name: "Project Scope Clarity", score: 4.9 }],
          team: [{ name: "Dr. Elena Vance", role: "Chief Innovation Officer" }]
        };
      case 'researcher':
        return {
          name: username.replace('_', ' ').replace('-', ' '),
          title: "Dr.",
          institution: "MIT Media Lab",
          department: "Human-Computer Interaction",
          location: "Cambridge, MA",
          orcid: "0000-0002-1825-0097",
          reputationScore: 98,
          openToCollaboration: true,
          bio: "Researcher specializing in decentralized reputation systems and digital labor markets.",
          interests: ["Blockchain Ethics", "Digital Labor", "Reputation Algorithims"],
          projects: [{ title: "Proof of Competence Protocol", status: "Active", description: "Decentralized protocol for skill verification.", collaborators: "6 Global Labs", funding: "NSF Grant" }],
          publications: [{ title: "Trustless Identity in the Gig Economy", journal: "Nature Communications", year: "2024", doi: "10.1038/s41586", citations: 124 }],
          methods: ["Quantitative Analysis"],
          tools: ["Python", "R", "Solidity"],
          education: [{ degree: "Ph.D. Computer Science", institution: "Oxford University", year: "2019", field: "Cybernetics" }],
          collabPrefs: ["Co-authoring Opportunities", "PhD Supervision"],
          awards: [{ name: "Top 30 Under 30", issuer: "Forbes", year: "2023" }]
        };
      default:
        return {
          name: username.replace('_', ' ').replace('-', ' '),
          headline: "Verified WorkSphere Specialist",
          location: "London, UK",
          availability: "Available for Hire",
          reputationScore: 94,
          level: 8,
          compliance: 99,
          completion: 100,
          bio: "Experienced professional with a proven track record on WorkSphere. Specializing in high-performance digital architectures.",
          experienceYears: 5,
          workType: "Remote",
          rateRange: "$80 - $150 / hr",
          username: username,
          joinedDate: "January 2024",
          socials: { github: "#", linkedin: "#" },
          skillCategories: [{ name: "Core Competencies", skills: [{ name: "Full-Stack Development", level: "Expert", verified: true }] }],
          workHistory: [{ role: "Specialist", company: "Ecosystem Partner", duration: "2024 - Present", description: "Strategic execution of WorkSphere contracts.", isWorkSphere: true }],
          portfolio: [{ title: "Platform Contribution", description: "Successfully delivered high-impact ecosystem projects.", skills: ["Next.js", "Supabase"], link: "#", image: "https://images.unsplash.com/photo-1551288049-bbda38a10ad5" }],
          education: [{ degree: "B.Sc.", school: "University of Tech", year: "2020" }],
          reputationDimensions: [{ name: "Skill Accuracy", score: 4.9 }, { name: "Communication", score: 5.0 }],
          totalContracts: 12
        };
    }
  };

  const data = getMockData(role);

  return (
    <main>
      <Navbar />
      <div style={{ padding: '4rem 2rem', backgroundColor: '#fcfbfa', minHeight: '100vh' }}>
        <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
          
          {/* PUBLIC PROFILE HEADER */}
          <div style={{ marginBottom: '3rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <h1 style={{ fontSize: '2rem', fontWeight: 900, color: '#0f172a', margin: 0 }}>
                Ecosystem Record
              </h1>
              <p style={{ fontSize: '16px', color: '#64748b', marginTop: '6px' }}>
                Verified profile and performance history for <strong>{username}</strong>.
              </p>
            </div>
            <div style={{ display: 'flex', gap: '1rem' }}>
              {(role === 'professional' || role === 'researcher') && (
                <Link href="/dashboard/messages" style={{ backgroundColor: 'white', border: '1px solid #e2e8f0', padding: '12px 24px', borderRadius: '12px', fontWeight: 700, color: '#0f172a', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <FileText size={18} /> Request Official CV
                </Link>
              )}
              <Link href="/dashboard/messages" style={{ backgroundColor: '#0D4C7A', color: 'white', padding: '12px 24px', borderRadius: '12px', border: 'none', fontWeight: 700, textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <MessageSquare size={18} /> {role === 'employer' || role === 'organization' ? 'View Job Openings' : 'Make Offer / Proposal'}
              </Link>
            </div>
          </div>

          {/* DETAILED CONTENT */}
          {role === 'employer' && <EmployerProfile data={data} />}
          {role === 'organization' && <OrganizationProfile data={data} />}
          {role === 'researcher' && <ResearcherProfile data={data} />}
          {role === 'professional' && <ProfessionalProfile data={data} />}

        </div>
      </div>
    </main>
  );
}