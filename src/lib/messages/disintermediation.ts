export type DisintermediationResult = {
  blocked: boolean;
  warning: string | null;
  violationType: 'email' | 'phone' | 'external_handle' | 'offline_payment' | 'general' | null;
  detectedBy?: 'local' | 'semantic';
};

/** High-confidence phrases that indicate moving comms or payment off-platform */
const BYPASS_INTENT_PHRASES = [
  'contact me on',
  'reach me on',
  'message me on',
  'talk on',
  'chat on',
  'speak on',
  'continue on',
  'move to',
  'switch to',
  'hit me up on',
  'find me on',
  'add me on',
  'my email',
  'phone number',
  'whatsapp number',
  'telegram id',
  'discord username',
  'direct talk',
  'offline deal',
  'g-mail',
  'pay off',
  'pay directly',
  'pay outside',
  'pay off platform',
  'pay off-platform',
  'send payment to',
  'wire me',
  'dm me',
  'text me',
  'call me',
  'bank transfer to',
  'cash app me',
];

const BYPASS_INTENT_PATTERNS = [
  /\b(?:contact|reach|message|text|talk|speak|communicate|continue|switch|move|discuss|coordinate)(?:\s+(?!app\b|application\b|platform\b|software\b)\w+){0,5}\s+(?:on|via|through|using|at|to)\b/i,
  /\bchat\s+(?:with\s+me\s+)?(?:on|via|through|using|at)\b/i,
  /\b(?:dm|ping|hit)\s+me(?:\s+(?:on|at|via))?\b/i,
  /\b(?:my|add\s+my)\s+(?:whatsapp|telegram|skype|discord|signal|number|email)\b/i,
  /\b(?:whatsapp|telegram|skype|discord|signal)\s+(?:number|id|handle|username|contact|account)\b/i,
  /\bpay\s+me\s+(?:on|via|through|using|with)\b/i,
  /\b(?:venmo|zelle|paypal|cash\s*app)\s+me\b/i,
];

const FUZZY_PLATFORM_TERMS = [
  'whatsapp',
  'telegram',
  'skype',
  'signal',
  'discord',
];

const FUZZY_PAYMENT_TERMS = ['paypal', 'venmo', 'zelle'];

/** Legitimate freelance scope — mentioning a brand as a product reference, not bypass */
const PROJECT_CONTEXT_PATTERNS = [
  /\b(?:build|create|develop|make|design|clone|replicate|implement)\s+(?:an?\s+)?(?:application|app|platform|software|product|website|system|prototype|mvp)\b/i,
  /\b(?:application|app|platform|software|product|website|system)\s+(?:like|similar\s+to|inspired\s+by|modeled\s+on|comparable\s+to)\b/i,
  /\b(?:similar\s+to|like|inspired\s+by|modeled\s+on)\s+(?:whatsapp|telegram|skype|signal|discord|paypal|venmo|uber|airbnb|instagram|facebook|slack)\b/i,
  /\bintegrat(?:e|ion)\s+(?:with\s+)?(?:paypal|stripe|whatsapp|telegram)\b/i,
  /\b(?:messaging|chat|social|payment)\s+app\b/i,
  /\bui\s+(?:like|similar\s+to)\b/i,
  /\bfeatures?\s+(?:like|similar\s+to)\b/i,
];

const EMAIL_REGEX = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/i;
const PHONE_REGEX = /(\+?\d{1,4}[-.\s]?)?(\(?\d{3}\)?[-.\s]?)?\d{3}[-.\s]?\d{4}/g;
const OBFUSCATED_EMAIL_REGEX = /[a-z0-9._%+-]+\s*(?:@|\bat\b|\(at\))\s*[a-z0-9.-]+\s*(?:\.|\bdot\b)\s*[a-z]{2,}/i;

/** Collapse obfuscation: wh@ts@pp, w-h-a-t-s-a-p-p, wh4tsapp → whatsapp */
export function normalizeForSafetyMatch(text: string): string {
  return text
    .toLowerCase()
    .replace(/[@]/g, 'a')
    .replace(/4/g, 'a')
    .replace(/3/g, 'e')
    .replace(/0/g, 'o')
    .replace(/1|!/g, 'i')
    .replace(/5|\$/g, 's')
    .replace(/7/g, 't')
    .replace(/[^a-z0-9]/g, '');
}

function levenshtein(a: string, b: string): number {
  const matrix = Array.from({ length: a.length + 1 }, () => new Array(b.length + 1).fill(0));
  for (let i = 0; i <= a.length; i++) matrix[i][0] = i;
  for (let j = 0; j <= b.length; j++) matrix[0][j] = j;
  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      matrix[i][j] = Math.min(
        matrix[i - 1][j] + 1,
        matrix[i][j - 1] + 1,
        matrix[i - 1][j - 1] + cost
      );
    }
  }
  return matrix[a.length][b.length];
}

