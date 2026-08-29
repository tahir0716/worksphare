import type { UserWorkspaceRole } from '@/hooks/useProfileRouter';
import type { EngagementAttachment } from '@/lib/messages/engagementAttachment';

export type Role = UserWorkspaceRole;

export type SeedMessage = {
  id: string;
  sender: 'me' | 'them' | 'system';
  text: string;
  time: string;
  status: 'sent' | 'delivered' | 'read';
  type?: 'text' | 'offer' | 'proposal' | 'file';
  fileData?: { name: string; size: string; type: string };
  proposalData?: {
    scope: string;
    timeline: string;
    budget: string;
    attachmentFile?: EngagementAttachment;
  };
  offerData?: {
    price: string;
    terms: string;
    isAccepted?: boolean;
    isRejected?: boolean;
    acceptedAt?: number;
    deliveryDeadlineMs?: number;
    attachmentFile?: EngagementAttachment;
  };
};

export type SeedConversation = {
  id: string;
  name: string;
  avatar: string;
  lastMessage: string;
  time: string;
  unread: number;
  online: boolean;
  profileId?: string;
  profileRole?: UserWorkspaceRole;
};

export type RoleChatData = {
  conversations: SeedConversation[];
  messages: Record<string, SeedMessage[]>;
  activeConvId: string;
};

export const AI_CONV_ID = 'ai-bot';

const AI_WELCOME_PROFESSIONAL = `👋 Hi! I'm WorkSphere AI, your talent assistant.

I can help you with:
• Writing winning proposals
• Bidding Points & subscriptions
• Escrow delivery timelines
• Profile optimization

How can I assist you today?`;

const AI_WELCOME_RESEARCHER = `👋 Hi! I'm WorkSphere AI, your research workspace assistant.

I can help you with:
• Data deliverable packaging
• Research proposal formatting
• Collaboration with organizations
• Analytics project scoping

How can I assist you today?`;

const AI_WELCOME_EMPLOYER = `👋 Hi! I'm WorkSphere AI, your hiring assistant.

I can help you with:
• Drafting formal escrow offers
• Reviewing talent proposals
• Dispute and deliverable policies
• Shortlisting professionals

How can I assist you today?`;

const AI_WELCOME_ORGANIZATION = `👋 Hi! I'm WorkSphere AI, your organization assistant.

I can help you with:
• Team hiring pipelines
• Multi-seat escrow contracts
• Vendor & researcher coordination
• Admin billing workflows

How can I assist you today?`;

