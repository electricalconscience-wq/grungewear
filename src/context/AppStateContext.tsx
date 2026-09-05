import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';

import { repository } from '@/data/localRepository';
import { estimateFit } from '@/lib/fitEstimate';
import { generateId } from '@/lib/id';
import { garmentCategoryToClosetCategory } from '@/lib/garmentVisuals';
import { getVirtualTryOnProvider } from '@/services/tryOn';
import { VirtualTryOnError } from '@/services/tryOn/VirtualTryOnProvider';
import {
  BodyProfile,
  ClosetItem,
  Comparison,
  FitEstimate,
  Garment,
  GarmentCategory,
  ListingSource,
  Outfit,
  TryOnGeneration,
  UserProfile,
} from '@/types';

interface AppState {
  isLoading: boolean;
  onboardingComplete: boolean;
  userProfile: UserProfile | null;
  bodyProfile: BodyProfile | null;
  listings: ListingSource[];
  garments: Garment[];
  closetItems: ClosetItem[];
  outfits: Outfit[];
  generations: TryOnGeneration[];
  fitEstimates: FitEstimate[];
  comparisons: Comparison[];
}

interface AddListingInput {
  listing: Omit<ListingSource, 'id' | 'createdAt'>;
  garment: Omit<Garment, 'id' | 'listingId' | 'createdAt'>;
}

interface GenerateTryOnInput {
  garmentId: string;
  additionalClosetItemIds: string[];
}

interface AppStateContextValue extends AppState {
  refresh: () => Promise<void>;
  completeOnboarding: () => Promise<void>;
  saveBodyProfile: (profile: Omit<BodyProfile, 'id' | 'userId' | 'updatedAt'>) => Promise<BodyProfile>;
  addListing: (input: AddListingInput) => Promise<{ listing: ListingSource; garment: Garment; closetItem: ClosetItem }>;
  addManualClosetItem: (item: Omit<ClosetItem, 'id' | 'addedAt' | 'source'>) => Promise<ClosetItem>;
  updateClosetItem: (id: string, patch: Partial<ClosetItem>) => Promise<void>;
  removeClosetItem: (id: string) => Promise<void>;
  addOutfit: (name: string, closetItemIds: string[]) => Promise<Outfit>;
  removeOutfit: (id: string) => Promise<void>;
  generateTryOn: (input: GenerateTryOnInput) => Promise<TryOnGeneration>;
  toggleSaveLook: (generationId: string) => Promise<void>;
  removeGeneration: (id: string) => Promise<void>;
  getFitEstimate: (garmentId: string) => Promise<FitEstimate | null>;
  addComparison: (name: string, generationIds: string[]) => Promise<Comparison>;
  updateComparison: (id: string, patch: Partial<Comparison>) => Promise<void>;
  removeComparison: (id: string) => Promise<void>;
  deleteAllUserData: () => Promise<void>;
  getGarmentById: (id: string) => Garment | undefined;
  getClosetItemById: (id: string) => ClosetItem | undefined;
  getListingById: (id: string) => ListingSource | undefined;
}

const AppStateContext = createContext<AppStateContextValue | null>(null);

const EMPTY_STATE: AppState = {
  isLoading: true,
  onboardingComplete: false,
  userProfile: null,
  bodyProfile: null,
  listings: [],
  garments: [],
  closetItems: [],
  outfits: [],
  generations: [],
  fitEstimates: [],
  comparisons: [],
};

