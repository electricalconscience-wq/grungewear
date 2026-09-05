import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, spacing, typography } from '@/theme';

interface RatingStarsProps {
  value: number;
  onChange?: (value: number) => void;
  label?: string;
}

const STAR_COUNT = 5;

export function RatingStars({ value, onChange, label }: RatingStarsProps) {
  return (
    <View>
      {label ? <Text style={styles.label}>{label}</Text> : null}
      <View style={styles.row}>
        {Array.from({ length: STAR_COUNT }, (_, index) => {
          const filled = index < value;
          const star = index + 1;
          return (
            <Pressable
              key={star}
              disabled={!onChange}
              onPress={() => onChange?.(star)}
              hitSlop={6}
              accessibilityRole={onChange ? 'button' : undefined}
              accessibilityLabel={`${star} star${star > 1 ? 's' : ''}`}
            >
              <Text style={[styles.star, filled && styles.filled]}>{filled ? '★' : '☆'}</Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  label: {
    ...typography.caption,
    color: colors.creamMuted,
    marginBottom: 4,
  },
  row: {
    flexDirection: 'row',
    gap: spacing.xxs,
  },
  star: {
    fontSize: 20,
    color: colors.creamFaint,
  },
  filled: {
    color: colors.clay,
  },
});
