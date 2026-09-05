import React, { useMemo, useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { router } from 'expo-router';
import { Button, Card, EmptyState, GarmentCard, ScreenContainer, SectionHeader } from '@/components';
import { useAppState } from '@/context/AppStateContext';
import { GARMENT_CATEGORY_LABELS } from '@/lib/garmentVisuals';
import { colors, spacing, typography } from '@/theme';

const MAX_COMPARISON_ITEMS = 3;

export default function CompareScreen() {
  const { generations, comparisons, getGarmentById, addComparison } = useAppState();
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [name, setName] = useState('');
  const [creating, setCreating] = useState(false);

  const successfulGenerations = useMemo(
    () => generations.filter((generation) => generation.status === 'success'),
    [generations],
  );

  const toggleSelect = (id: string) => {
    setSelectedIds((prev) => {
      if (prev.includes(id)) return prev.filter((itemId) => itemId !== id);
      if (prev.length >= MAX_COMPARISON_ITEMS) return prev;
      return [...prev, id];
    });
  };

  const handleCreate = async () => {
    if (selectedIds.length < 2) return;
    setCreating(true);
    try {
      const comparison = await addComparison(
        name.trim() || `Comparison ${comparisons.length + 1}`,
        selectedIds,
      );
      setSelectedIds([]);
      setName('');
      router.push(`/comparison/${comparison.id}`);
    } finally {
      setCreating(false);
    }
  };

  return (
    <ScreenContainer>
      <Text style={styles.title}>Compare</Text>
      <Text style={styles.intro}>
        Line up two or three looks side by side. The score below is just a transparent blend of
        your own ratings, price, and fit confidence — not an objective judgment.
      </Text>

      <SectionHeader title="Saved comparisons" />
      {comparisons.length === 0 ? (
        <Card style={styles.marginBottomLg}>
          <EmptyState emoji="🔍" title="No comparisons yet" message="Build one below from your generated looks." />
        </Card>
      ) : (
        <View style={styles.marginBottomLg}>
          {comparisons.map((comparison) => (
            <Pressable key={comparison.id} onPress={() => router.push(`/comparison/${comparison.id}`)}>
              <Card style={styles.comparisonRow}>
                <Text style={styles.comparisonName}>{comparison.name}</Text>
                <Text style={styles.comparisonMeta}>
                  {comparison.entries.length} looks{comparison.bestLookGenerationId ? ' · Best look picked' : ''}
                </Text>
              </Card>
            </Pressable>
          ))}
        </View>
      )}

      <SectionHeader title="Build a new comparison" />
      {successfulGenerations.length < 2 ? (
        <EmptyState
          emoji="✨"
          title="Generate at least two looks"
          message="Try on a couple of items first, then come back to compare them."
        />
      ) : (
        <>
          <View style={styles.grid}>
            {successfulGenerations.map((generation) => {
              const garment = getGarmentById(generation.primaryGarmentId);
              return (
                <GarmentCard
                  key={generation.id}
                  imageUri={generation.resultImageUri}
                  category={garment?.category}
                  title={garment?.brand ?? 'Unbranded'}
                  subtitle={garment ? GARMENT_CATEGORY_LABELS[garment.category] : undefined}
                  selected={selectedIds.includes(generation.id)}
                  onPress={() => toggleSelect(generation.id)}
                  width={104}
                />
              );
            })}
          </View>

          {selectedIds.length >= 2 ? (
            <Card style={styles.createCard}>
              <TextInput
                style={styles.input}
                value={name}
                onChangeText={setName}
                placeholder="Name this comparison"
                placeholderTextColor={colors.creamFaint}
              />
              <Button
                label={`Compare ${selectedIds.length} looks`}
                onPress={handleCreate}
                loading={creating}
                fullWidth
              />
            </Card>
          ) : (
            <Text style={styles.helper}>Select {2 - selectedIds.length} more to compare (up to {MAX_COMPARISON_ITEMS}).</Text>
          )}
        </>
      )}
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  title: {
    ...typography.h1,
    color: colors.cream,
    marginTop: spacing.sm,
  },
  intro: {
    ...typography.body,
    color: colors.creamMuted,
    marginTop: spacing.xs,
    marginBottom: spacing.lg,
  },
  marginBottomLg: {
    marginBottom: spacing.lg,
  },
  comparisonRow: {
    marginBottom: spacing.sm,
  },
  comparisonName: {
    ...typography.bodyMedium,
    color: colors.cream,
  },
  comparisonMeta: {
    ...typography.caption,
    color: colors.creamMuted,
    marginTop: 2,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  createCard: {
    gap: spacing.sm,
  },
  input: {
    ...typography.body,
    color: colors.cream,
    backgroundColor: colors.charcoal700,
    borderRadius: 12,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.sm,
    borderWidth: 1,
    borderColor: colors.border,
  },
  helper: {
    ...typography.small,
    color: colors.creamMuted,
  },
});
