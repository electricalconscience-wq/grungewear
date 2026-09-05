import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { GarmentImage } from './GarmentImage';
import { colors, radii, spacing, typography } from '@/theme';
import { GarmentCategory } from '@/types';

interface GarmentCardProps {
  imageUri?: string;
  category?: GarmentCategory;
  title: string;
  subtitle?: string;
  priceLabel?: string;
  selected?: boolean;
  onPress?: () => void;
  width?: number;
}

export function GarmentCard({
  imageUri,
  category,
  title,
  subtitle,
  priceLabel,
  selected,
  onPress,
  width = 152,
}: GarmentCardProps) {
  return (
    <Pressable
      onPress={onPress}
      style={[styles.card, { width }, selected && styles.selected]}
      accessibilityRole={onPress ? 'button' : undefined}
    >
      <GarmentImage uri={imageUri} category={category} size={width - spacing.sm * 2} radius={radii.md} />
      <View style={styles.info}>
        <Text style={styles.title} numberOfLines={1}>
          {title}
        </Text>
        {subtitle ? (
          <Text style={styles.subtitle} numberOfLines={1}>
            {subtitle}
          </Text>
        ) : null}
        {priceLabel ? <Text style={styles.price}>{priceLabel}</Text> : null}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.charcoal800,
    borderRadius: radii.lg,
    padding: spacing.sm,
    marginRight: spacing.sm,
    marginBottom: spacing.sm,
    borderWidth: 1,
    borderColor: colors.border,
  },
  selected: {
    borderColor: colors.green,
    borderWidth: 2,
  },
  info: {
    marginTop: spacing.xs,
    gap: 2,
  },
  title: {
    ...typography.small,
    color: colors.cream,
    fontWeight: '600',
  },
  subtitle: {
    ...typography.caption,
    color: colors.creamMuted,
  },
  price: {
    ...typography.caption,
    color: colors.clay,
    fontWeight: '700',
  },
});
