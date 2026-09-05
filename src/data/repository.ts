import {
  BodyProfile,
  ClosetItem,
  Comparison,
  Garment,
  ListingSource,
  Outfit,
  TryOnGeneration,
  FitEstimate,
  UserProfile,
} from '@/types';

/**
 * Every screen talks to data through this interface, never through
 * AsyncStorage or a network client directly. `LocalRepository` (this file's
 * sibling `localRepository.ts`) implements it today with on-device storage.
 * A future `SupabaseRepository` implementing the same interface — Postgres
 * tables for records, Supabase Storage for photos, Supabase Auth for
 * `UserProfile` — can be swapped in via `getRepository()` with no changes to
 * any screen or component. See `supabaseRepository.example.ts` for the
 * intended shape of that implementation.
 */
export interface RewearRepository {
  getUserProfile(): Promise<UserProfile | null>;
  saveUserProfile(profile: UserProfile): Promise<void>;

  getBodyProfile(): Promise<BodyProfile | null>;
  saveBodyProfile(profile: BodyProfile): Promise<void>;

  listListings(): Promise<ListingSource[]>;
  getListing(id: string): Promise<ListingSource | null>;
  addListing(listing: ListingSource): Promise<void>;

  listGarments(): Promise<Garment[]>;
  getGarment(id: string): Promise<Garment | null>;
  addGarment(garment: Garment): Promise<void>;

  listClosetItems(): Promise<ClosetItem[]>;
  addClosetItem(item: ClosetItem): Promise<void>;
  updateClosetItem(id: string, patch: Partial<ClosetItem>): Promise<void>;
  removeClosetItem(id: string): Promise<void>;

  listOutfits(): Promise<Outfit[]>;
  addOutfit(outfit: Outfit): Promise<void>;
  removeOutfit(id: string): Promise<void>;

  listGenerations(): Promise<TryOnGeneration[]>;
  addGeneration(generation: TryOnGeneration): Promise<void>;
  updateGeneration(id: string, patch: Partial<TryOnGeneration>): Promise<void>;
  removeGeneration(id: string): Promise<void>;

  listFitEstimates(): Promise<FitEstimate[]>;
  addFitEstimate(estimate: FitEstimate): Promise<void>;

  listComparisons(): Promise<Comparison[]>;
  addComparison(comparison: Comparison): Promise<void>;
  updateComparison(id: string, patch: Partial<Comparison>): Promise<void>;
  removeComparison(id: string): Promise<void>;

  isOnboardingComplete(): Promise<boolean>;
  setOnboardingComplete(value: boolean): Promise<void>;

  /**
   * Deletes every locally stored record and photo reference for this user —
   * the "delete my data" privacy control. Does not touch app configuration.
   */
  deleteAllUserData(): Promise<void>;
}
