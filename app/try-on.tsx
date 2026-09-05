import React, { useEffect, useMemo, useState } from 'react';
import { Alert, Linking, ScrollView, StyleSheet, Text, View } from 'react-native';
import { File, Paths } from 'expo-file-system';
import * as Sharing from 'expo-sharing';
import { router, useLocalSearchParams } from 'expo-router';
import {
  BeforeAfterSlider,
  Button,
  Card,
  EmptyState,
  FitBadge,
  GarmentCard,
  GarmentImage,
  ScreenContainer,
  SectionHeader,
} from '@/components';
import { useAppState } from '@/context/AppStateContext';
import { GARMENT_CATEGORY_LABELS } from '@/lib/garmentVisuals';
import { colors, spacing, typography } from '@/theme';
import { FitEstimate } from '@/types';

export default function TryOnStudioScreen() {
  const { garmentId: garmentIdParam } = useLocalSearchParams<{ garmentId?: string }>();
  const {
    bodyProfile,
    garments,
    closetItems,
    generations,
    getGarmentById,
    getListingById,
    getFitEstimate,
    generateTryOn,
    toggleSaveLook,
  } = useAppState();

  const [selectedGarmentId, setSelectedGarmentId] = useState<string | undefined>(garmentIdParam);
  const [additionalIds, setAdditionalIds] = useState<string[]>([]);
  const [busy, setBusy] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [activeGenerationId, setActiveGenerationId] = useState<string | null>(null);
  const [fitEstimate, setFitEstimate] = useState<FitEstimate | null>(null);
  const [sharing, setSharing] = useState(false);

  const garment = selectedGarmentId ? getGarmentById(selectedGarmentId) : undefined;
  const listing = garment?.listingId ? getListingById(garment.listingId) : undefined;
  const activeGeneration = generations.find((generation) => generation.id === activeGenerationId) ?? null;

  const closetOptions = useMemo(
    () => closetItems.filter((item) => item.garmentId !== selectedGarmentId),
    [closetItems, selectedGarmentId],
  );

  useEffect(() => {
    let cancelled = false;
    if (garment && bodyProfile) {
      getFitEstimate(garment.id).then((estimate) => {
        if (!cancelled) setFitEstimate(estimate);
      });
    }
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [garment?.id, bodyProfile?.id]);

  if (!selectedGarmentId || !garment) {
    return (
      <ScreenContainer>
        <SectionHeader title="Choose a garment to try on" />
        {garments.length === 0 ? (
          <EmptyState
            emoji="🧥"
            title="No garments yet"
            message="Add a listing first, then come back here to try it on."
            actionLabel="Add a listing"
            onAction={() => router.push('/add-listing')}
          />
        ) : (
          <View style={styles.grid}>
            {garments.map((item) => (
              <GarmentCard
                key={item.id}
                imageUri={item.imageUri}
                category={item.category}
                title={item.brand ?? 'Unbranded'}
                subtitle={GARMENT_CATEGORY_LABELS[item.category]}
                onPress={() => setSelectedGarmentId(item.id)}
                width={110}
              />
            ))}
          </View>
        )}
      </ScreenContainer>
    );
  }

  const toggleAdditional = (id: string) => {
    setAdditionalIds((prev) => (prev.includes(id) ? prev.filter((itemId) => itemId !== id) : [...prev, id]));
  };

  const handleGenerate = async () => {
    setBusy(true);
    setErrorMessage(null);
    try {
      const generation = await generateTryOn({ garmentId: garment.id, additionalClosetItemIds: additionalIds });
      setActiveGenerationId(generation.id);
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : 'Something went wrong generating this try-on.');
    } finally {
      setBusy(false);
    }
  };

  const handleShare = async () => {
    if (!activeGeneration) return;
    if (activeGeneration.isMock) {
      Alert.alert(
        'Demo render',
        'This is a local demo image, so there is nothing to export yet. Connect a real provider to share an actual generated photo.',
      );
      return;
    }
    setSharing(true);
    try {
      const file = await File.downloadFileAsync(activeGeneration.resultImageUri, Paths.cache);
      if (await Sharing.isAvailableAsync()) {
        await Sharing.shareAsync(file.uri);
      } else {
        Alert.alert('Sharing unavailable', 'Sharing is not available on this device.');
      }
    } catch {
      Alert.alert('Could not share', 'Something went wrong preparing this image to share.');
    } finally {
      setSharing(false);
    }
  };

  return (
    <ScreenContainer>
      <Card style={styles.garmentCard}>
        <View style={styles.garmentRow}>
          <GarmentImage uri={garment.imageUri} category={garment.category} size={72} />
          <View style={styles.garmentInfo}>
            <Text style={styles.garmentTitle}>{garment.brand ?? 'Unbranded'}</Text>
            <Text style={styles.garmentSubtitle}>
              {GARMENT_CATEGORY_LABELS[garment.category]}
              {garment.size ? ` · Size ${garment.size}` : ''}
              {listing?.price != null ? ` · $${listing.price}` : ''}
            </Text>
            {listing?.url ? (
              <Text style={styles.link} onPress={() => Linking.openURL(listing.url!)}>
                View original listing ↗
              </Text>
            ) : null}
          </View>
        </View>
      </Card>

      {fitEstimate ? (
        <Card style={styles.fitCard}>
          <View style={styles.fitHeader}>
            <Text style={styles.fitTitle}>Estimated physical fit</Text>
            <FitBadge verdict={fitEstimate.verdict} />
          </View>
          {fitEstimate.reasons.map((reason, index) => (
            <Text key={index} style={styles.fitReason}>
              {reason}
            </Text>
          ))}
          <Text style={styles.fitDisclaimer}>
            This is a measurement-based estimate, separate from the image below — it is not a
            guarantee of how the item will actually fit.
          </Text>
        </Card>
      ) : null}

      <SectionHeader title="Complete the outfit" />
      {closetOptions.length === 0 ? (
        <Text style={styles.helper}>Your closet is empty — add items to combine them here.</Text>
      ) : (
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.hScroll}>
          {closetOptions.map((item) => (
            <GarmentCard
              key={item.id}
              imageUri={item.imageUri}
              title={item.label}
              selected={additionalIds.includes(item.id)}
              onPress={() => toggleAdditional(item.id)}
              width={104}
            />
          ))}
        </ScrollView>
      )}

      {!bodyProfile?.referencePhotoUri ? (
        <Card style={styles.warnCard}>
          <Text style={styles.warnText}>
            Add a full-body reference photo to your Body Profile before generating a try-on.
          </Text>
          <Button label="Go to Body Profile" variant="secondary" onPress={() => router.push('/body-profile')} />
        </Card>
      ) : (
        <Button
          label={activeGeneration?.status === 'success' ? 'Generate again' : 'Generate Try-On'}
          onPress={handleGenerate}
          loading={busy}
          fullWidth
          size="lg"
          style={styles.generateButton}
        />
      )}

      {errorMessage ? (
        <Card style={styles.errorCard}>
          <Text style={styles.errorTitle}>Try-on failed</Text>
          <Text style={styles.errorText}>{errorMessage}</Text>
          <Button label="Try again" variant="secondary" onPress={handleGenerate} />
        </Card>
      ) : null}

      {busy && !activeGeneration ? (
        <Card style={styles.loadingCard}>
          <Text style={styles.loadingText}>Generating your look…</Text>
        </Card>
      ) : null}

      {activeGeneration?.status === 'success' ? (
        <View style={styles.resultSection}>
          <SectionHeader title="Your try-on" />
          <BeforeAfterSlider
            beforeUri={activeGeneration.referenceImageUri}
            afterUri={activeGeneration.resultImageUri}
            isMock={activeGeneration.isMock}
          />
          <View style={styles.resultActions}>
            <Button
              label={activeGeneration.savedAsLook ? 'Saved ✓' : 'Save look'}
              variant={activeGeneration.savedAsLook ? 'secondary' : 'primary'}
              onPress={() => toggleSaveLook(activeGeneration.id)}
              style={styles.resultActionButton}
            />
            <Button
              label="Share"
              variant="secondary"
              onPress={handleShare}
              loading={sharing}
              style={styles.resultActionButton}
            />
          </View>
        </View>
      ) : null}
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  garmentCard: {
    marginTop: spacing.sm,
    marginBottom: spacing.lg,
  },
  garmentRow: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  garmentInfo: {
    flex: 1,
    justifyContent: 'center',
  },
  garmentTitle: {
    ...typography.h3,
    color: colors.cream,
  },
  garmentSubtitle: {
    ...typography.small,
    color: colors.creamMuted,
    marginTop: 2,
  },
  link: {
    ...typography.small,
    color: colors.green,
    fontWeight: '600',
    marginTop: spacing.xs,
  },
  fitCard: {
    marginBottom: spacing.lg,
    gap: 6,
  },
  fitHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  fitTitle: {
    ...typography.bodyMedium,
    color: colors.cream,
  },
  fitReason: {
    ...typography.small,
    color: colors.creamMuted,
  },
  fitDisclaimer: {
    ...typography.caption,
    color: colors.creamFaint,
    marginTop: 4,
  },
  helper: {
    ...typography.small,
    color: colors.creamMuted,
    marginBottom: spacing.md,
  },
  hScroll: {
    marginBottom: spacing.lg,
  },
  warnCard: {
    gap: spacing.sm,
    marginBottom: spacing.lg,
  },
  warnText: {
    ...typography.small,
    color: colors.cream,
  },
  generateButton: {
    marginBottom: spacing.lg,
  },
  errorCard: {
    gap: spacing.sm,
    marginBottom: spacing.lg,
    borderColor: colors.danger,
  },
  errorTitle: {
    ...typography.bodyMedium,
    color: colors.danger,
  },
  errorText: {
    ...typography.small,
    color: colors.cream,
  },
  loadingCard: {
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  loadingText: {
    ...typography.body,
    color: colors.creamMuted,
  },
  resultSection: {
    marginTop: spacing.sm,
  },
  resultActions: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginTop: spacing.md,
  },
  resultActionButton: {
    flex: 1,
  },
});