export const ROLE_CHAT_SEED: Record<Role, RoleChatData> = {
  professional: {
    activeConvId: 'prof-sarah',
    conversations: [
      { id: AI_CONV_ID, name: 'WorkSphere AI', avatar: 'AI', lastMessage: 'Ask me anything about proposals & escrow!', time: 'Now', unread: 1, online: true },
      { id: 'prof-sarah', name: 'Sarah Miller', avatar: 'SM', lastMessage: 'Formal offer sent — $3,500 escrow', time: '10:35 AM', unread: 2, online: true, profileId: 'sarah-miller', profileRole: 'employer' },
      { id: 'prof-david', name: 'David Chen', avatar: 'DC', lastMessage: 'Invoice for branding milestone?', time: 'Yesterday', unread: 0, online: false, profileId: 'david-chen', profileRole: 'employer' },
      { id: 'prof-lisa', name: 'Lisa Park', avatar: 'LP', lastMessage: 'Love your portfolio case studies.', time: 'Tuesday', unread: 1, online: true, profileId: 'lisa-park', profileRole: 'employer' },
    ],
    messages: {
      [AI_CONV_ID]: [{ id: 'ai-welcome', sender: 'them', text: AI_WELCOME_PROFESSIONAL, time: 'Now', status: 'read' }],
      'prof-sarah': [
        {
          id: 'proposal-demo-1',
          sender: 'me',
          text: 'PROPOSAL: $3,200',
          time: '10:10 AM',
          status: 'read',
          type: 'proposal',
          proposalData: {
            budget: '$3,200',
            scope: 'FinTech UX/UI design — user flows, wireframes, and polished mobile screens.',
            timeline: '2 weeks',
            attachmentFile: {
              name: 'fintech_ux_proposal.pdf',
              size: '1.8 MB',
              type: 'application/pdf',
              title: 'FinTech UX Proposal — Full Scope',
              sections: [
                { heading: 'Deliverables', body: 'User journey maps, 18 wireframes, 12 hi-fi mobile screens, clickable Figma prototype.' },
                { heading: 'Milestones', body: 'Week 1: Discovery + wireframes\nWeek 2: Visual design + handoff documentation' },
                { heading: 'Assumptions', body: 'Client provides brand guidelines and access to 3 stakeholder interviews.' },
              ],
            },
          },
        },
        { id: '1', sender: 'them', text: 'Hi! I reviewed your proposal for the Boutique UI project.', time: '10:15 AM', status: 'read' },
        { id: '2', sender: 'me', text: 'Thanks Sarah — happy to align on scope and timeline.', time: '10:20 AM', status: 'read' },
        { id: '3', sender: 'them', text: 'Your FinTech case studies stood out. Ready to move forward?', time: '10:25 AM', status: 'read' },
        {
          id: 'offer-demo-1',
          sender: 'them',
          text: 'FORMAL OFFER: $3,500',
          time: '10:35 AM',
          status: 'read',
          type: 'offer',
          offerData: {
            price: '$3,500',
            terms: 'Boutique UI Strategy — 2-week delivery, Figma prototypes + design system documentation.',
            attachmentFile: {
              name: 'boutique_ui_escrow_offer.pdf',
              size: '940 KB',
              type: 'application/pdf',
              title: 'Formal Offer — Boutique UI Strategy',
              sections: [
                { heading: 'Escrow Terms', body: '$3,500 held in WorkSphere escrow until deliverables are accepted or a dispute is resolved.' },
                { heading: 'Scope', body: 'Figma prototypes, responsive UI kit, and documented design system for boutique FinTech onboarding.' },
                { heading: 'Timeline', body: '14 calendar days from acceptance with mid-point review on day 7.' },
              ],
            },
          },
        },
      ],
      'prof-david': [
        { id: '1', sender: 'them', text: 'Can you send the final invoice for the logo refresh phase?', time: 'Yesterday', status: 'read' },
        { id: '2', sender: 'me', text: 'Almost done — reconciling hours against the milestone sheet now.', time: 'Yesterday', status: 'read' },
      ],
      'prof-lisa': [
        { id: '1', sender: 'them', text: 'Love your portfolio case studies. Do you take SaaS dashboard work?', time: 'Tuesday', status: 'read' },
        { id: '2', sender: 'me', text: 'Yes — especially analytics-heavy admin panels.', time: 'Tuesday', status: 'read' },
      ],
    },
  },

  researcher: {
    activeConvId: 'res-nina',
    conversations: [
      { id: AI_CONV_ID, name: 'WorkSphere AI', avatar: 'AI', lastMessage: 'Research deliverable tips', time: 'Now', unread: 0, online: true },
      { id: 'res-nina', name: 'Dr. Nina Patel', avatar: 'NP', lastMessage: 'Need cleaned dataset by Friday', time: '11:00 AM', unread: 1, online: true, profileId: 'nina-patel', profileRole: 'organization' },
      { id: 'res-globaltech', name: 'GlobalTech Labs', avatar: 'GT', lastMessage: 'Formal offer: $4,800', time: 'Yesterday', unread: 2, online: true, profileId: 'globaltech-labs', profileRole: 'employer' },
      { id: 'res-james', name: 'James Ortiz', avatar: 'JO', lastMessage: 'Shared survey instrument draft', time: 'Monday', unread: 0, online: false, profileId: 'james-ortiz', profileRole: 'employer' },
    ],
    messages: {
      [AI_CONV_ID]: [{ id: 'ai-welcome', sender: 'them', text: AI_WELCOME_RESEARCHER, time: 'Now', status: 'read' }],
      'res-nina': [
        { id: '1', sender: 'them', text: 'We need a cleaned respondent dataset with anonymization notes.', time: '10:40 AM', status: 'read' },
        { id: '2', sender: 'me', text: 'I can deliver CSV + codebook. Any preferred statistical software?', time: '10:50 AM', status: 'read' },
        { id: '3', sender: 'them', text: 'SPSS and R exports please. Need cleaned dataset by Friday.', time: '11:00 AM', status: 'read' },
      ],
      'res-globaltech': [
        {
          id: 'proposal-res-1',
          sender: 'me',
          text: 'PROPOSAL: $4,500',
          time: '2 days ago',
          status: 'read',
          type: 'proposal',
          proposalData: {
            budget: '$4,500',
            scope: 'Market segmentation analysis — survey design, clustering, executive summary deck.',
            timeline: '3 weeks',
          },
        },
        { id: '1', sender: 'them', text: 'Strong methodology section. Sending a formal offer.', time: 'Yesterday', status: 'read' },
        {
          id: 'offer-res-1',
          sender: 'them',
          text: 'FORMAL OFFER: $4,800',
          time: 'Yesterday',
          status: 'read',
          type: 'offer',
          offerData: {
            price: '$4,800',
            terms: 'Segmentation study — 3-week delivery, survey ops + clustering report + exec deck.',
          },
        },
      ],
      'res-james': [
        { id: '1', sender: 'them', text: 'Shared survey instrument draft — please review skip logic.', time: 'Monday', status: 'read' },
        { id: '2', sender: 'me', text: 'Reviewed — two branching issues on Q14. Sending markup.', time: 'Monday', status: 'read' },
      ],
    },
  },

  employer: {
    activeConvId: 'emp-alex',
    conversations: [
      { id: AI_CONV_ID, name: 'WorkSphere AI', avatar: 'AI', lastMessage: 'Tips for formal offers', time: 'Now', unread: 0, online: true },
      { id: 'emp-alex', name: 'Alex Thompson', avatar: 'AT', lastMessage: 'Reviewing proposal scope', time: '9:45 AM', unread: 1, online: true, profileId: 'alex-thompson', profileRole: 'professional' },
      { id: 'emp-marcus', name: 'Marcus Reed', avatar: 'MR', lastMessage: 'Deliverables uploaded (.zip)', time: 'Yesterday', unread: 0, online: true, profileId: 'marcus-reed', profileRole: 'professional' },
      { id: 'emp-sophia', name: 'Sophia Grant', avatar: 'SG', lastMessage: 'Declined — budget mismatch', time: 'Last week', unread: 0, online: false, profileId: 'sophia-grant', profileRole: 'professional' },
    ],
    messages: {
      [AI_CONV_ID]: [{ id: 'ai-welcome', sender: 'them', text: AI_WELCOME_EMPLOYER, time: 'Now', status: 'read' }],
      'emp-alex': [
        { id: '1', sender: 'me', text: "Alex — we're hiring for a mobile UX sprint. Interested?", time: '9:00 AM', status: 'read' },
        {
          id: 'proposal-emp-alex',
          sender: 'them',
          text: 'PROPOSAL: $2,900',
          time: '9:30 AM',
          status: 'read',
          type: 'proposal',
          proposalData: {
            budget: '$2,900',
            scope: 'Mobile UX audit + 12 revised screens with interaction notes.',
            timeline: '10 days',
            attachmentFile: {
              name: 'alex_mobile_ux_proposal.pdf',
              size: '2.1 MB',
              type: 'application/pdf',
              title: 'Mobile UX Sprint Proposal',
              sections: [
                { heading: 'Audit Coverage', body: 'Heuristic review across onboarding, payments, and settings flows with severity scoring.' },
                { heading: 'Revised Screens', body: '12 high-priority screens redesigned with annotated interaction notes and dev handoff specs.' },
                { heading: 'Schedule', body: '10 business days: Days 1-3 audit, Days 4-9 redesign, Day 10 delivery walkthrough.' },
              ],
            },
          },
        },
        { id: '2', sender: 'me', text: 'Proposal received — reviewing scope. Will send formal offer if aligned.', time: '9:45 AM', status: 'read' },
      ],
      'emp-marcus': [
        { id: '1', sender: 'me', text: 'Marcus — escrow contract is active. Please upload final assets.', time: '2 days ago', status: 'read' },
        {
          id: 'offer-emp-marcus',
          sender: 'me',
          text: 'FORMAL OFFER: $2,200',
          time: '2 days ago',
          status: 'read',
          type: 'offer',
          offerData: {
            price: '$2,200',
            terms: 'Brand identity package — 10-day delivery, logo suite + social templates.',
            isAccepted: true,
            acceptedAt: Date.now() - 3 * 24 * 60 * 60 * 1000,
            deliveryDeadlineMs: 10 * 24 * 60 * 60 * 1000,
            attachmentFile: {
              name: 'brand_identity_escrow_offer.pdf',
              size: '780 KB',
              type: 'application/pdf',
              title: 'Formal Offer — Brand Identity Package',
              sections: [
                { heading: 'Deliverables', body: 'Primary logo, alternate marks, color system, typography, and social template kit.' },
                { heading: 'Acceptance Criteria', body: 'All assets delivered as editable source files plus export package in .zip format.' },
                { heading: 'Dispute Policy', body: 'Employer may raise a dispute if deliverables do not match the attached scope document.' },
              ],
            },
          },
        },
        { id: '2', sender: 'them', text: 'Accepted — starting deliverables now.', time: '2 days ago', status: 'read' },
        {
          id: '3',
          sender: 'them',
          text: 'Submitted deliverables: marcus_brand_final.zip (18.2 MB)',
          time: 'Yesterday',
          status: 'read',
          type: 'file',
          fileData: { name: 'marcus_brand_final.zip', size: '18.2 MB', type: 'application/zip' },
        },
      ],
      'emp-sophia': [
        { id: '1', sender: 'them', text: 'Thanks for considering me — rate is below my floor.', time: 'Last week', status: 'read' },
        {
          id: 'offer-sophia',
          sender: 'me',
          text: 'FORMAL OFFER: $1,500',
          time: 'Last week',
          status: 'read',
          type: 'offer',
          offerData: {
            price: '$1,500',
            terms: 'Landing page copy — 5-day turnaround.',
            isRejected: true,
          },
        },
      ],
    },
  },

  organization: {
    activeConvId: 'org-alex',
    conversations: [
      { id: AI_CONV_ID, name: 'WorkSphere AI', avatar: 'AI', lastMessage: 'Team escrow guidance', time: 'Now', unread: 0, online: true },
      { id: 'org-alex', name: 'Alex Thompson', avatar: 'AT', lastMessage: 'Onboarding docs attached', time: '1:15 PM', unread: 0, online: true, profileId: 'alex-thompson', profileRole: 'professional' },
      { id: 'org-nina', name: 'Dr. Nina Patel', avatar: 'NP', lastMessage: 'Research SOW draft ready', time: 'Today', unread: 1, online: true, profileId: 'nina-patel', profileRole: 'researcher' },
      { id: 'org-vendor', name: 'CloudServe Inc.', avatar: 'CS', lastMessage: 'MSA renewal discussion', time: 'Wednesday', unread: 0, online: false, profileId: 'cloudserve', profileRole: 'employer' },
    ],
    messages: {
      [AI_CONV_ID]: [{ id: 'ai-welcome', sender: 'them', text: AI_WELCOME_ORGANIZATION, time: 'Now', status: 'read' }],
      'org-alex': [
        { id: '1', sender: 'me', text: 'Welcome to the product squad — sending onboarding checklist.', time: '1:00 PM', status: 'read' },
        {
          id: 'offer-org-alex',
          sender: 'me',
          text: 'FORMAL OFFER: $5,200',
          time: '1:05 PM',
          status: 'read',
          type: 'offer',
          offerData: {
            price: '$5,200',
            terms: 'Product design retainer — 4-week engagement, design system + sprint support.',
            isAccepted: true,
            acceptedAt: Date.now() - 24 * 60 * 60 * 1000,
            deliveryDeadlineMs: 28 * 24 * 60 * 60 * 1000,
          },
        },
        { id: '2', sender: 'them', text: 'Accepted. Onboarding docs attached — ready for sprint 1.', time: '1:15 PM', status: 'read' },
      ],
      'org-nina': [
        { id: '1', sender: 'them', text: 'Research SOW draft ready for your compliance review.', time: 'Today', status: 'read' },
        { id: '2', sender: 'me', text: 'Please add IRB reference numbers to section 3.', time: 'Today', status: 'read' },
      ],
      'org-vendor': [
        { id: '1', sender: 'them', text: 'Following up on MSA renewal for cloud infrastructure.', time: 'Wednesday', status: 'read' },
        { id: '2', sender: 'me', text: 'Legal is reviewing — expect feedback end of week.', time: 'Wednesday', status: 'read' },
      ],
    },
  },
};

export function cloneRoleChatData(data: RoleChatData): RoleChatData {
  return {
    activeConvId: data.activeConvId,
    conversations: data.conversations.map((c) => ({ ...c })),
    messages: Object.fromEntries(
      Object.entries(data.messages).map(([key, msgs]) => [key, msgs.map((m) => ({ ...m, offerData: m.offerData ? { ...m.offerData } : undefined, proposalData: m.proposalData ? { ...m.proposalData } : undefined, fileData: m.fileData ? { ...m.fileData } : undefined }))])
    ),
  };
}

export function createInitialChatByRole(): Record<Role, RoleChatData> {
  return {
    professional: cloneRoleChatData(ROLE_CHAT_SEED.professional),
    researcher: cloneRoleChatData(ROLE_CHAT_SEED.researcher),
    employer: cloneRoleChatData(ROLE_CHAT_SEED.employer),
    organization: cloneRoleChatData(ROLE_CHAT_SEED.organization),
  };
}
