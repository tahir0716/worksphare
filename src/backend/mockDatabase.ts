// Persistent State Engine Infrastructure Simulation
export interface ProposalRecord {
  id: string;
  projectId: string;
  professionalName: string;
  profileReputation: number; // Native profile rating out of 10 (Max 80 points weight)
  bidAmount: number;         // Amount of BPs staked (Minimum 10)
}

export interface UserWallet {
  userId: string;
  available_bps: number;     // Starting balance: 200 for Free, 5000 for Premium
}

// Global Array Registries to maintain state during the session
export let proposalsRegistry: ProposalRecord[] = [
  { id: "1", projectId: "1", professionalName: "John Doe", profileReputation: 9.8, bidAmount: 10 },
  { id: "2", projectId: "1", professionalName: "Sarah Chen", profileReputation: 9.5, bidAmount: 40 },
  { id: "3", projectId: "1", professionalName: "Marcus Aurelius", profileReputation: 8.9, bidAmount: 100 }
];

export let walletRegistry: UserWallet[] = [
  { userId: "user_professional", available_bps: 2000 }
];

// Automated Backend Calculation Routine
export const getRankedProposalsForListing = (targetListingId: string): any[] => {
  const contextualProposals = proposalsRegistry.filter(p => p.projectId === targetListingId);
  const highestBidInPool = Math.max(...contextualProposals.map(p => p.bidAmount), 0);

  return contextualProposals.map(proposal => {
    // 1. Convert base profile rating to an 80-point scale max
    const profileBaseScore = (proposal.profileReputation / 10) * 80;

    // 2. Calculate the proportional bidding score bonus (Max 20 points weight)
    let biddingBonusScore = 0;
    if (proposal.bidAmount >= 10 && highestBidInPool > 0) {
      biddingBonusScore = 20 * (proposal.bidAmount / highestBidInPool);
    }

    const totalCombinedScore = Math.min(100, profileBaseScore + biddingBonusScore);

    return {
      ...proposal,
      biddingScoreBonus: biddingBonusScore,
      totalScore: Number(totalCombinedScore.toFixed(1))
    };
  }).sort((a, b) => b.totalScore - a.totalScore); // High scores are automatically ranked at the top
};

export const addProposal = (proposal: ProposalRecord) => {
  proposalsRegistry.push(proposal);
};
