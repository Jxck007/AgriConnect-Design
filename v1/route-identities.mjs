// Stable semantic IDs are deliberately independent of frame/benchmark numbers.
// Review URLs continue to use the historic screen keys in ?screen= / ?review=.
export function semanticRouteId(screen) {
  const key = String(screen);
  const safe = key.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const isOnboarding = ['welcome','signin','language','preference','introduction','location','mobile','mobile-unavailable','otp','otp-invalid',
    'business','identity','pan','aadhaar','bank','review','pending','approved','correction','verification-rejected'].includes(key);
  return `${isOnboarding ? 'onboarding' : 'agri'}.${safe}`;
}

export function screenIdentity(screen) {
  const visual = {
    market: {visualScreenNumber: '04', benchmarkName: 'Buyer Marketplace', legacyPreviewKey: 'marketplace'},
    introduction: {visualScreenNumber: '04', benchmarkName: 'How Trading Works'}
  }[screen] ?? {};
  return {routeId: semanticRouteId(screen), reviewKey: screen, ...visual};
}
