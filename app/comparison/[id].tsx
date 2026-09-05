import React, { useEffect, useState } from 'react';
import { Linking, StyleSheet, Text, View } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { Button, Card, EmptyState, FitBadge, GarmentImage, RatingStars, ScoreBadge, ScreenContainer } from '@/components';
import { useAppState } from '@/context/AppStateContext';
import { computeComparisonScores, ComparisonScoreInput } from '@/lib/comparisonScore';
import { GARMENT_CATEGORY_LABELS } from '@/lib/garmentVisuals';
import { colors, spacing, typography } from '@/theme';
import { FitEstimate } from '@/types';

export default function ComparisonDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { comparisons, generations, getGarmentById, getListingById, getFitEstimate, updateComparison } =
    useAppState();
  const comparison = comparisons.find((item) => item.id === id);
  const [fitByGarment, setFitByGarment] = useState<Record<string, FitEstimate>>({});

  const items = (comparison?.entries ?? []).map((entry) => {
    const generation = generations.find((g) => g.id === entry.generationId);
    const garment = generation ? getGarmentById(generation.primaryGarmentId) : undefined;
    const listing = garment?.listingId ? getListingById(garment.listingId) : undefined;
    return { entry, generation, garment, listing };
  });

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const map: Record<string, FitEstimate> = {};
      for (const item of items) {
        if (item.garment && !map[item.garment.id]) {
          const estimate = await getFitEstimate(item.garment.id);
          if (estimate) map[item.garment.id] = estimate;
        }
      }
      if (!cancelled) setFitByGarment(map);
    })();
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [comparison?.id, items.length]);

  if (!comparison) {
    return (
      <ScreenContainer>
        <EmptyState emoji="🔍" title="Comparison not found" message="It may have been removed." />
      </ScreenContainer>
    );
  }

  const scoreInputs: ComparisonScoreInput[] = items.map(({ entry, garment, listing }) => ({
    generationId: entry.generationId,
    appearanceRating: entry.appearanceRating,
    versatilityRating: entry.versatilityRating,
    price: listing?.price ?? null,
    fitVerdict: garment ? fitByGarment[garment.id]?.verdict ?? 'insufficient_information' : 'insufficient_information',
  }));
  const scores = computeComparisonScores(scoreInputs);

  const updateRating = (
    generationId: string,
    field: 'appearanceRating' | 'versatilityRating',
    value: number,
  ) => {
    const nextEntries = comparison.entries.map((entry) =>
      entry.generationId === generationId ? { ...entry, [field]: value } : entry,
    );
    updateComparison(comparison.id, { entries: nextEntries });
  };

  const markBest = (generationId: string) => {
    updateComparison(comparison.id, { bestLookGenerationId: generationId });
  };

  return (
    <ScreenContainer>
      <Text style={styles.title}>{comparison.name}</Text>
      <Text style={styles.disclaimer}>
        This score blends your own ratings with relative price and fit confidence for this
        comparison only — it is a helper, not an objective measure of quality.
      </Text>

      {items.map(({ entry, generation, garment, listing }) => {
        const score = scores.find((s) => s.generationId === entry.generationId);
        const isBest = comparison.bestLookGenerationId === entry.generationId;
        const fitEstimate = garment ? fitByGarment[garment.id] : undefined;

        return (
          <Card key={entry.generationId} style={[styles.card, isBest && styles.bestCard]}>
            <View style={styles.headerRow}>
              <GarmentImage uri={generation?.resultImageUri} category={garment?.category} size={72} />
              <View style={styles.info}>
                <Text style={styles.name}>{garment?.brand ?? 'Unbranded'}</Text>
                <Text style={styles.meta}>
                  {garment ? GARMENT_CATEGORY_LABELS[garment.category] : ''}
                  {listing?.size ? ` · Size ${listing.size}` : ''}
                </Text>
                <Text style={styles.meta}>
                  {listing?.price != null ? `$${listing.price}` : 'Price unknown'}
                  {listing?.platformLabel ? ` · ${listing.platformLabel}` : ''}
                </Text>
              </View>
              {score ? <ScoreBadge score={score.score} best={isBest} /> : null}
            </View>

            {fitEstimate ? (
              <View style={styles.fitRow}>
                <FitBadge verdict={fitEstimate.verdict} />
              </View>
            ) : null}

            <View style={styles.ratings}>
              <RatingStars
                label="Appearance"
                value={entry.appearanceRating}
                onChange={(value) => updateRating(entry.generationId, 'appearanceRating', value)}
              />
              <RatingStars
                label="Versatility"
                value={entry.versatilityRating}
                onChange={(value) => updateRating(entry.generationId, 'versatilityRating', value)}
              />
            </View>

            <View style={styles.actions}>
              {listing?.url ? (
                <Button
                  label="View listing"
                  variant="ghost"
                  onPress={() => Linking.openURL(listing.url!)}
                  style={styles.actionButton}
                />
              ) : (
                <View style={styles.actionButton} />
              )}
              <Button
                label={isBest ? 'Best look ✓' : 'Mark as best look'}
                variant={isBest ? 'secondary' : 'primary'}
                onPress={() => markBest(entry.generationId)}
                style={styles.actionButton}
              />
            </View>
          </Card>
        );
      })}
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  title: {
    ...typography.h1,
    color: colors.cream,
    marginTop: spacing.sm,
  },
  disclaimer: {
    ...typography.small,
    color: colors.creamMuted,
    marginTop: spacing.xs,
    marginBottom: spacing.lg,
  },
  card: {
    marginBottom: spacing.lg,
    gap: spacing.sm,
  },
  bestCard: {
    borderColor: colors.green,
  },
  headerRow: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  info: {
    flex: 1,
    justifyContent: 'center',
    gap: 2,
  },
  name: {
    ...typography.h3,
    color: colors.cream,
  },
  meta: {
    ...typography.small,
    color: colors.creamMuted,
  },
  fitRow: {
    flexDirection: 'row',
  },
  ratings: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: spacing.lg,
  },
  actions: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginTop: spacing.xs,
  },
  actionButton: {
    flex: 1,
  },
});
