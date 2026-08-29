export function parseBpGrantFromPlanName(planName: string): number {
  const name = planName.toLowerCase();

  const topUpMatch = planName.match(/(\d+)\s*BPs/i);
  if (name.includes('bp top-up') && topUpMatch) {
    return parseInt(topUpMatch[1], 10);
  }

  if (name.includes('1 year') || name.includes('annual')) return 5000;
  if (name.includes('6 month')) return 2000;
  if (name.includes('3 month')) return 1000;
  if (name.includes('1 month')) return 350;

  return 0;
}

export function isBpTopUpPurchase(planName: string, purchaseType?: string) {
  return purchaseType === 'bp_topup' || planName.toLowerCase().includes('bp top-up');
}

export function formatPlanDisplayName(planName: string): string {
  return planName.replace(/^WorkSphere\s*/i, '').trim();
}

export function normalizePlanKey(planName: string): string {
  return formatPlanDisplayName(planName).toLowerCase().replace(/\s+/g, ' ').trim();
}

const CANONICAL_PLAN_LABELS: Record<string, string> = {
  'premium-1-month': 'Premium (1 Month)',
  'premium-3-months': 'Premium (3 Months)',
  'premium-6-months': 'Premium (6 Months)',
  'premium-1-year': 'Premium (1 Year)',
  'employer-professional': 'Professional Plan',
  'employer-business': 'Business Plan',
  'employer-enterprise': 'Enterprise Plan',
};

export function getCanonicalPlanLabel(planKey: string): string {
  return CANONICAL_PLAN_LABELS[planKey] ?? planKey;
}

export function resolveSubscriptionPlanKey(planName: string): string | null {
  const name = normalizePlanKey(planName);

  if (
    name.includes('bp top-up') ||
    name.includes('bp top up') ||
    name.includes('bidding point pack') ||
    name.includes('bidding point') ||
    name.includes('refill')
  ) {
    return null;
  }

  if (name.includes('premium') && name.includes('3 month')) return 'premium-3-months';
  if (name.includes('premium') && name.includes('6 month')) return 'premium-6-months';
  if (name.includes('premium') && (name.includes('1 year') || name.includes('annual'))) {
    return 'premium-1-year';
  }
  if (name.includes('premium') && name.includes('1 month')) return 'premium-1-month';

  if (name.includes('enterprise')) return 'employer-enterprise';
  if (name.includes('professional')) return 'employer-professional';
  if (name.includes('business')) return 'employer-business';

  if (name.includes('premium')) return 'premium-1-month';

  return null;
}

export function isKnownSubscriptionPlan(planName: string): boolean {
  return resolveSubscriptionPlanKey(planName) !== null;
}
