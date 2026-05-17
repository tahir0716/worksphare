// Employer Trust Evaluation Core Engine
export type EmployerTrustTier = 'Client/Recruiter' | 'VIP Client/Recruiter' | 'VVIP Client/Recruiter' | 'MVP';

export interface EmployerProgression {
  currentTier: EmployerTrustTier;
  yearsActiveInWorkspace: number;
  projectsPostedAndCompleted: number; // Cumulative completed project count inside current period
  successfulRecruitments: number;     // Hired team-member count via applicant pipelines
}

/**
 * Employer Trust Evaluation Core Engine
 * Progresses hiring accounts sequentially across years based on workload metrics
 */
export const evaluateEmployerTrustPromotion = (progression: EmployerProgression): EmployerProgression => {
  let updatedTier = progression.currentTier;

  // Year 1 Evaluation Window -> Check Promotion Eligibility for VIP Status
  if (progression.currentTier === 'Client/Recruiter' && progression.yearsActiveInWorkspace >= 1) {
    if (progression.projectsPostedAndCompleted >= 20 || progression.successfulRecruitments >= 5) {
      updatedTier = 'VIP Client/Recruiter';
    }
  }

  // Year 2 Evaluation Window -> Check Promotion Eligibility for VVIP Status
  if (progression.currentTier === 'VIP Client/Recruiter' && progression.yearsActiveInWorkspace >= 2) {
    if (progression.projectsPostedAndCompleted >= 30 || progression.successfulRecruitments >= 10) {
      updatedTier = 'VVIP Client/Recruiter';
    }
  }

  // Elite Cap Transition to MVP Status
  if (progression.currentTier === 'VVIP Client/Recruiter' && progression.yearsActiveInWorkspace >= 3) {
    if (progression.projectsPostedAndCompleted >= 50 && progression.successfulRecruitments >= 20) {
      updatedTier = 'MVP';
    }
  }

  return {
    ...progression,
    currentTier: updatedTier
  };
};

export const defaultEmployerProgression: EmployerProgression = {
  currentTier: 'Client/Recruiter',
  yearsActiveInWorkspace: 0.5,
  projectsPostedAndCompleted: 5,
  successfulRecruitments: 1
};
