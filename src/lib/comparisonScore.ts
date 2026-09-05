import { FitVerdict } from '@/types';

/**
 * A simple, transparent score for side-by-side comparisons. It is a weighted
 * blend of the user's own ratings, the listing price relative to the other
 * items being compared, and the physical-fit confidence — never a claim of
 * objective quality. `breakdown` is returned specifically so the UI can show
 * its work instead of presenting a bare number.
 */

export interface ComparisonScoreInput {
  generationId: string;
  /** User's own 1-5 rating of how the look appears. */
  appearanceRating: number;
  /** User's own 1-5 rating of how versatile the piece would be. */
  versatilityRating: number;
  /** Listing price in the comparison's currency, or null if unknown. */
  price: number | null;
  fitVerdict: FitVerdict;
}

export interface ComparisonScoreBreakdown {
  appearance: number;
  price: number;
  versatility: number;
  fit: number;
}

export interface ComparisonScoreResult {
  generationId: string;
  /** 0-100, rounded. */
  score: number;
  breakdown: ComparisonScoreBreakdown;
}

export const SCORE_WEIGHTS = {
  appearance: 0.35,
  price: 0.25,
  versatility: 0.2,
  fit: 0.2,
} as const;

const FIT_CONFIDENCE: Record<FitVerdict, number> = {
  likely_regular: 1,
  likely_tight: 0.5,
  likely_loose: 0.5,
  insufficient_information: 0.25,
};

function normalizeRating(rating: number): number {
  const clamped = Math.min(5, Math.max(1, rating));
  return (clamped - 1) / 4;
}

/**
 * Scores every item in a comparison set together, since price is only
 * meaningful relative to the other items being compared. Cheapest item in
 * the set scores highest on the price dimension; when prices are missing or
 * identical, price contributes a neutral 0.5 rather than skewing the result.
 */
export function computeComparisonScores(
  items: ComparisonScoreInput[],
): ComparisonScoreResult[] {
  const knownPrices = items
    .map((item) => item.price)
    .filter((price): price is number => price != null);
  const minPrice = knownPrices.length ? Math.min(...knownPrices) : null;
  const maxPrice = knownPrices.length ? Math.max(...knownPrices) : null;

  return items.map((item) => {
    const appearance = normalizeRating(item.appearanceRating);
    const versatility = normalizeRating(item.versatilityRating);
    const fit = FIT_CONFIDENCE[item.fitVerdict];

    let price = 0.5;
    if (item.price != null && minPrice != null && maxPrice != null && maxPrice > minPrice) {
      price = 1 - (item.price - minPrice) / (maxPrice - minPrice);
    }

    const combined =
      appearance * SCORE_WEIGHTS.appearance +
      price * SCORE_WEIGHTS.price +
      versatility * SCORE_WEIGHTS.versatility +
      fit * SCORE_WEIGHTS.fit;

    return {
      generationId: item.generationId,
      score: Math.round(combined * 100),
      breakdown: { appearance, price, versatility, fit },
    };
  });
}

/** Convenience for a single-item score, e.g. previewing before adding to a set. */
export function computeComparisonScore(item: ComparisonScoreInput): ComparisonScoreResult {
  return computeComparisonScores([item])[0];
}