export function AppStateProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<AppState>(EMPTY_STATE);

  const refresh = useCallback(async () => {
    await repository.init();
    const [
      onboardingComplete,
      userProfile,
      bodyProfile,
      listings,
      garments,
      closetItems,
      outfits,
      generations,
      fitEstimates,
      comparisons,
    ] = await Promise.all([
      repository.isOnboardingComplete(),
      repository.getUserProfile(),
      repository.getBodyProfile(),
      repository.listListings(),
      repository.listGarments(),
      repository.listClosetItems(),
      repository.listOutfits(),
      repository.listGenerations(),
      repository.listFitEstimates(),
      repository.listComparisons(),
    ]);

    setState({
      isLoading: false,
      onboardingComplete,
      userProfile,
      bodyProfile,
      listings,
      garments,
      closetItems,
      outfits,
      generations,
      fitEstimates,
      comparisons,
    });
  }, []);

  useEffect(() => {
    // Loading the local repository once on mount is exactly the "synchronize
    // with an external system" case this effect exists for.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    refresh();
  }, [refresh]);

  const completeOnboarding = useCallback(async () => {
    await repository.setOnboardingComplete(true);
    let userProfile = state.userProfile;
    if (!userProfile) {
      const now = new Date().toISOString();
      userProfile = {
        id: generateId('user'),
        displayName: 'You',
        consentToStorePhoto: true,
        consentTimestamp: now,
        createdAt: now,
        updatedAt: now,
      };
      await repository.saveUserProfile(userProfile);
    }
    setState((prev) => ({ ...prev, onboardingComplete: true, userProfile }));
  }, [state.userProfile]);

  const saveBodyProfile = useCallback<AppStateContextValue['saveBodyProfile']>(
    async (input) => {
      const now = new Date().toISOString();
      const existing = state.bodyProfile;
      const profile: BodyProfile = {
        id: existing?.id ?? generateId('body'),
        userId: state.userProfile?.id ?? 'local-user',
        updatedAt: now,
        ...input,
      };
      await repository.saveBodyProfile(profile);
      setState((prev) => ({ ...prev, bodyProfile: profile }));
      return profile;
    },
    [state.bodyProfile, state.userProfile],
  );

  const addListing = useCallback<AppStateContextValue['addListing']>(async ({ listing, garment }) => {
    const now = new Date().toISOString();
    const listingRecord: ListingSource = { ...listing, id: generateId('listing'), createdAt: now };
    await repository.addListing(listingRecord);

    const garmentRecord: Garment = {
      ...garment,
      id: generateId('garment'),
      listingId: listingRecord.id,
      createdAt: now,
    };
    await repository.addGarment(garmentRecord);

    const closetItem: ClosetItem = {
      id: generateId('closet'),
      garmentId: garmentRecord.id,
      category: garmentCategoryToClosetCategory(garmentRecord.category as GarmentCategory),
      label: `${garmentRecord.brand ?? 'Unbranded'} ${garmentRecord.category}`,
      imageUri: garmentRecord.croppedImageUri ?? garmentRecord.imageUri,
      brand: garmentRecord.brand,
      size: garmentRecord.size,
      source: 'listing',
      addedAt: now,
    };
    await repository.addClosetItem(closetItem);

    setState((prev) => ({
      ...prev,
      listings: [listingRecord, ...prev.listings],
      garments: [garmentRecord, ...prev.garments],
      closetItems: [closetItem, ...prev.closetItems],
    }));

    return { listing: listingRecord, garment: garmentRecord, closetItem };
  }, []);

  const addManualClosetItem = useCallback<AppStateContextValue['addManualClosetItem']>(async (item) => {
    const closetItem: ClosetItem = {
      ...item,
      id: generateId('closet'),
      source: 'manual',
      addedAt: new Date().toISOString(),
    };
    await repository.addClosetItem(closetItem);
    setState((prev) => ({ ...prev, closetItems: [closetItem, ...prev.closetItems] }));
    return closetItem;
  }, []);

  const updateClosetItem = useCallback<AppStateContextValue['updateClosetItem']>(async (id, patch) => {
    await repository.updateClosetItem(id, patch);
    setState((prev) => ({
      ...prev,
      closetItems: prev.closetItems.map((item) => (item.id === id ? { ...item, ...patch } : item)),
    }));
  }, []);

  const removeClosetItem = useCallback<AppStateContextValue['removeClosetItem']>(async (id) => {
    await repository.removeClosetItem(id);
    setState((prev) => ({
      ...prev,
      closetItems: prev.closetItems.filter((item) => item.id !== id),
      outfits: prev.outfits.map((outfit) => ({
        ...outfit,
        closetItemIds: outfit.closetItemIds.filter((itemId) => itemId !== id),
      })),
    }));
  }, []);

  const addOutfit = useCallback<AppStateContextValue['addOutfit']>(async (name, closetItemIds) => {
    const outfit: Outfit = {
      id: generateId('outfit'),
      name,
      closetItemIds,
      createdAt: new Date().toISOString(),
    };
    await repository.addOutfit(outfit);
    setState((prev) => ({ ...prev, outfits: [outfit, ...prev.outfits] }));
    return outfit;
  }, []);

  const removeOutfit = useCallback<AppStateContextValue['removeOutfit']>(async (id) => {
    await repository.removeOutfit(id);
    setState((prev) => ({ ...prev, outfits: prev.outfits.filter((outfit) => outfit.id !== id) }));
  }, []);

  const getGarmentById = useCallback(
    (id: string) => state.garments.find((garment) => garment.id === id),
    [state.garments],
  );

  const getClosetItemById = useCallback(
    (id: string) => state.closetItems.find((item) => item.id === id),
    [state.closetItems],
  );

  const getListingById = useCallback(
    (id: string) => state.listings.find((listing) => listing.id === id),
    [state.listings],
  );

  const getFitEstimate = useCallback<AppStateContextValue['getFitEstimate']>(
    async (garmentId) => {
      if (!state.bodyProfile) return null;
      const garment = getGarmentById(garmentId);
      if (!garment) return null;

      const existing = state.fitEstimates.find(
        (estimate) => estimate.garmentId === garmentId && estimate.bodyProfileId === state.bodyProfile!.id,
      );
      if (existing) return existing;

      const result = estimateFit(garment, state.bodyProfile);
      const record: FitEstimate = {
        id: generateId('fit'),
        garmentId,
        bodyProfileId: state.bodyProfile.id,
        verdict: result.verdict,
        reasons: result.reasons,
        createdAt: new Date().toISOString(),
      };
      await repository.addFitEstimate(record);
      setState((prev) => ({ ...prev, fitEstimates: [record, ...prev.fitEstimates] }));
      return record;
    },
    [state.bodyProfile, state.fitEstimates, getGarmentById],
  );

  const generateTryOn = useCallback<AppStateContextValue['generateTryOn']>(
    async ({ garmentId, additionalClosetItemIds }) => {
      if (!state.bodyProfile) {
        throw new VirtualTryOnError('Create a body profile before generating a try-on.');
      }
      const primaryGarment = getGarmentById(garmentId);
      if (!primaryGarment) {
        throw new VirtualTryOnError('That garment could not be found.');
      }

      const additionalGarments = additionalClosetItemIds
        .map((itemId) => getClosetItemById(itemId))
        .filter((item): item is ClosetItem => !!item)
        .map((item) => (item.garmentId ? getGarmentById(item.garmentId) : undefined))
        .filter((garment): garment is Garment => !!garment);

      const now = new Date().toISOString();
      let pending: TryOnGeneration = {
        id: generateId('generation'),
        bodyProfileId: state.bodyProfile.id,
        primaryGarmentId: garmentId,
        additionalClosetItemIds,
        referenceImageUri: state.bodyProfile.referencePhotoUri ?? '',
        resultImageUri: '',
        status: 'pending',
        isMock: true,
        providerId: 'pending',
        savedAsLook: false,
        createdAt: now,
      };
      await repository.addGeneration(pending);
      setState((prev) => ({ ...prev, generations: [pending, ...prev.generations] }));

      const provider = getVirtualTryOnProvider();
      try {
        const result = await provider.generate({
          bodyProfile: state.bodyProfile,
          primaryGarment,
          additionalGarments,
        });
        const patch: Partial<TryOnGeneration> = {
          status: 'success',
          resultImageUri: result.resultImageUri,
          isMock: result.isMock,
          providerId: result.providerId,
        };
        await repository.updateGeneration(pending.id, patch);
        pending = { ...pending, ...patch };
      } catch (error) {
        const message = error instanceof Error ? error.message : 'Something went wrong generating this try-on.';
        const patch: Partial<TryOnGeneration> = { status: 'error', errorMessage: message };
        await repository.updateGeneration(pending.id, patch);
        pending = { ...pending, ...patch };
      }

      setState((prev) => ({
        ...prev,
        generations: prev.generations.map((generation) => (generation.id === pending.id ? pending : generation)),
      }));

      if (pending.status === 'error') {
        throw new VirtualTryOnError(pending.errorMessage ?? 'Try-on failed.');
      }
      return pending;
    },
    [state.bodyProfile, getGarmentById, getClosetItemById],
  );

  const toggleSaveLook = useCallback<AppStateContextValue['toggleSaveLook']>(async (generationId) => {
    setState((prev) => {
      const target = prev.generations.find((generation) => generation.id === generationId);
      if (!target) return prev;
      const nextValue = !target.savedAsLook;
      repository.updateGeneration(generationId, { savedAsLook: nextValue });
      return {
        ...prev,
        generations: prev.generations.map((generation) =>
          generation.id === generationId ? { ...generation, savedAsLook: nextValue } : generation,
        ),
      };
    });
  }, []);

  const removeGeneration = useCallback<AppStateContextValue['removeGeneration']>(async (id) => {
    await repository.removeGeneration(id);
    setState((prev) => ({ ...prev, generations: prev.generations.filter((generation) => generation.id !== id) }));
  }, []);

  const addComparison = useCallback<AppStateContextValue['addComparison']>(async (name, generationIds) => {
    const comparison: Comparison = {
      id: generateId('comparison'),
      name,
      entries: generationIds.map((generationId) => ({
        generationId,
        appearanceRating: 3,
        versatilityRating: 3,
      })),
      createdAt: new Date().toISOString(),
    };
    await repository.addComparison(comparison);
    setState((prev) => ({ ...prev, comparisons: [comparison, ...prev.comparisons] }));
    return comparison;
  }, []);

  const updateComparison = useCallback<AppStateContextValue['updateComparison']>(async (id, patch) => {
    await repository.updateComparison(id, patch);
    setState((prev) => ({
      ...prev,
      comparisons: prev.comparisons.map((comparison) => (comparison.id === id ? { ...comparison, ...patch } : comparison)),
    }));
  }, []);

  const removeComparison = useCallback<AppStateContextValue['removeComparison']>(async (id) => {
    await repository.removeComparison(id);
    setState((prev) => ({ ...prev, comparisons: prev.comparisons.filter((comparison) => comparison.id !== id) }));
  }, []);

  const deleteAllUserData = useCallback(async () => {
    await repository.deleteAllUserData();
    setState({ ...EMPTY_STATE, isLoading: false });
  }, []);

  const value = useMemo<AppStateContextValue>(
    () => ({
      ...state,
      refresh,
      completeOnboarding,
      saveBodyProfile,
      addListing,
      addManualClosetItem,
      updateClosetItem,
      removeClosetItem,
      addOutfit,
      removeOutfit,
      generateTryOn,
      toggleSaveLook,
      removeGeneration,
      getFitEstimate,
      addComparison,
      updateComparison,
      removeComparison,
      deleteAllUserData,
      getGarmentById,
      getClosetItemById,
      getListingById,
    }),
    [
      state,
      refresh,
      completeOnboarding,
      saveBodyProfile,
      addListing,
      addManualClosetItem,
      updateClosetItem,
      removeClosetItem,
      addOutfit,
      removeOutfit,
      generateTryOn,
      toggleSaveLook,
      removeGeneration,
      getFitEstimate,
      addComparison,
      updateComparison,
      removeComparison,
      deleteAllUserData,
      getGarmentById,
      getClosetItemById,
      getListingById,
    ],
  );

  return <AppStateContext.Provider value={value}>{children}</AppStateContext.Provider>;
}

export function useAppState(): AppStateContextValue {
  const context = useContext(AppStateContext);
  if (!context) {
    throw new Error('useAppState must be used within an AppStateProvider');
  }
  return context;
}
