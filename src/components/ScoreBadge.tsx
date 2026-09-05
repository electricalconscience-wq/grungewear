import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { colors, radii, spacing, typography } from '@/theme';

interface ScoreBadgeProps {
  score: number;
  best?: boolean;
}

export function ScoreBadge({ score, best = false }: ScoreBadgeProps) {
  return (
    <View style={[styles.container, best && styles.best]}>
      <Text style={[styles.score, best && styles.bestText]}>{score}</Text>
      <Text style={[styles.suffix, best && styles.bestText]}>/100</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'baseline',
    alignSelf: 'flex-start',
    backgroundColor: colors.charcoal700,
    borderRadius: radii.pill,
    paddingVertical: 4,
    paddingHorizontal: spacing.sm,
    gap: 2,
  },
  best: {
    backgroundColor: colors.green,
  },
  score: {
    ...typography.bodyMedium,
    color: colors.cream,
  },
  suffix: {
    ...typography.caption,
    color: colors.creamMuted,
  },
  bestText: {
    color: colors.charcoal900,
  },
});
