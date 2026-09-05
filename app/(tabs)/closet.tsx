import React, { useMemo, useState } from 'react';
import { ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { router } from 'expo-router';
import {
  Button,
  Card,
  Chip,
  EmptyState,
  GarmentCard,
  GarmentImage,
  ScreenContainer,
  SectionHeader,
} from '@/components';
import { useAppState } from '@/context/AppStateContext';
import { CLOSET_CATEGORY_LABELS } from '@/lib/garmentVisuals';
import { colors, spacing, typography } from '@/theme';
import { ClosetCategory } from '@/types';

const CATEGORY_FILTERS: (ClosetCategory | 'all')[] = ['all', 'tops', 'bottoms', 'dresses', 'jackets', 'shoes', 'accessories'];

export default function ClosetScreen() {
  const { closetItems, outfits, addOutfit, removeOutfit } = useAppState();
  const [filter, setFilter] = useState<ClosetCategory | 'all'>('all');
  const [selectMode, setSelectMode] = useState(false);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [outfitName, setOutfitName] = useState('');
  const [saving, setSaving] = useState(false);

  const filteredItems = useMemo(
    () => (filter === 'all' ? closetItems : closetItems.filter((item) => item.category === filter)),
    [closetItems, filter],
  );

  const toggleSelectMode = () => {
    setSelectMode((prev) => !prev);
    setSelectedIds([]);
    setOutfitName('');
  };

  const toggleItem = (id: string) => {
    setSelectedIds((prev) => (prev.includes(id) ? prev.filter((itemId) => itemId !== id) : [...prev, id]));
  };

  const handleSaveOutfit = async () => {
    if (!outfitName.trim() || selectedIds.length === 0) return;
    setSaving(true);
    try {
      await addOutfit(outfitName.trim(), selectedIds);
      setSelectMode(false);
      setSelectedIds([]);
      setOutfitName('');
    } finally {
      setSaving(false);
    }
  };

  return (
    <ScreenContainer>
      <View style={styles.headerRow}>
        <Text style={styles.title}>Digital Closet</Text>
        <Button
          label="Add item"
          variant="secondary"
          onPress={() => router.push('/closet/add-item')}
        />
      </View>

      <SectionHeader
        title="Saved outfits"
        actionLabel={selectMode ? 'Cancel' : 'New outfit'}
        onAction={toggleSelectMode}
      />
      {outfits.length === 0 && !selectMode ? (
        <Card style={styles.marginBottomLg}>
          <EmptyState emoji="👔" title="No outfits yet" message="Select a few closet items to save your first outfit." />
        </Card>
      ) : (
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.marginBottomLg}>
          {outfits.map((outfit) => {
            const items = outfit.closetItemIds
              .map((id) => closetItems.find((item) => item.id === id))
              .filter((item): item is NonNullable<typeof item> => !!item);
            return (
              <Card key={outfit.id} style={styles.outfitCard}>
                <View style={styles.outfitThumbs}>
                  {items.slice(0, 3).map((item) => (
                    <GarmentImage key={item.id} uri={item.imageUri} size={48} radius={10} />
                  ))}
                </View>
                <Text style={styles.outfitName} numberOfLines={1}>
                  {outfit.name}
                </Text>
                <Text style={styles.outfitMeta}>{items.length} item{items.length === 1 ? '' : 's'}</Text>
                <Button
                  label="Remove"
                  variant="ghost"
                  onPress={() => removeOutfit(outfit.id)}
                  style={styles.outfitRemove}
                />
              </Card>
            );
          })}
        </ScrollView>
      )}

      {selectMode ? (
        <Card style={styles.marginBottomLg}>
          <Text style={styles.selectHint}>
            Tap items below to add them, then name your outfit. {selectedIds.length} selected.
          </Text>
          <TextInput
            style={styles.input}
            placeholder="Outfit name, e.g. Thrifted Weekend"
            placeholderTextColor={colors.creamFaint}
            value={outfitName}
            onChangeText={setOutfitName}
          />
          <Button
            label="Save outfit"
            onPress={handleSaveOutfit}
            disabled={!outfitName.trim() || selectedIds.length === 0}
            loading={saving}
            fullWidth
            style={styles.saveOutfitButton}
          />
        </Card>
      ) : null}

      <SectionHeader title="All items" />
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.marginBottomMd}>
        {CATEGORY_FILTERS.map((category) => (
          <View key={category} style={styles.chipSpacing}>
            <Chip
              label={category === 'all' ? 'All' : CLOSET_CATEGORY_LABELS[category]}
              selected={filter === category}
              onPress={() => setFilter(category)}
            />
          </View>
        ))}
      </ScrollView>

      {filteredItems.length === 0 ? (
        <EmptyState
          emoji="🧵"
          title="Nothing here yet"
          message="Items you add from a listing or manually will appear in this category."
        />
      ) : (
        <View style={styles.grid}>
          {filteredItems.map((item) => (
            <GarmentCard
              key={item.id}
              imageUri={item.imageUri}
              title={item.label}
              subtitle={CLOSET_CATEGORY_LABELS[item.category]}
              selected={selectMode && selectedIds.includes(item.id)}
              onPress={() =>
                selectMode ? toggleItem(item.id) : router.push(`/closet/add-item?id=${item.id}`)
              }
              width={104}
            />
          ))}
        </View>
      )}
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: spacing.sm,
    marginBottom: spacing.lg,
  },
  title: {
    ...typography.h1,
    color: colors.cream,
  },
  marginBottomLg: {
    marginBottom: spacing.lg,
  },
  marginBottomMd: {
    marginBottom: spacing.md,
  },
  chipSpacing: {
    marginRight: spacing.xs,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  outfitCard: {
    width: 160,
    marginRight: spacing.sm,
  },
  outfitThumbs: {
    flexDirection: 'row',
    gap: spacing.xxs,
    marginBottom: spacing.xs,
  },
  outfitName: {
    ...typography.small,
    color: colors.cream,
    fontWeight: '600',
  },
  outfitMeta: {
    ...typography.caption,
    color: colors.creamMuted,
    marginBottom: spacing.xs,
  },
  outfitRemove: {
    paddingHorizontal: 0,
    alignItems: 'flex-start',
    minHeight: 28,
  },
  selectHint: {
    ...typography.small,
    color: colors.creamMuted,
    marginBottom: spacing.sm,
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
    marginBottom: spacing.sm,
  },
  saveOutfitButton: {},
});
