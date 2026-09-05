import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { colors } from '@/theme';

interface WordmarkProps {
  size?: 'sm' | 'md' | 'lg';
  withTagline?: boolean;
}

const SIZE_MAP: Record<NonNullable<WordmarkProps['size']>, number> = {
  sm: 18,
  md: 24,
  lg: 36,
};

/**
 * Original, text-only Rewear wordmark — no borrowed logo shapes or type.
 * "Re" sits in warm off-white, "wear" in the muted sage accent, set in a
 * single tight, lower-case word to read as a fashion app, not a dashboard.
 */
export function Wordmark({ size = 'md', withTagline = false }: WordmarkProps) {
  const fontSize = SIZE_MAP[size];
  return (
    <View>
      <Text style={[styles.text, { fontSize }]}>
        <Text style={styles.re}>re</Text>
        <Text style={styles.wear}>wear</Text>
      </Text>
      {withTagline ? (
        <Text style={styles.tagline}>See yourself in secondhand clothes before somebody else buys them.</Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  text: {
    fontWeight: '800',
    letterSpacing: -0.5,
  },
  re: {
    color: colors.cream,
  },
  wear: {
    color: colors.green,
  },
  tagline: {
    marginTop: 4,
    fontSize: 13,
    lineHeight: 18,
    color: colors.creamMuted,
  },
});