function fuzzyContainsTerm(normalized: string, term: string, maxDistance = 2): boolean {
  if (normalized.includes(term)) return true;
  if (term.length < 5) return false;

  const windowSizes = [term.length - 1, term.length, term.length + 1];
  for (const size of windowSizes) {
    if (size < 4) continue;
    for (let i = 0; i <= normalized.length - size; i++) {
      const slice = normalized.slice(i, i + size);
      if (levenshtein(slice, term) <= maxDistance) return true;
    }
  }
  return false;
}

export function isProjectDiscussion(text: string): boolean {
  const textLower = text.toLowerCase();
  return PROJECT_CONTEXT_PATTERNS.some((pattern) => pattern.test(textLower));
}

export function hasBypassIntent(text: string): boolean {
  const textLower = text.toLowerCase();
  if (BYPASS_INTENT_PHRASES.some((phrase) => textLower.includes(phrase))) {
    return true;
  }
  return BYPASS_INTENT_PATTERNS.some((pattern) => pattern.test(text));
}

export function hasPaymentBypassIntent(text: string, normalized: string): boolean {
  const textLower = text.toLowerCase();
  const paymentPhrases = [
    'pay directly',
    'pay outside',
    'pay off platform',
    'pay off-platform',
    'bank transfer',
    'wire me',
    'send payment to',
    'offline payment',
    'cash app',
  ];

  if (paymentPhrases.some((phrase) => textLower.includes(phrase))) {
    return true;
  }

  if (/\bpay\s+me\b/i.test(text)) return true;

  return FUZZY_PAYMENT_TERMS.some(
    (term) =>
      (textLower.includes(term) || fuzzyContainsTerm(normalized, term, 1)) &&
      (/\b(?:pay|send|transfer)\b/i.test(text) || /\bme\b/i.test(text))
  );
}

export function warningForType(
  type: DisintermediationResult['violationType']
): string {
  switch (type) {
    case 'email':
      return 'Safety Alert: Sharing email addresses violates platform terms. Keep conversation logs on WorkSphere for security audit and escrow dispute protection.';
    case 'phone':
    case 'external_handle':
      return 'Safety Alert: Direct communication request detected (including obfuscated spellings). Bypassing WorkSphere disables your Escrow protection and will result in profile penalty.';
    case 'offline_payment':
      return "Safety Alert: Direct or offline payment methods are strictly restricted. All payments must be secure and locked within WorkSphere's Stripe Escrow system.";
    default:
      return 'Safety Policy Violation: Off-platform communication or payment attempts detected. To protect your profile reputation and retain your secure Escrow protection, always communicate and transact within WorkSphere.';
  }
}

export function detectDisintermediation(text: string): DisintermediationResult {
  const textLower = text.toLowerCase();
  const normalized = normalizeForSafetyMatch(text);
  const projectScope = isProjectDiscussion(text);
  const bypassIntent = hasBypassIntent(text);

  const containsEmail = EMAIL_REGEX.test(text) || OBFUSCATED_EMAIL_REGEX.test(textLower);
  const phoneMatches = text.match(PHONE_REGEX);
  const containsPhone =
    !!phoneMatches &&
    phoneMatches.some((num) => num.replace(/[-.\s()]/g, '').length >= 7);

  const fuzzyPlatformHit = FUZZY_PLATFORM_TERMS.some((term) =>
    fuzzyContainsTerm(normalized, term, term === 'whatsapp' ? 2 : 1)
  );

  const platformBypassAttempt =
    !projectScope && bypassIntent && (fuzzyPlatformHit || hasBypassIntent(text));

  const phoneBypassAttempt = containsPhone && (bypassIntent || !projectScope);

  if (!containsEmail && !phoneBypassAttempt && !platformBypassAttempt && !hasPaymentBypassIntent(text, normalized)) {
    return { blocked: false, warning: null, violationType: null };
  }

  if (containsEmail && !projectScope) {
    return {
      blocked: true,
      violationType: 'email',
      warning: warningForType('email'),
      detectedBy: 'local',
    };
  }

  if (hasPaymentBypassIntent(text, normalized) && !projectScope) {
    return {
      blocked: true,
      violationType: 'offline_payment',
      warning: warningForType('offline_payment'),
      detectedBy: 'local',
    };
  }

  if (phoneBypassAttempt || platformBypassAttempt) {
    return {
      blocked: true,
      violationType: phoneBypassAttempt ? 'phone' : 'external_handle',
      warning: warningForType(phoneBypassAttempt ? 'phone' : 'external_handle'),
      detectedBy: 'local',
    };
  }

  return { blocked: false, warning: null, violationType: null };
}

export function mapSemanticViolation(type: string | null | undefined): DisintermediationResult['violationType'] {
  if (type === 'email' || type === 'phone' || type === 'external_handle' || type === 'offline_payment') {
    return type;
  }
  return type ? 'general' : null;
}
