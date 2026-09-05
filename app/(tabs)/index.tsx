import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';
import { Button, Card, EmptyState, GarmentCard, ScreenContainer, SectionHeader, Wordmark } from '@/components';
import { useAppState } from '@/context/AppStateContext';
import { colors, spacing, typography } from '@/theme';
import { CLOSET_CATEGORY_LABELS } from '@/lib/garmentVisuals';

export default function HomeScreen() {
  const { bodyProfile, generations, closetItems, getGarmentById } = useAppState();

  const recentGenerations = [...generations]
    .sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1))
    .slice(0, 6);
  const savedLooks = generations.filter((generation) => generation.savedAsLook);
  const closetPreview = closetItems.slice(0, 6);

  return (
    <ScreenContainer>
      <View style={styles.header}>
        <Wordmark size="lg" />
        <Text style={styles.greeting}>
          {bodyProfile ? `Ready for another find, ${bodyProfile.name.split(' ')[0]}?` : 'Welcome back.'}
        </Text>
      </View>

      <Button
        label="Try a new item"
        size="lg"
        fullWidth
        onPress={() => router.push('/add-listing')}
        style={styles.cta}
      />

      <SectionHeader title="Recent generations" />
      {recentGenerations.length === 0 ? (
        <Card>
          <EmptyState
            emoji="✨"
            title="No try-ons yet"
            message="Add a secondhand listing to see yourself wearing it."
            actionLabel="Try a new item"
            onAction={() => router.push('/add-listing')}
          />
        </Card>
      ) : (
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.hScroll}>
          {recentGenerations.map((generation) => {
            const garment = getGarmentById(generation.primaryGarmentId);
            return (
              <GarmentCard
                key={generation.id}
                imageUri={generation.status === 'success' ? generation.resultImageUri : garment?.imageUri}
                category={garment?.category}
                title={garment ? `${garment.brand ?? 'Unbranded'}` : 'Try-on'}
                subtitle={generation.status === 'pending' ? 'Generating…' : generation.status === 'error' ? 'Failed' : 'Demo render'}
                onPress={() => router.push(`/generation/${generation.id}`)}
                width={140}
              />
            );
          })}
        </ScrollView>
      )}

      <SectionHeader title="Saved looks" actionLabel={savedLooks.length ? 'See all' : undefined} onAction={() => router.push('/(tabs)/profile')} />
      {savedLooks.length === 0 ? (
        <Card>
          <EmptyState emoji="💾" title="Nothing saved yet" message="Save a look from the Try-On Studio to find it here." />
        </Card>
      ) : (
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.hScroll}>
          {savedLooks.map((generation) => {
            const garment = getGarmentById(generation.primaryGarmentId);
            return (
              <GarmentCard
                key={generation.id}
                imageUri={generation.resultImageUri}
                category={garment?.category}
                title={garment ? `${garment.brand ?? 'Unbranded'}` : 'Saved look'}
                subtitle="Saved"
                onPress={() => router.push(`/generation/${generation.id}`)}
                width={140}
              />
            );
          })}
        </ScrollView>
      )}

      <SectionHeader title="Your closet" actionLabel="See all" onAction={() => router.push('/(tabs)/closet')} />
      {closetPreview.length === 0 ? (
        <Card>
          <EmptyState emoji="🧺" title="Your closet is empty" message="Items you add from listings will show up here." />
        </Card>
      ) : (
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.hScroll}>
          {closetPreview.map((item) => (
            <GarmentCard
              key={item.id}
              imageUri={item.imageUri}
              title={item.label}
              subtitle={CLOSET_CATEGORY_LABELS[item.category]}
              onPress={() => router.push('/(tabs)/closet')}
              width={128}
            />
          ))}
        </ScrollView>
      )}
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  header: {
    marginTop: spacing.sm,
    marginBottom: spacing.lg,
  },
  greeting: {
    ...typography.body,
    color: colors.creamMuted,
    marginTop: spacing.xs,
  },
  cta: {
    marginBottom: spacing.xl,
  },
  hScroll: {
    marginBottom: spacing.lg,
  },
});
