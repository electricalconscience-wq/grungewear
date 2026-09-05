import {
  ClosetItem,
  Comparison,
  Garment,
  ListingSource,
  Outfit,
  TryOnGeneration,
} from '@/types';
import { garmentCategoryToClosetCategory, makeMockUri } from '@/lib/garmentVisuals';

/**
 * Seed data for the local prototype: five realistic secondhand listings
 * spanning every garment category, a starter closet, two saved outfits, and
 * one demo try-on so Home/Comparison never open empty. Everything here is
 * fictional — no real Vinted listings, sellers, or images are used.
 */

const DEMO_BODY_PROFILE_ID = 'seed-body-profile';

export const seedListings: ListingSource[] = [
  {
    id: 'listing-1',
    url: 'https://example.com/listings/carhartt-workwear-tee',
    platformLabel: 'Vinted',
    price: 12,
    currency: 'USD',
    brand: 'Carhartt',
    size: 'M',
    condition: 'good',
    sellerNote: 'Some fading from wash, no holes or stains.',
    createdAt: '2026-08-20T09:00:00.000Z',
  },
  {
    id: 'listing-2',
    url: 'https://example.com/listings/levis-501-jeans',
    platformLabel: 'Vinted',
    price: 22,
    currency: 'USD',
    brand: "Levi's",
    size: '32x32',
    condition: 'very_good',
    sellerNote: 'Classic straight fit, barely worn.',
    createdAt: '2026-08-21T14:30:00.000Z',
  },
  {
    id: 'listing-3',
    url: 'https://example.com/listings/patagonia-better-sweater',
    platformLabel: 'Vinted',
    price: 38,
    currency: 'USD',
    brand: 'Patagonia',
    size: 'M',
    condition: 'very_good',
    sellerNote: 'Warm fleece, one small pull on the sleeve.',
    createdAt: '2026-08-22T18:15:00.000Z',
  },
  {
    id: 'listing-4',
    url: 'https://example.com/listings/new-balance-550',
    platformLabel: 'Depop',
    price: 45,
    currency: 'USD',
    brand: 'New Balance',
    size: 'US 9',
    condition: 'good',
    sellerNote: 'Light sole creasing, no odor.',
    createdAt: '2026-08-24T10:00:00.000Z',
  },
  {
    id: 'listing-5',
    url: 'https://example.com/listings/zara-wrap-midi-dress',
    platformLabel: 'Vinted',
    price: 18,
    currency: 'USD',
    brand: 'Zara',
    size: 'S',
    condition: 'satisfactory',
    sellerNote: 'Small mark near the hem, not very noticeable.',
    createdAt: '2026-08-25T12:00:00.000Z',
  },
];

export const seedGarments: Garment[] = [
  {
    id: 'garment-1',
    listingId: 'listing-1',
    category: 'top',
    imageUri: makeMockUri('top', '1'),
    brand: 'Carhartt',
    size: 'M',
    color: 'Faded moss green',
    measurements: { chestCm: 56, lengthCm: 71, shoulderCm: 50 },
    createdAt: '2026-08-20T09:05:00.000Z',
  },
  {
    id: 'garment-2',
    listingId: 'listing-2',
    category: 'pants',
    imageUri: makeMockUri('pants', '2'),
    brand: "Levi's",
    size: '32x32',
    color: 'Indigo',
    measurements: { waistCm: 41, inseamCm: 81, hipCm: 52 },
    createdAt: '2026-08-21T14:35:00.000Z',
  },
  {
    id: 'garment-3',
    listingId: 'listing-3',
    category: 'jacket',
    imageUri: makeMockUri('jacket', '3'),
    brand: 'Patagonia',
    size: 'M',
    color: 'Forest green',
    measurements: { chestCm: 58, lengthCm: 68, shoulderCm: 51 },
    createdAt: '2026-08-22T18:20:00.000Z',
  },
  {
    id: 'garment-4',
    listingId: 'listing-4',
    category: 'shoes',
    imageUri: makeMockUri('shoes', '4'),
    brand: 'New Balance',
    size: 'US 9',
    color: 'Grey / white',
    // Shoes rarely list flat-lay body measurements — left mostly empty on
    // purpose so the fit estimator can demonstrate "insufficient information".
    measurements: {},
    createdAt: '2026-08-24T10:05:00.000Z',
  },
  {
    id: 'garment-5',
    listingId: 'listing-5',
    category: 'dress',
    imageUri: makeMockUri('dress', '5'),
    brand: 'Zara',
    size: 'S',
    color: 'Terracotta',
    measurements: { chestCm: 46, waistCm: 40, lengthCm: 98 },
    createdAt: '2026-08-25T12:05:00.000Z',
  },
];

export const seedClosetItems: ClosetItem[] = seedGarments.map((garment) => ({
  id: `closet-${garment.id}`,
  garmentId: garment.id,
  category: garmentCategoryToClosetCategory(garment.category),
  label: `${garment.brand ?? 'Unbranded'} ${garment.category}`,
  imageUri: garment.imageUri,
  brand: garment.brand,
  size: garment.size,
  source: 'listing',
  addedAt: garment.createdAt,
}));

export const seedManualClosetItem: ClosetItem = {
  id: 'closet-accessory-1',
  category: 'accessories',
  label: 'Tortoiseshell sunglasses',
  imageUri: makeMockUri('accessories', '1'),
  source: 'manual',
  addedAt: '2026-08-19T08:00:00.000Z',
};

export const seedOutfits: Outfit[] = [
  {
    id: 'outfit-1',
    name: 'Thrifted Weekend',
    closetItemIds: ['closet-garment-1', 'closet-garment-2', 'closet-garment-4'],
    createdAt: '2026-08-23T09:00:00.000Z',
  },
  {
    id: 'outfit-2',
    name: 'Brunch Ready',
    closetItemIds: ['closet-garment-5', 'closet-accessory-1'],
    createdAt: '2026-08-26T09:00:00.000Z',
  },
];

export const seedGenerations: TryOnGeneration[] = [
  {
    id: 'generation-1',
    bodyProfileId: DEMO_BODY_PROFILE_ID,
    primaryGarmentId: 'garment-1',
    additionalClosetItemIds: ['closet-garment-2'],
    referenceImageUri: makeMockUri('reference', 'demo'),
    resultImageUri: makeMockUri('result', 'demo-1'),
    status: 'success',
    isMock: true,
    providerId: 'mock-provider',
    savedAsLook: true,
    createdAt: '2026-08-23T09:10:00.000Z',
  },
  {
    id: 'generation-2',
    bodyProfileId: DEMO_BODY_PROFILE_ID,
    primaryGarmentId: 'garment-3',
    additionalClosetItemIds: ['closet-garment-2', 'closet-garment-4'],
    referenceImageUri: makeMockUri('reference', 'demo'),
    resultImageUri: makeMockUri('result', 'demo-2'),
    status: 'success',
    isMock: true,
    providerId: 'mock-provider',
    savedAsLook: false,
    createdAt: '2026-08-27T16:00:00.000Z',
  },
];

export const seedComparisons: Comparison[] = [];

export const SEED_DATA_VERSION = 2;
