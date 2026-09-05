/** All local persistence lives under a single namespace prefix. */
export const STORAGE_KEYS = {
  userProfile: 'rewear:userProfile',
  bodyProfile: 'rewear:bodyProfile',
  listings: 'rewear:listings',
  garments: 'rewear:garments',
  closetItems: 'rewear:closetItems',
  outfits: 'rewear:outfits',
  generations: 'rewear:generations',
  fitEstimates: 'rewear:fitEstimates',
  comparisons: 'rewear:comparisons',
  onboardingComplete: 'rewear:onboardingComplete',
  seedVersion: 'rewear:seedVersion',
} as const;
