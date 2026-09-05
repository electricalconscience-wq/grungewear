import { colors } from '@/theme';
import { ClosetCategory, GarmentCategory } from '@/types';

/**
 * The prototype has no bundled photography and never scrapes source sites for
 * images, so garments and generations that don't have a real user-supplied
 * photo fall back to a stylized, color-coded placeholder card instead of a
 * blank box. Any `imageUri` beginning with "mock://" is treated as one of
 * these placeholders by the image-rendering components.
 */
export const MOCK_URI_SCHEME = 'mock://';

export function isMockUri(uri?: string | null): boolean {
  return !!uri && uri.startsWith(MOCK_URI_SCHEME);
}

export function makeMockUri(category: string, seed: string): string {
  return `${MOCK_URI_SCHEME}${category}/${seed}`;
}

interface GarmentVisual {
  emoji: string;
  background: string;
  label: string;
}

const GARMENT_VISUALS: Record<GarmentCategory, GarmentVisual> = {
  top: { emoji: '👕', background: colors.greenSoft, label: 'Top' },
  pants: { emoji: '👖', background: colors.charcoal700, label: 'Pants' },
  shorts: { emoji: '🩳', background: colors.claySoft, label: 'Shorts' },
  dress: { emoji: '👗', background: colors.greenSoft, label: 'Dress' },
  jacket: { emoji: '🧥', background: colors.charcoal700, label: 'Jacket' },
  shoes: { emoji: '👟', background: colors.claySoft, label: 'Shoes' },
};

const CLOSET_VISUALS: Record<ClosetCategory, GarmentVisual> = {
  tops: GARMENT_VISUALS.top,
  bottoms: GARMENT_VISUALS.pants,
  dresses: GARMENT_VISUALS.dress,
  jackets: GARMENT_VISUALS.jacket,
  shoes: GARMENT_VISUALS.shoes,
  accessories: { emoji: '🕶️', background: colors.charcoal700, label: 'Accessory' },
};

export function garmentVisual(category: GarmentCategory): GarmentVisual {
  return GARMENT_VISUALS[category];
}

export function closetVisual(category: ClosetCategory): GarmentVisual {
  return CLOSET_VISUALS[category];
}

export function garmentCategoryToClosetCategory(category: GarmentCategory): ClosetCategory {
  switch (category) {
    case 'top':
      return 'tops';
    case 'pants':
    case 'shorts':
      return 'bottoms';
    case 'dress':
      return 'dresses';
    case 'jacket':
      return 'jackets';
    case 'shoes':
      return 'shoes';
  }
}

export const GARMENT_CATEGORY_LABELS: Record<GarmentCategory, string> = {
  top: 'Top',
  pants: 'Pants',
  shorts: 'Shorts',
  dress: 'Dress',
  jacket: 'Jacket',
  shoes: 'Shoes',
};

export const CLOSET_CATEGORY_LABELS: Record<ClosetCategory, string> = {
  tops: 'Tops',
  bottoms: 'Bottoms',
  dresses: 'Dresses',
  jackets: 'Jackets',
  shoes: 'Shoes',
  accessories: 'Accessories',
};
