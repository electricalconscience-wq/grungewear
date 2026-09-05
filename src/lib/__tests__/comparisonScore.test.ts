import { computeComparisonScore, computeComparisonScores } from '@/lib/comparisonScore';

describe('computeComparisonScores', () => {
  it('gives the cheaper of two otherwise-identical items a higher score', () => {
    const [cheap, expensive] = computeComparisonScores([
      {
        generationId: 'a',
        appearanceRating: 4,
        versatilityRating: 4,
        price: 10,
        fitVerdict: 'likely_regular',
      },
      {
        generationId: 'b',
        appearanceRating: 4,
        versatilityRating: 4,
        price: 40,
        fitVerdict: 'likely_regular',
      },
    ]);

    expect(cheap.score).toBeGreaterThan(expensive.score);
  });

  it('rewards a confident regular fit over an uncertain one, all else equal', () => {
    const [confident, uncertain] = computeComparisonScores([
      {
        generationId: 'a',
        appearanceRating: 3,
        versatilityRating: 3,
        price: 20,
        fitVerdict: 'likely_regular',
      },
      {
        generationId: 'b',
        appearanceRating: 3,
        versatilityRating: 3,
        price: 20,
        fitVerdict: 'insufficient_information',
      },
    ]);

    expect(confident.score).toBeGreaterThan(uncertain.score);
  });

  it('treats price as neutral when all prices in the set are equal', () => {
    const [a, b] = computeComparisonScores([
      { generationId: 'a', appearanceRating: 5, versatilityRating: 5, price: 25, fitVerdict: 'likely_regular' },
      { generationId: 'b', appearanceRating: 5, versatilityRating: 5, price: 25, fitVerdict: 'likely_regular' },
    ]);
    expect(a.breakdown.price).toBe(0.5);
    expect(b.breakdown.price).toBe(0.5);
    expect(a.score).toBe(b.score);
  });

  it('treats price as neutral when price is unknown', () => {
    const [result] = computeComparisonScores([
      { generationId: 'a', appearanceRating: 5, versatilityRating: 5, price: null, fitVerdict: 'likely_regular' },
    ]);
    expect(result.breakdown.price).toBe(0.5);
  });

  it('produces a score between 0 and 100', () => {
    const results = computeComparisonScores([
      { generationId: 'a', appearanceRating: 1, versatilityRating: 1, price: 100, fitVerdict: 'insufficient_information' },
      { generationId: 'b', appearanceRating: 5, versatilityRating: 5, price: 1, fitVerdict: 'likely_regular' },
    ]);
    for (const result of results) {
      expect(result.score).toBeGreaterThanOrEqual(0);
      expect(result.score).toBeLessThanOrEqual(100);
    }
  });

  it('computeComparisonScore matches the single-item result from computeComparisonScores', () => {
    const input = {
      generationId: 'solo',
      appearanceRating: 4,
      versatilityRating: 2,
      price: 15,
      fitVerdict: 'likely_loose' as const,
    };
    expect(computeComparisonScore(input)).toEqual(computeComparisonScores([input])[0]);
  });
});
