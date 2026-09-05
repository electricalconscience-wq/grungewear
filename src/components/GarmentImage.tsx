import React from 'react';
import { Image, ImageStyle } from 'expo-image';
import { StyleProp, StyleSheet, Text, View, ViewStyle } from 'react-native';
import { colors, radii } from '@/theme';
import { isMockUri } from '@/lib/garmentVisuals';
import { GarmentCategory } from '@/types';

interface GarmentImageProps {
  uri?: string;
  category?: GarmentCategory;
  size?: number;
  width?: number;
  height?: number;
  radius?: number;
  style?: StyleProp<ViewStyle>;
}

const CATEGORY_VISUAL: Record<GarmentCategory, { emoji: string; background: string }> = {
  top: { emoji: '👕', background: colors.greenSoft },
  pants: { emoji: '👖', background: colors.charcoal700 },
  shorts: { emoji: '🩳', background: colors.claySoft },
  dress: { emoji: '👗', background: colors.greenSoft },
  jacket: { emoji: '🧥', background: colors.charcoal700 },
  shoes: { emoji: '👟', background: colors.claySoft },
};

function visualFromMockUri(uri: string): { emoji: string; background: string } {
  const withoutScheme = uri.replace('mock://', '');
  const [kind] = withoutScheme.split('/');
  if (kind in CATEGORY_VISUAL) {
    return CATEGORY_VISUAL[kind as GarmentCategory];
  }
  if (kind === 'reference') return { emoji: '🧍', background: colors.charcoal700 };
  if (kind === 'result') return { emoji: '🧍‍♂️', background: colors.greenSoft };
  if (kind === 'accessories') return { emoji: '🕶️', background: colors.charcoal700 };
  return { emoji: '🧵', background: colors.charcoal700 };
}

/**
 * Renders a real photo when given a real device/remote URI, or a stylized
 * color-coded placeholder for any `mock://` URI (seed data and demo
 * generations). Screens never need to know which kind they were given.
 */
export function GarmentImage({ uri, category, size = 96, width, height, radius, style }: GarmentImageProps) {
  const borderRadius = radius ?? radii.md;
  const dimensionStyle = { width: width ?? size, height: height ?? size, borderRadius };

  if (uri && !isMockUri(uri)) {
    return (
      <Image
        source={{ uri }}
        style={[styles.image, dimensionStyle, style as StyleProp<ImageStyle>]}
        contentFit="cover"
        transition={150}
      />
    );
  }

  const visual = uri ? visualFromMockUri(uri) : category ? CATEGORY_VISUAL[category] : { emoji: '🧵', background: colors.charcoal700 };

  const emojiSize = Math.max(20, Math.min(dimensionStyle.width, dimensionStyle.height) * 0.35);

  return (
    <View style={[styles.placeholder, dimensionStyle, { backgroundColor: visual.background }, style]}>
      <Text style={{ fontSize: emojiSize }}>{visual.emoji}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  image: {
    backgroundColor: colors.charcoal700,
  },
  placeholder: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});
