import React from 'react';
import { Alert, StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';
import { Button, Card, EmptyState, GarmentCard, ScreenContainer, SectionHeader } from '@/components';
import { useAppState } from '@/context/AppStateContext';
import { colors, spacing, typography } from '@/theme';

const FIT_LABELS: Record<string, string> = {
  slim: 'Slim',
  regular: 'Regular',
  oversized: 'Oversized',
};

export default function ProfileScreen() {
  const { userProfile, bodyProfile, generations, deleteAllUserData, getGarmentById } = useAppState();
  const savedLooks = generations.filter((generation) => generation.savedAsLook);

  const handleDeleteData = () => {
    Alert.alert(
      'Delete all your data?',
      'This permanently removes your body profile, reference photo, closet, and every saved look from this device. This cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete everything',
          style: 'destructive',
          onPress: async () => {
            await deleteAllUserData();
            router.replace('/onboarding');
          },
        },
      ],
    );
  };

  return (
    <ScreenContainer>
      <Text style={styles.title}>Profile</Text>

      <Card style={styles.marginBottomLg}>
        <View style={styles.profileHeader}>
          <Text style={styles.name}>{bodyProfile?.name ?? userProfile?.displayName ?? 'You'}</Text>
          <Button label="Edit" variant="ghost" onPress={() => router.push('/body-profile')} />
        </View>
        {bodyProfile ? (
          <>
            <Text style={styles.detail}>{bodyProfile.heightCm} cm{bodyProfile.weightKg ? ` · ${bodyProfile.weightKg} kg` : ''}</Text>
            <Text style={styles.detail}>
              Top {bodyProfile.usualTopSize} · Bottom {bodyProfile.usualBottomSize} · {FIT_LABELS[bodyProfile.fitPreference]} fit
            </Text>
          </>
        ) : (
          <Text style={styles.detail}>No body profile yet.</Text>
        )}
      </Card>

      <SectionHeader title="Saved looks" />
      {savedLooks.length === 0 ? (
        <Card style={styles.marginBottomLg}>
          <EmptyState emoji="💾" title="Nothing saved yet" message="Save a look from the Try-On Studio to keep it here." />
        </Card>
      ) : (
        <View style={styles.grid}>
          {savedLooks.map((generation) => {
            const garment = getGarmentById(generation.primaryGarmentId);
            return (
              <GarmentCard
                key={generation.id}
                imageUri={generation.resultImageUri}
                category={garment?.category}
                title={garment?.brand ?? 'Saved look'}
                onPress={() => router.push(`/generation/${generation.id}`)}
                width={104}
              />
            );
          })}
        </View>
      )}

      <SectionHeader title="Privacy" />
      <Card style={styles.marginBottomLg}>
        <Text style={styles.privacyText}>
          Your reference photo and generated looks are stored only on this device for this
          prototype — nothing is uploaded anywhere unless you connect a real image-generation
          provider. Rewear never runs face recognition or tries to infer anything about you from
          your photo, and your images are never used to train any model by default.
        </Text>
        <Button label="Delete all my data" variant="danger" onPress={handleDeleteData} style={styles.deleteButton} />
      </Card>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  title: {
    ...typography.h1,
    color: colors.cream,
    marginTop: spacing.sm,
    marginBottom: spacing.lg,
  },
  marginBottomLg: {
    marginBottom: spacing.lg,
  },
  profileHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.xs,
  },
  name: {
    ...typography.h2,
    color: colors.cream,
  },
  detail: {
    ...typography.small,
    color: colors.creamMuted,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  privacyText: {
    ...typography.small,
    color: colors.creamMuted,
    marginBottom: spacing.md,
  },
  deleteButton: {},
});
