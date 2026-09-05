import { estimateFit } from '@/lib/fitEstimate';
import { BodyProfile, Garment } from '@/types';

function makeBodyProfile(overrides: Partial<BodyProfile> = {}): BodyProfile {
  return {
    id: 'body-1',
    userId: 'user-1',
    name: 'Sam',
    heightCm: 175,
    usualTopSize: 'M',
    usualBottomSize: '32',
    fitPreference: 'regular',
    updatedAt: '2026-01-01T00:00:00.000Z',
    ...overrides,
  };
}

function makeGarment(overrides: Partial<Garment> = {}): Garment {
  return {
    id: 'garment-1',
    category: 'top',
    imageUri: 'mock://top/1',
    createdAt: '2026-01-01T00:00:00.000Z',
    ...overrides,
  };
}

describe('estimateFit', () => {
  it('returns insufficient_information when the garment has no relevant measurement', () => {
    const result = estimateFit(makeGarment({ category: 'top', measurements: {} }), makeBodyProfile());
    expect(result.verdict).toBe('insufficient_information');
    expect(result.reasons[0]).toMatch(/did not include/i);
  });

  it('returns insufficient_information for shoes regardless of measurements', () => {
    const result = estimateFit(
      makeGarment({ category: 'shoes', measurements: { chestCm: 50 } }),
      makeBodyProfile(),
    );
    expect(result.verdict).toBe('insufficient_information');
  });

  it('returns insufficient_information for an unrecognized usual size', () => {
    const result = estimateFit(
      makeGarment({ category: 'top', measurements: { chestCm: 54 } }),
      makeBodyProfile({ usualTopSize: 'not-a-size' }),
    );
    expect(result.verdict).toBe('insufficient_information');
  });

  it('classifies a chest measurement close to the usual size as likely_regular', () => {
    // Usual top size M -> ~54cm chest; regular preference offset is 0.
    const result = estimateFit(
      makeGarment({ category: 'top', measurements: { chestCm: 55 } }),
      makeBodyProfile({ usualTopSize: 'M', fitPreference: 'regular' }),
    );
    expect(result.verdict).toBe('likely_regular');
  });

  it('classifies a much smaller chest measurement as likely_tight', () => {
    const result = estimateFit(
      makeGarment({ category: 'top', measurements: { chestCm: 46 } }),
      makeBodyProfile({ usualTopSize: 'M', fitPreference: 'regular' }),
    );
    expect(result.verdict).toBe('likely_tight');
  });

  it('classifies a much larger chest measurement as likely_loose', () => {
    const result = estimateFit(
      makeGarment({ category: 'jacket', measurements: { chestCm: 66 } }),
      makeBodyProfile({ usualTopSize: 'M', fitPreference: 'regular' }),
    );
    expect(result.verdict).toBe('likely_loose');
  });

  it('shifts the verdict boundary based on fit preference', () => {
    // A garment that measures exactly the user's usual chest size (delta 0)
    // reads as regular for a regular preference, but tight for someone who
    // wants their clothes oversized, since they expect extra room.
    const garment = makeGarment({ category: 'top', measurements: { chestCm: 54 } });
    const regular = estimateFit(garment, makeBodyProfile({ usualTopSize: 'M', fitPreference: 'regular' }));
    const oversized = estimateFit(garment, makeBodyProfile({ usualTopSize: 'M', fitPreference: 'oversized' }));
    expect(regular.verdict).toBe('likely_regular');
    expect(oversized.verdict).toBe('likely_tight');
  });

  it('evaluates waist measurements against a numeric bottom size', () => {
    const result = estimateFit(
      makeGarment({ category: 'pants', measurements: { waistCm: 81 } }),
      makeBodyProfile({ usualBottomSize: '32', fitPreference: 'regular' }),
    );
    // 32 inches ~ 81.3cm, so this should read as a regular fit.
    expect(result.verdict).toBe('likely_regular');
  });

  it('returns insufficient_information when pants have no waist measurement', () => {
    const result = estimateFit(
      makeGarment({ category: 'shorts', measurements: {} }),
      makeBodyProfile(),
    );
    expect(result.verdict).toBe('insufficient_information');
  });
});
