'use client';

import React, { useState, useEffect } from 'react';
import { useWorkspace } from '@/context/WorkspaceContext';
import { createClient } from '@/lib/supabase/client';
import ProfessionalProfile from '@/components/dashboard/profile/ProfessionalProfile';
import EmployerProfile from '@/components/dashboard/profile/EmployerProfile';
import OrganizationProfile from '@/components/dashboard/profile/OrganizationProfile';
import ResearcherProfile from '@/components/dashboard/profile/ResearcherProfile';
import EditProfileModal from '@/components/dashboard/profile/EditProfileModal';
import { Edit2 } from 'lucide-react';

export default function ProfilePage() {
  const { activeRole } = useWorkspace();
  const [profileData, setProfileData] = useState<any>(null);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchProfile = async () => {
      const supabase = createClient();
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        const { data: profile } = await supabase
          .from('profiles')
          .select('*')
          .eq('id', user.id)
          .single();
        if (profile) {
          setProfileData(profile);
        }
      }
      setIsLoading(false);
    };
    fetchProfile();
  }, []);

  const handleSaveProfile = async (newData: any) => {
    const res = await fetch('/api/profile/update', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ profile_data: newData })
    });
    if (res.ok) {
      const updated = await res.json();
      if (updated.profile) {
        setProfileData(updated.profile);
      }
    } else {
      alert('Failed to save profile');
    }
  };

  // MOCK DATA FOR PROFESSIONAL
  const professionalData = {
    name: "John Doe",
    headline: "Senior UX Designer & Full-Stack Architect",
    location: "San Francisco, CA (Remote)",
    availability: "Available for Projects",
    reputationScore: 94,
    level: 8,
    compliance: 99,
    completion: 85,
    bio: "I am a results-driven professional with over 8 years of experience building digital products. My expertise lies at the intersection of user experience, frontend engineering, and business strategy. I have led teams at Fortune 500 companies and helped startups scale their MVP into market-leading platforms.",
    experienceYears: 8,
    workType: "Remote / Hybrid",
    rateRange: "$120 - $180 / hr",
    username: "johndoe_ux",
    joinedDate: "October 2024",
    socials: {
      github: "https://github.com",
      linkedin: "https://linkedin.com"
    },
    skillCategories: [
      { name: "Technical Stack", skills: [
        { name: "React / Next.js", level: "Expert", verified: true },
        { name: "TypeScript", level: "Expert", verified: true },
        { name: "Node.js / GraphQL", level: "Intermediate", verified: true }
      ]},
      { name: "Soft Skills", skills: [
        { name: "Team Leadership", level: "Expert", verified: false },
        { name: "Problem Solving", level: "Expert", verified: false }
      ]}
    ],
    workHistory: [
      { role: "Lead UI Architect", company: "Meta Platforms", duration: "2021 - Present", description: "Spearheaded the development of internal design systems and high-performance React components used across the enterprise ecosystem.", isWorkSphere: false },
      { role: "Senior Full-Stack Developer", company: "AgileFlow", duration: "2024 - 2024", description: "Successfully completed the 'Infrastructure Migration' contract on WorkSphere. Optimized database queries and improved load times by 40%.", isWorkSphere: true }
    ],
    portfolio: [
      { title: "E-Commerce Reimagined", description: "A high-performance storefront with real-time inventory management and custom checkout flow.", skills: ["Next.js", "Tailwind", "Stripe"], link: "#", image: "https://images.unsplash.com/photo-1557821552-17105176677c?auto=format&fit=crop&q=80&w=800" },
      { title: "AI Analytics Dashboard", description: "Visualizing complex datasets for SaaS companies using D3.js and automated insight generation.", skills: ["Python", "D3.js", "React"], link: "#", image: "https://images.unsplash.com/photo-1551288049-bbda38a10ad5?auto=format&fit=crop&q=80&w=800" }
    ],
    education: [
      { degree: "B.Sc. Computer Science", school: "Stanford University", year: "2016" }
    ],
    reputationDimensions: [
      { name: "Skill Accuracy", score: 4.9 },
      { name: "Communication", score: 5.0 },
      { name: "Timeliness", score: 4.7 },
      { name: "Problem Solving", score: 4.8 },
      { name: "Value for Money", score: 4.9 }
    ],
    totalContracts: 14
  };

  // MOCK DATA FOR EMPLOYER
  const employerData = {
    companyName: "GlobalTech Solutions",
    tagline: "Empowering Global Infrastructure with Modern Engineering",
    location: "Austin, Texas",
    size: "500 - 1000 Employees",
    foundedYear: "2012",
    employerScore: 92,
    description: "GlobalTech is a leading provider of enterprise-grade cloud solutions and infrastructure services. We focus on delivering robust, scalable systems that power the next generation of digital transformation for our clients worldwide.",
    mission: "To bridge the gap between complex engineering challenges and seamless digital experiences.",
    totalJobsPosted: 48,
    totalHires: 124,
    avgTimeToHire: "14 days",
    activeJobs: [
      { title: "Senior Cloud Engineer", type: "Full-Time", location: "Remote" },
      { title: "Product Marketing Lead", type: "Contract", location: "Austin, TX" }
    ],
    paymentScore: 4.9,
    communicationScore: 4.7,
    fairnessScore: 4.8,
    transparencyScore: 5.0,
    ethicsScore: 4.9,
    team: [
      { name: "Sarah Williams", role: "Head of Talent" },
      { name: "David Chen", role: "Technical Recruiter" }
    ]
  };

  // MOCK DATA FOR ORGANIZATION
  const organizationData = {
    orgName: "United Digital Frontier",
    bannerImage: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=1200",
    type: "Corporate Hub",
    size: "5,000+",
    location: "New York City, NY",
    website: "udfront.org",
    impactScore: 96,
    description: "The United Digital Frontier is an institutional presence dedicated to global technological equity and digital innovation. We manage large-scale infrastructure projects across four continents, focusing on sustainable tech development and educational outreach.",
    mission: "Driving global progress through unified digital standards.",
    vision: "A world where technology serves humanity without borders.",
    totalHires: 842,
    departments: [
      { name: "Global Infrastructure", openings: 14 },
      { name: "AI Research & Ethics", openings: 8 },
      { name: "Cybersecurity Compliance", openings: 22 }
    ],
    notableProjects: [
      { title: "Pan-African Connectivity Initiative", description: "Deploying high-speed satellite internet across rural regions in 12 countries.", outcome: "1.2M people connected" },
      { title: "Digital ID Security Standard", description: "Implementing decentralized identity protocols for cross-border professional mobility.", outcome: "Adopted by 15 EU partners" }
    ],
    reputation: [
      { name: "Payment Reliability", score: 5.0 },
      { name: "Project Scope Clarity", score: 4.9 },
      { name: "Professional Growth", score: 4.8 }
    ],
    team: [
      { name: "Dr. Elena Vance", role: "Chief Innovation Officer" },
      { name: "Marcus Stone", role: "VP of Global Talent" }
    ]
  };

  // MOCK DATA FOR RESEARCHER
  const researcherData = {
    name: "Dr. Aris Thorne",
    title: "Assistant Professor",
    institution: "MIT Media Lab",
    department: "Human-Computer Interaction",
    location: "Cambridge, MA",
    orcid: "0000-0002-1825-0097",
    reputationScore: 98,
    openToCollaboration: true,
    bio: "My research focuses on the intersection of blockchain-based reputation systems and digital labor markets. I investigate how cryptographic proofs can verify professional skills in anonymous settings without compromising user privacy. Currently leading the 'Ecosystem Trust' project at MIT.",
    interests: ["Blockchain Ethics", "Digital Labor", "HCI", "Reputation Algorithims"],
    projects: [
      { title: "Proof of Competence Protocol", status: "Active", description: "Developing a decentralized protocol for peer-verified skill certifications.", collaborators: "6 Global Labs", funding: "NSF Grant #821" },
      { title: "Freelance Wage Volatility Study", status: "Completed", description: "Analysis of 10M data points from WorkSphere to understand market fluctuations.", collaborators: "Stanford Econ", funding: "Private Endowment" }
    ],
    publications: [
      { title: "Trustless Identity in the Gig Economy", journal: "Nature Communications", year: "2024", doi: "10.1038/s41586-024", citations: 124 },
      { title: "HCI Patterns for Remote Collaboration", journal: "ACM CHI Conference", year: "2023", doi: "10.1145/3544548", citations: 218 }
    ],
    methods: ["Quantitative Analysis", "Grounded Theory", "Mixed Methods"],
    tools: ["Python", "R", "Solidity", "Atlas.ti", "LaTeX"],
    education: [
      { degree: "Ph.D. Computer Science", institution: "Oxford University", year: "2019", field: "Cybernetics" }
    ],
    collabPrefs: ["Co-authoring Opportunities", "Data Analysis Partnership", "PhD Supervision"],
    awards: [
      { name: "Top 30 Under 30 in Science", issuer: "Forbes", year: "2023" },
      { name: "Outstanding Achievement Award", issuer: "ACM", year: "2022" }
    ]
  };

  if (isLoading) {
    return <div style={{ padding: '3rem 2rem', textAlign: 'center' }}>Loading profile...</div>;
  }

  // Merge database data with mock data (db takes precedence for profile_data and specific metrics)
  const userProfileData = profileData?.profile_data || {};
  
  const mergedProfessionalData = { ...professionalData, ...userProfileData, 
    level: profileData?.level || professionalData.level,
    compliance: profileData?.compliance || professionalData.compliance
  };
  
  const mergedEmployerData = { ...employerData, ...userProfileData,
    employerScore: profileData?.ecosystem_score || employerData.employerScore,
  };
  
  const mergedOrganizationData = { ...organizationData, ...userProfileData,
    impactScore: profileData?.ecosystem_score || organizationData.impactScore,
  };
  
  const mergedResearcherData = { ...researcherData, ...userProfileData,
    reputationScore: profileData?.ecosystem_score || researcherData.reputationScore,
  };

  const renderProfileByRole = () => {
    switch (activeRole) {
      case 'employer':
        return <EmployerProfile data={mergedEmployerData} />;
      case 'organization':
        return <OrganizationProfile data={mergedOrganizationData} />;
      case 'researcher':
        return <ResearcherProfile data={mergedResearcherData} />;
      case 'professional':
      default:
        return <ProfessionalProfile data={mergedProfessionalData} />;
    }
  };

  const getCurrentDataForRole = () => {
    switch (activeRole) {
      case 'employer': return mergedEmployerData;
      case 'organization': return mergedOrganizationData;
      case 'researcher': return mergedResearcherData;
      case 'professional':
      default: return mergedProfessionalData;
    }
  };

  return (
    <div style={{ padding: '3rem 2rem', backgroundColor: '#fcfbfa', minHeight: '100vh' }}>
      <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
        
        {/* Navigation Breadcrumb / Context */}
        <div style={{ marginBottom: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <h1 style={{ fontSize: '1.75rem', fontWeight: 900, color: '#0f172a', margin: 0 }}>
              Account Profile
            </h1>
            <p style={{ fontSize: '14px', color: '#64748b', marginTop: '4px' }}>
              Manage how your {activeRole} identity is presented to the WorkSphere ecosystem.
            </p>
          </div>
          
          <button 
            onClick={() => setIsEditModalOpen(true)}
            style={{ 
              display: 'flex', alignItems: 'center', gap: '8px', 
              padding: '10px 20px', backgroundColor: 'white', color: '#0f172a', 
              border: '1px solid #e2e8f0', borderRadius: '12px', 
              fontWeight: 700, cursor: 'pointer', boxShadow: '0 2px 4px rgba(0,0,0,0.02)'
            }}
          >
            <Edit2 size={16} /> Edit Profile
          </button>
        </div>

        {renderProfileByRole()}

        <EditProfileModal 
          isOpen={isEditModalOpen} 
          onClose={() => setIsEditModalOpen(false)} 
          currentData={getCurrentDataForRole()}
          role={activeRole}
          onSave={handleSaveProfile}
        />

      </div>
    </div>
  );
}
