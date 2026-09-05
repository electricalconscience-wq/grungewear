import React from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';
import { colors, radii, spacing, typography } from '@/theme';

interface ChipProps {
  label: string;
  selected?: boolean;
  onPress?: () => void;
  tone?: 'default' | 'accent' | 'danger' | 'warning';
}

export function Chip({ label, selected = false, onPress, tone = 'default' }: ChipProps) {
  const toneColor = TONE_COLORS[tone];
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole={onPress ? 'button' : undefined}
      accessibilityState={onPress ? { selected } : undefined}
      style={[
        styles.chip,
        selected && { backgroundColor: toneColor.bg, borderColor: toneColor.border },
        !selected && styles.unselected,
      ]}
    >
      <Text style={[styles.label, selected && { color: toneColor.text }]}>{label}</Text>
    </Pressable>
  );
}

const TONE_COLORS = {
  default: { bg: colors.greenSoft, border: colors.green, text: colors.green },
  accent: { bg: colors.greenSoft, border: colors.green, text: colors.green },
  danger: { bg: colors.dangerSoft, border: colors.danger, text: colors.danger },
  warning: { bg: colors.warningSoft, border: colors.warning, text: colors.warning },
} as const;

const styles = StyleSheet.create({
  chip: {
    paddingVertical: spacing.xxs + 2,
    paddingHorizontal: spacing.sm,
    borderRadius: radii.pill,
    borderWidth: 1,
    borderColor: colors.border,
  },
  unselected: {
    backgroundColor: colors.charcoal700,
  },
  label: {
    ...typography.caption,
    color: colors.creamMuted,
  },
});
