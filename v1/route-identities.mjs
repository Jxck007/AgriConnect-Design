// Stable semantic IDs are deliberately independent of frame/benchmark numbers.
// Review URLs continue to use the historic screen keys in ?screen= / ?review=.
const onboarding = new Set([
  'welcome','signin','language','preference','introduction','mobile','otp',
  'business','pan','aadhaar','bank','review','pending','approved','correction'
]);

export function semanticRouteId(screen) {
  const key = String(screen);
  const safe = key.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  return `${onboarding.has(key) ? 'onboarding' : 'agri'}.${safe}`;
}

export function screenIdentity(screen) {
  const visual = {
    market: {visualScreenNumber: '04', benchmarkName: 'Buyer Marketplace', legacyPreviewKey: 'marketplace'},
    introduction: {visualScreenNumber: '04', benchmarkName: 'How Trading Works'}
  }[screen] ?? {};
  return {routeId: semanticRouteId(screen), reviewKey: screen, ...visual};
}
