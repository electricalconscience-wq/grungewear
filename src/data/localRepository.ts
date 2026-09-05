import { readJSON, removeKeys, writeJSON } from './localStorage';
import { STORAGE_KEYS } from './storageKeys';
import { RewearRepository } from './repository';
import {
  seedClosetItems,
  seedComparisons,
  seedGarments,
  seedGenerations,
  seedListings,
  seedManualClosetItem,
  seedOutfits,
  SEED_DATA_VERSION,
} from './mockData';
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
 * On-device implementation of `RewearRepository`, backed by AsyncStorage.
 * Collections are stored as flat JSON arrays — simple, transparent, and easy
 * to inspect while prototyping. The first launch seeds a starter closet and
 * a couple of demo looks so the app never opens to an empty shell.
 */
export class LocalRepository implements RewearRepository {
  private async ensureSeeded(): Promise<void> {
    const seededVersion = await readJSON<number>(STORAGE_KEYS.seedVersion, 0);
    if (seededVersion >= SEED_DATA_VERSION) return;

    await writeJSON(STORAGE_KEYS.listings, seedListings);
    await writeJSON(STORAGE_KEYS.garments, seedGarments);
    await writeJSON(STORAGE_KEYS.closetItems, [...seedClosetItems, seedManualClosetItem]);
    await writeJSON(STORAGE_KEYS.outfits, seedOutfits);
    await writeJSON(STORAGE_KEYS.generations, seedGenerations);
    await writeJSON(STORAGE_KEYS.comparisons, seedComparisons);
    await writeJSON(STORAGE_KEYS.fitEstimates, [] as FitEstimate[]);
    await writeJSON(STORAGE_KEYS.seedVersion, SEED_DATA_VERSION);
  }

  async init(): Promise<void> {
    await this.ensureSeeded();
  }

  // --- User profile -------------------------------------------------------
  async getUserProfile(): Promise<UserProfile | null> {
    return readJSON<UserProfile | null>(STORAGE_KEYS.userProfile, null);
  }

  async saveUserProfile(profile: UserProfile): Promise<void> {
    await writeJSON(STORAGE_KEYS.userProfile, profile);
  }

  // --- Body profile ---------------------------------------------------------
  async getBodyProfile(): Promise<BodyProfile | null> {
    return readJSON<BodyProfile | null>(STORAGE_KEYS.bodyProfile, null);
  }

  async saveBodyProfile(profile: BodyProfile): Promise<void> {
    await writeJSON(STORAGE_KEYS.bodyProfile, profile);
  }

  // --- Listings -------------------------------------------------------------
  async listListings(): Promise<ListingSource[]> {
    await this.ensureSeeded();
    return readJSON<ListingSource[]>(STORAGE_KEYS.listings, []);
  }

  async getListing(id: string): Promise<ListingSource | null> {
    const listings = await this.listListings();
    return listings.find((listing) => listing.id === id) ?? null;
  }

  async addListing(listing: ListingSource): Promise<void> {
    const listings = await this.listListings();
    await writeJSON(STORAGE_KEYS.listings, [listing, ...listings]);
  }

  // --- Garments ---------------------------------------------------------
  async listGarments(): Promise<Garment[]> {
    await this.ensureSeeded();
    return readJSON<Garment[]>(STORAGE_KEYS.garments, []);
  }

  async getGarment(id: string): Promise<Garment | null> {
    const garments = await this.listGarments();
    return garments.find((garment) => garment.id === id) ?? null;
  }

  async addGarment(garment: Garment): Promise<void> {
    const garments = await this.listGarments();
    await writeJSON(STORAGE_KEYS.garments, [garment, ...garments]);
  }

  // --- Closet -------------------------------------------------------------
  async listClosetItems(): Promise<ClosetItem[]> {
    await this.ensureSeeded();
    return readJSON<ClosetItem[]>(STORAGE_KEYS.closetItems, []);
  }

  async addClosetItem(item: ClosetItem): Promise<void> {
    const items = await this.listClosetItems();
    await writeJSON(STORAGE_KEYS.closetItems, [item, ...items]);
  }

