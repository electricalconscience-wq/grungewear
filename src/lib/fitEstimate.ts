import { BodyProfile, FitVerdict, Garment, GarmentCategory } from '@/types';

/**
 * Physical fit prediction — kept entirely separate from the visual try-on
 * image. This never looks at the generated photo; it only compares numbers
 * the user or seller entered. When there isn't enough information to
 * compare, it says so rather than guessing.
 */

export interface FitEstimateResult {
  verdict: FitVerdict;
  reasons: string[];
}

// Approximate circumference charts (cm) used only to translate a user's
// "usual size" into a ballpark body measurement. These are intentionally
// rough — real brands vary — which is why every result ships with a
// plain-language explanation instead of false precision.
const TOP_SIZE_CHEST_CM: Record<string, number> = {
  XS: 46,
  S: 50,
  M: 54,
  L: 58,
  XL: 62,
  XXL: 66,
  '3XL': 70,
};

const BOTTOM_SIZE_WAIST_CM: Record<string, number> = {
  XS: 68,
  S: 72,
  M: 76,
  L: 82,
  XL: 88,
  XXL: 94,
  '3XL': 100,
};

const FIT_PREFERENCE_OFFSET_CM: Record<BodyProfile['fitPreference'], number> = {
  slim: -3,
  regular: 0,
  oversized: 5,
};

const TOLERANCE_CM = 4;

/** Categories a shoe size (not currently collected in the body profile) would be needed for. */
const CATEGORIES_REQUIRING_SHOE_SIZE: GarmentCategory[] = ['shoes'];

/** Extracts a numeric waist size in cm from either a numeric ("32") or lettered ("M") size string. */
function parseUsualBottomSizeToCm(size: string): number | null {
  const trimmed = size.trim().toUpperCase();
  const numeric = parseFloat(trimmed);
  if (!Number.isNaN(numeric) && numeric > 0) {
    // Treat plain numbers as a waist measurement in inches, the common
    // convention for jeans/trousers sizing (e.g. "32", "32x32").
    return numeric * 2.54;
  }
  return BOTTOM_SIZE_WAIST_CM[trimmed] ?? null;
}

function parseUsualTopSizeToCm(size: string): number | null {
  const trimmed = size.trim().toUpperCase();
  return TOP_SIZE_CHEST_CM[trimmed] ?? null;
}

function classify(delta: number, targetOffset: number): FitVerdict {
  const lower = targetOffset - TOLERANCE_CM;
  const upper = targetOffset + TOLERANCE_CM;
  if (delta < lower) return 'likely_tight';
  if (delta > upper) return 'likely_loose';
  return 'likely_regular';
}

function insufficient(reason: string): FitEstimateResult {
  return { verdict: 'insufficient_information', reasons: [reason] };
}

/**
 * Compares a garment's stated measurements against the user's saved body
 * profile and returns a fit prediction plus the plain-language reasoning
 * behind it. Never claims certainty — callers should always pair this with
 * copy explaining it is an estimate, not a guarantee.
 */
export function estimateFit(garment: Garment, bodyProfile: BodyProfile): FitEstimateResult {
  if (CATEGORIES_REQUIRING_SHOE_SIZE.includes(garment.category)) {
    return insufficient(
      "Rewear doesn't collect a shoe size yet, so footwear fit can't be estimated from your profile.",
    );
  }

  const offset = FIT_PREFERENCE_OFFSET_CM[bodyProfile.fitPreference];
  const preferenceLabel = bodyProfile.fitPreference;

  const usesWaist = garment.category === 'pants' || garment.category === 'shorts';
  const usesChest =
    garment.category === 'top' || garment.category === 'jacket' || garment.category === 'dress';

  if (usesWaist) {
    const garmentWaist = garment.measurements?.waistCm;
    if (garmentWaist == null) {
      return insufficient(
        'This listing did not include a waist measurement, so fit cannot be estimated from measurements alone.',
      );
    }
    const usualWaist = parseUsualBottomSizeToCm(bodyProfile.usualBottomSize);
    if (usualWaist == null) {
      return insufficient(
        `"${bodyProfile.usualBottomSize}" isn't a size Rewear recognizes yet, so it can't be compared to this garment.`,
      );
    }
    const delta = garmentWaist - usualWaist;
    const verdict = classify(delta, offset);
    return {
      verdict,
      reasons: [
        `Garment waist is about ${garmentWaist}cm; your usual bottom size (${bodyProfile.usualBottomSize}) is about ${usualWaist.toFixed(0)}cm.`,
        `Adjusted for your ${preferenceLabel} fit preference, that difference reads as ${verdictLabel(verdict)}.`,
      ],
    };
  }

  if (usesChest) {
    const garmentChest = garment.measurements?.chestCm;
    if (garmentChest == null) {
      return insufficient(
        'This listing did not include a chest measurement, so fit cannot be estimated from measurements alone.',
      );
    }
    const usualChest = parseUsualTopSizeToCm(bodyProfile.usualTopSize);
    if (usualChest == null) {
      return insufficient(
        `"${bodyProfile.usualTopSize}" isn't a size Rewear recognizes yet, so it can't be compared to this garment.`,
      );
    }
    const delta = garmentChest - usualChest;
    const verdict = classify(delta, offset);
    return {
      verdict,
      reasons: [
        `Garment chest is about ${garmentChest}cm; your usual top size (${bodyProfile.usualTopSize}) is about ${usualChest.toFixed(0)}cm.`,
        `Adjusted for your ${preferenceLabel} fit preference, that difference reads as ${verdictLabel(verdict)}.`,
      ],
    };
  }

  return insufficient('Rewear does not yet have a fit model for this garment category.');
}

function verdictLabel(verdict: FitVerdict): string {
  switch (verdict) {
    case 'likely_tight':
      return 'likely tight';
    case 'likely_loose':
      return 'likely loose';
    case 'likely_regular':
      return 'a likely regular fit';
    case 'insufficient_information':
      return 'inconclusive';
  }
}
