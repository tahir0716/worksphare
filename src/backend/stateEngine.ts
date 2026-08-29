// Shared Simulation Backend Infrastructure
export interface ProfileProgression {
  currentLevel: number;             // Base 1, Max 10
  monthsAtCurrentLevel: number;     // Must be >= 6 to trigger evaluation eligibility
  historicalRating: number;         // Out of 5.0 (Review base + interview validation)
  onTimeCompletionPercentage: number;// Must be >= 98%
  projectsCompletedInPeriod: number;// Must be >= 50 within the current 6-month evaluation run
}

export interface InteractiveFeedPost {
  id: string;
  authorId: string;
  authorName: string;
  authorRole: 'professional' | 'researcher';
  authorLevel: number;
  contentBody: string;
  attachedImageUrl?: string;
  specializationTag: string;
  timestamp: string;
}

export interface MarketListingPost {
  id: string;
  clientId: string;
  clientName: string;
  clientTrustTier: string;
  type: 'job' | 'project';
  title: string;
  description: string;
  specializationRequired: string;
  experienceLevelRequired?: string; // Entry, Mid, Senior (For Employers)
  budgetDisplay: string;
  attachedImageUrl?: string;
}

// Global In-Memory Registries Managed Natively by the App Container
export let applicationListings: MarketListingPost[] = [
  { id: 'lst_1', clientId: 'client_1', clientName: 'CloudScale AI', clientTrustTier: 'Verified', type: 'job', title: 'Senior Full-Stack Developer', description: '', specializationRequired: 'Engineering', budgetDisplay: '$120,000 - $160,000' },
  { id: 'lst_2', clientId: 'client_2', clientName: 'Boutique Brand', clientTrustTier: 'Verified', type: 'project', title: 'Next.js App Optimization Task', description: '', specializationRequired: 'Engineering', budgetDisplay: '$3,500' },
  { id: 'lst_3', clientId: 'client_3', clientName: 'DeFi protocol', clientTrustTier: 'Verified', type: 'project', title: 'Blockchain Security Audit', description: '', specializationRequired: 'Security', budgetDisplay: '$5,000' }
];

export let communityFeedRegistry: InteractiveFeedPost[] = [];
export let activeMarketplaceRegistry: MarketListingPost[] = [];

export const addNewFeedPost = (post: Omit<InteractiveFeedPost, 'id' | 'timestamp'>) => {
  const newRecord = { ...post, id: `feed_${Date.now()}`, timestamp: 'Just Now' };
  communityFeedRegistry.unshift(newRecord);
  return newRecord;
};

export const addNewMarketplaceListing = (listing: Omit<MarketListingPost, 'id'>) => {
  const newRecord = { ...listing, id: `list_${Date.now()}` };
  activeMarketplaceRegistry.unshift(newRecord);
  return newRecord;
};

export interface Proposal {
  id: string;
  listingId: string;
  candidateName: string;
  profileReputationScore: number;
  stakedBPs: number;
  progression: ProfileProgression;
}

const defaultProgression: ProfileProgression = {
  currentLevel: 1,
  monthsAtCurrentLevel: 2,
  historicalRating: 4.9,
  onTimeCompletionPercentage: 100,
  projectsCompletedInPeriod: 12
};

export let activeProposals: Proposal[] = [
  { 
    id: 'p1', 
    listingId: 'lst_1', 
    candidateName: 'John Doe', 
    profileReputationScore: 9.8, 
    stakedBPs: 10,
    progression: { ...defaultProgression, currentLevel: 3, monthsAtCurrentLevel: 7, projectsCompletedInPeriod: 52 }
  },
  { 
    id: 'p2', 
    listingId: 'lst_1', 
    candidateName: 'Sarah Chen', 
    profileReputationScore: 9.5, 
    stakedBPs: 40,
    progression: { ...defaultProgression, currentLevel: 5, monthsAtCurrentLevel: 4 }
  },
  { 
    id: 'p3', 
    listingId: 'lst_1', 
    candidateName: 'Marcus Aurelius', 
    profileReputationScore: 8.9, 
    stakedBPs: 100,
    progression: { ...defaultProgression, currentLevel: 2, monthsAtCurrentLevel: 1 }
  }
];

export let userBalances: Record<string, number> = {
  'user_professional_1': 2000 // Default allocation
};

/**
 * Enhanced Level-Weighted Progression Logic
 * Verifies 6-month KPIs and increments tier up to Max Level 10
 */
export const evaluateAccountLevelUpgrade = (progression: ProfileProgression): ProfileProgression => {
  if (
    progression.currentLevel < 10 &&
    progression.monthsAtCurrentLevel >= 6 &&
    progression.historicalRating >= 4.8 &&
    progression.onTimeCompletionPercentage >= 98 &&
    progression.projectsCompletedInPeriod >= 50
  ) {
    return {
      ...progression,
      currentLevel: progression.currentLevel + 1,
      monthsAtCurrentLevel: 0,         // Reset time clock frame for the next tier tiering layer
      projectsCompletedInPeriod: 0     // Flush window metrics tracker
    };
  }
  return progression;
};

/**
 * Refactored Bidding Score (BS) Formula Engine (Max 100 Points)
 * Base Profile score accounts for up to 80 points, factoring in Account Level.
 * Real-time proportional bidding pool accounts for the remaining 20 points.
 */
export const computeRankedProposals = (listingId: string) => {
  const matchingProposals = activeProposals.filter(p => p.listingId === listingId);
  const maximumBidInPool = Math.max(...matchingProposals.map(p => p.stakedBPs), 0);

  return matchingProposals.map(proposal => {
    // 1. Calculate Base Profile Contribution
    // Account Level multiplier scales native reputation into the 80-point workspace ceiling
    const levelWeightBonus = (proposal.progression.currentLevel / 10); 
    const baseProfileContribution = ((proposal.profileReputationScore / 10) * 80) * levelWeightBonus;

    // 2. Proportional Bid Allocation (Max 20 Points)
    let biddingBonusContribution = 0;
    if (proposal.stakedBPs >= 10 && maximumBidInPool > 0) {
      biddingBonusContribution = 20 * (proposal.stakedBPs / maximumBidInPool);
    }

    const totalCombinedScore = Math.min(100, baseProfileContribution + biddingBonusContribution);

    return {
      ...proposal,
      calculatedBiddingBonus: Number(biddingBonusContribution.toFixed(1)),
      finalWeightedScore: Number(totalCombinedScore.toFixed(1))
    };
  }).sort((a, b) => b.finalWeightedScore - a.finalWeightedScore); // High ranks float to index top
};

export const registerProposal = (proposal: Proposal) => {
  activeProposals.push(proposal);
};