  async updateClosetItem(id: string, patch: Partial<ClosetItem>): Promise<void> {
    const items = await this.listClosetItems();
    const next = items.map((item) => (item.id === id ? { ...item, ...patch } : item));
    await writeJSON(STORAGE_KEYS.closetItems, next);
  }

  async removeClosetItem(id: string): Promise<void> {
    const items = await this.listClosetItems();
    await writeJSON(
      STORAGE_KEYS.closetItems,
      items.filter((item) => item.id !== id),
    );
  }

  // --- Outfits ------------------------------------------------------------
  async listOutfits(): Promise<Outfit[]> {
    await this.ensureSeeded();
    return readJSON<Outfit[]>(STORAGE_KEYS.outfits, []);
  }

  async addOutfit(outfit: Outfit): Promise<void> {
    const outfits = await this.listOutfits();
    await writeJSON(STORAGE_KEYS.outfits, [outfit, ...outfits]);
  }

  async removeOutfit(id: string): Promise<void> {
    const outfits = await this.listOutfits();
    await writeJSON(
      STORAGE_KEYS.outfits,
      outfits.filter((outfit) => outfit.id !== id),
    );
  }

  // --- Generations --------------------------------------------------------
  async listGenerations(): Promise<TryOnGeneration[]> {
    await this.ensureSeeded();
    return readJSON<TryOnGeneration[]>(STORAGE_KEYS.generations, []);
  }

  async addGeneration(generation: TryOnGeneration): Promise<void> {
    const generations = await this.listGenerations();
    await writeJSON(STORAGE_KEYS.generations, [generation, ...generations]);
  }

  async updateGeneration(id: string, patch: Partial<TryOnGeneration>): Promise<void> {
    const generations = await this.listGenerations();
    const next = generations.map((generation) =>
      generation.id === id ? { ...generation, ...patch } : generation,
    );
    await writeJSON(STORAGE_KEYS.generations, next);
  }

  async removeGeneration(id: string): Promise<void> {
    const generations = await this.listGenerations();
    await writeJSON(
      STORAGE_KEYS.generations,
      generations.filter((generation) => generation.id !== id),
    );
  }

  // --- Fit estimates --------------------------------------------------------
  async listFitEstimates(): Promise<FitEstimate[]> {
    return readJSON<FitEstimate[]>(STORAGE_KEYS.fitEstimates, []);
  }

  async addFitEstimate(estimate: FitEstimate): Promise<void> {
    const estimates = await this.listFitEstimates();
    await writeJSON(STORAGE_KEYS.fitEstimates, [estimate, ...estimates]);
  }

  // --- Comparisons --------------------------------------------------------
  async listComparisons(): Promise<Comparison[]> {
    await this.ensureSeeded();
    return readJSON<Comparison[]>(STORAGE_KEYS.comparisons, []);
  }

  async addComparison(comparison: Comparison): Promise<void> {
    const comparisons = await this.listComparisons();
    await writeJSON(STORAGE_KEYS.comparisons, [comparison, ...comparisons]);
  }

  async updateComparison(id: string, patch: Partial<Comparison>): Promise<void> {
    const comparisons = await this.listComparisons();
    const next = comparisons.map((comparison) =>
      comparison.id === id ? { ...comparison, ...patch } : comparison,
    );
    await writeJSON(STORAGE_KEYS.comparisons, next);
  }

  async removeComparison(id: string): Promise<void> {
    const comparisons = await this.listComparisons();
    await writeJSON(
      STORAGE_KEYS.comparisons,
      comparisons.filter((comparison) => comparison.id !== id),
    );
  }

  // --- Onboarding -----------------------------------------------------------
  async isOnboardingComplete(): Promise<boolean> {
    return readJSON<boolean>(STORAGE_KEYS.onboardingComplete, false);
  }

  async setOnboardingComplete(value: boolean): Promise<void> {
    await writeJSON(STORAGE_KEYS.onboardingComplete, value);
  }

  // --- Privacy ------------------------------------------------------------
  async deleteAllUserData(): Promise<void> {
    await removeKeys(Object.values(STORAGE_KEYS));
  }
}

export const repository = new LocalRepository();
