import React, { useEffect, useState } from 'react';
import { Alert, Linking, StyleSheet, Text, View } from 'react-native';
import { File, Paths } from 'expo-file-system';
import * as Sharing from 'expo-sharing';
import { router, useLocalSearchParams } from 'expo-router';
import { BeforeAfterSlider, Button, Card, EmptyState, FitBadge, ScreenContainer } from '@/components';
import { useAppState } from '@/context/AppStateContext';
import { GARMENT_CATEGORY_LABELS } from '@/lib/garmentVisuals';
import { colors, spacing, typography } from '@/theme';
import { FitEstimate } from '@/types';

export default function GenerationDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { generations, getGarmentById, getListingById, getFitEstimate, toggleSaveLook, removeGeneration } =
    useAppState();
  const [sharing, setSharing] = useState(false);
  const [fitEstimate, setFitEstimate] = useState<FitEstimate | null>(null);

  const generation = generations.find((item) => item.id === id);
  const garment = generation ? getGarmentById(generation.primaryGarmentId) : undefined;
  const listing = garment?.listingId ? getListingById(garment.listingId) : undefined;

  useEffect(() => {
    if (garment) {
      getFitEstimate(garment.id).then(setFitEstimate);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [garment?.id]);

  if (!generation) {
    return (
      <ScreenContainer>
        <EmptyState emoji="🔍" title="Look not found" message="It may have been removed." />
      </ScreenContainer>
    );
  }

  const handleShare = async () => {
    if (generation.isMock) {
      Alert.alert('Demo render', 'This is a local demo image — nothing real to export yet.');
      return;
    }
    setSharing(true);
    try {
      const file = await File.downloadFileAsync(generation.resultImageUri, Paths.cache);
      if (await Sharing.isAvailableAsync()) {
        await Sharing.shareAsync(file.uri);
      }
    } catch {
      Alert.alert('Could not share', 'Something went wrong preparing this image.');
    } finally {
      setSharing(false);
    }
  };

  const handleRemove = () => {
    Alert.alert('Remove this look?', 'This will delete the generated image from your saved looks.', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Remove',
        style: 'destructive',
        onPress: async () => {
          await removeGeneration(generation.id);
          router.back();
        },
      },
    ]);
  };

  return (
    <ScreenContainer>
      <BeforeAfterSlider
        beforeUri={generation.referenceImageUri}
        afterUri={generation.resultImageUri}
        isMock={generation.isMock}
      />

      {garment ? (
        <Card style={styles.card}>
          <Text style={styles.title}>{garment.brand ?? 'Unbranded'}</Text>
          <Text style={styles.subtitle}>
            {GARMENT_CATEGORY_LABELS[garment.category]}
            {garment.size ? ` · Size ${garment.size}` : ''}
            {listing?.price != null ? ` · $${listing.price}` : ''}
          </Text>
          {listing?.url ? (
            <Text style={styles.link} onPress={() => Linking.openURL(listing.url!)}>
              View original listing ↗
            </Text>
          ) : null}
        </Card>
      ) : null}

      {fitEstimate ? (
        <Card style={styles.card}>
          <View style={styles.fitHeader}>
            <Text style={styles.title}>Estimated physical fit</Text>
            <FitBadge verdict={fitEstimate.verdict} />
          </View>
          {fitEstimate.reasons.map((reason, index) => (
            <Text key={index} style={styles.subtitle}>
              {reason}
            </Text>
          ))}
        </Card>
      ) : null}

      <View style={styles.actions}>
        <Button
          label={generation.savedAsLook ? 'Saved ✓' : 'Save look'}
          variant={generation.savedAsLook ? 'secondary' : 'primary'}
          onPress={() => toggleSaveLook(generation.id)}
          style={styles.actionButton}
        />
        <Button label="Share" variant="secondary" onPress={handleShare} loading={sharing} style={styles.actionButton} />
      </View>

      {garment ? (
        <Button
          label="Try this again"
          variant="ghost"
          onPress={() => router.push(`/try-on?garmentId=${garment.id}`)}
          style={styles.tryAgain}
        />
      ) : null}

      <Button label="Remove this look" variant="danger" onPress={handleRemove} style={styles.remove} />
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  card: {
    marginTop: spacing.lg,
    gap: 4,
  },
  title: {
    ...typography.h3,
    color: colors.cream,
  },
  subtitle: {
    ...typography.small,
    color: colors.creamMuted,
  },
  link: {
    ...typography.small,
    color: colors.green,
    fontWeight: '600',
    marginTop: spacing.xs,
  },
  fitHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  actions: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginTop: spacing.lg,
  },
  actionButton: {
    flex: 1,
  },
  tryAgain: {
    marginTop: spacing.md,
  },
  remove: {
    marginTop: spacing.sm,
  },
});
