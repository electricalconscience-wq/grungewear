/**
 * Core data models for Rewear.
 *
 * These types are intentionally storage-agnostic: the same shapes are used
 * whether a record lives in AsyncStorage (local prototype) or in Supabase
 * (Postgres tables + Storage buckets) once a backend is connected.
 */

export type FitPreference = 'slim' | 'regular' | 'oversized';

export type GarmentCategory =
  | 'top'
  | 'pants'
  | 'shorts'
  | 'dress'
  | 'jacket'
  | 'shoes';

export type ClosetCategory = 'tops' | 'bottoms' | 'dresses' | 'jackets' | 'shoes' | 'accessories';

export type FitVerdict =
  | 'likely_tight'
  | 'likely_regular'
  | 'likely_loose'
  | 'insufficient_information';

export type GarmentCondition =
  | 'new_with_tags'
  | 'very_good'
  | 'good'
  | 'satisfactory'
  | 'unknown';

/** The person using the app. Auth is Supabase-ready but mocked locally. */
export interface UserProfile {
  id: string;
  email?: string;
  displayName: string;
  /** Explicit consent to store a personal reference photo on-device / in cloud storage. */
  consentToStorePhoto: boolean;
  consentTimestamp?: string;
  createdAt: string;
  updatedAt: string;
}

/** The reusable body/sizing profile used to generate try-ons. */
export interface BodyProfile {
  id: string;
  userId: string;
  name: string;
  heightCm: number;
  weightKg?: number;
  /** Usual top size, e.g. "S", "M", "L", "XL". */
  usualTopSize: string;
  /** Usual waist / bottom size, e.g. "30", "32", "M". */
  usualBottomSize: string;
  fitPreference: FitPreference;
  /** Local URI (or remote Supabase Storage URL) of a full-body reference photo. */
  referencePhotoUri?: string;
  updatedAt: string;
}

/** Where a garment came from — a pasted URL and/or a user-submitted screenshot. */
export interface ListingSource {
  id: string;
  /** User-pasted link. Never fetched/scraped automatically. */
  url?: string;
  /** Generic label the user chooses, e.g. "Vinted", "Depop", "In-person". Never implies partnership. */
  platformLabel: string;
  screenshotUri?: string;
  price?: number;
  currency?: string;
  brand?: string;
  size?: string;
  condition?: GarmentCondition;
  sellerNote?: string;
  createdAt: string;
}

/** Optional flat-lay measurements a user can copy in from a listing description. */
export interface GarmentMeasurements {
  chestCm?: number;
  waistCm?: number;
  hipCm?: number;
  lengthCm?: number;
  inseamCm?: number;
  shoulderCm?: number;
}

/** A single piece of clothing extracted/classified from a listing. */
export interface Garment {
  id: string;
  listingId?: string;
  category: GarmentCategory;
  imageUri: string;
  croppedImageUri?: string;
  brand?: string;
  size?: string;
  color?: string;
  measurements?: GarmentMeasurements;
  createdAt: string;
}

/** A garment saved into the user's digital closet, ready to be reused in outfits. */
export interface ClosetItem {
  id: string;
  /** Absent for items added directly to the closet without a linked garment/listing. */
  garmentId?: string;
  category: ClosetCategory;
  label: string;
  imageUri: string;
  brand?: string;
  size?: string;
  source: 'listing' | 'manual' | 'generation';
  addedAt: string;
}

/** A saved combination of closet items. */
export interface Outfit {
  id: string;
  name: string;
  closetItemIds: string[];
  coverImageUri?: string;
  createdAt: string;
}

export type TryOnStatus = 'idle' | 'pending' | 'success' | 'error';

/** The result of a virtual try-on render. */
export interface TryOnGeneration {
  id: string;
  bodyProfileId: string;
  primaryGarmentId: string;
  /** Additional closet items layered into the same render, e.g. shoes + jacket. */
  additionalClosetItemIds: string[];
  referenceImageUri: string;
  resultImageUri: string;
  status: TryOnStatus;
  /** True when produced by the local mock provider rather than a real model. */
  isMock: boolean;
  providerId: string;
  errorMessage?: string;
  savedAsLook: boolean;
  createdAt: string;
}

/** A physical-fit prediction, always kept separate from the visual try-on image. */
export interface FitEstimate {
  id: string;
  garmentId: string;
  bodyProfileId: string;
  verdict: FitVerdict;
  reasons: string[];
  createdAt: string;
}

export interface ComparisonEntry {
  generationId: string;
  /** 1-5, user's subjective rating of how the look appears. */
  appearanceRating: number;
  /** 1-5, user's subjective rating of how versatile the piece is. */
  versatilityRating: number;
}

/** A side-by-side comparison of up to three generated looks. */
export interface Comparison {
  id: string;
  name: string;
  entries: ComparisonEntry[];
  bestLookGenerationId?: string;
  createdAt: string;
}
