import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { colors, radii, spacing, typography } from '@/theme';
import { FitVerdict } from '@/types';

const VERDICT_META: Record<FitVerdict, { label: string; bg: string; fg: string }> = {
  likely_tight: { label: 'Likely tight', bg: colors.dangerSoft, fg: colors.danger },
  likely_regular: { label: 'Likely regular', bg: colors.greenSoft, fg: colors.green },
  likely_loose: { label: 'Likely loose', bg: colors.warningSoft, fg: colors.warning },
  insufficient_information: { label: 'Not enough info', bg: colors.charcoal700, fg: colors.creamMuted },
};

export function FitBadge({ verdict }: { verdict: FitVerdict }) {
  const meta = VERDICT_META[verdict];
  return (
    <View style={[styles.badge, { backgroundColor: meta.bg }]}>
      <Text style={[styles.label, { color: meta.fg }]}>{meta.label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    alignSelf: 'flex-start',
    paddingVertical: 4,
    paddingHorizontal: spacing.sm,
    borderRadius: radii.pill,
  },
  label: {
    ...typography.caption,
    fontWeight: '700',
  },
});
