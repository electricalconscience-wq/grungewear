import React, { useMemo, useState } from 'react';
import { StyleSheet, Text, TextInput, View } from 'react-native';
import { router } from 'expo-router';
import { Button, Card, Chip, PhotoPicker, ScreenContainer } from '@/components';
import { useAppState } from '@/context/AppStateContext';
import { GARMENT_CATEGORY_LABELS } from '@/lib/garmentVisuals';
import { colors, spacing, typography } from '@/theme';
import { GarmentCategory, GarmentCondition } from '@/types';

const CATEGORIES: GarmentCategory[] = ['top', 'pants', 'shorts', 'dress', 'jacket', 'shoes'];
const PLATFORMS = ['Vinted', 'Depop', 'eBay', 'In-person', 'Other'];
const CONDITIONS: { value: GarmentCondition; label: string }[] = [
  { value: 'new_with_tags', label: 'New with tags' },
  { value: 'very_good', label: 'Very good' },
  { value: 'good', label: 'Good' },
  { value: 'satisfactory', label: 'Satisfactory' },
];

const NEEDS_CHEST = new Set<GarmentCategory>(['top', 'jacket', 'dress']);
const NEEDS_WAIST = new Set<GarmentCategory>(['pants', 'shorts']);

export default function AddListingScreen() {
  const { addListing } = useAppState();

  const [platformLabel, setPlatformLabel] = useState(PLATFORMS[0]);
  const [url, setUrl] = useState('');
  const [screenshotUri, setScreenshotUri] = useState<string | undefined>();
  const [category, setCategory] = useState<GarmentCategory>('top');
  const [price, setPrice] = useState('');
  const [brand, setBrand] = useState('');
  const [size, setSize] = useState('');
  const [condition, setCondition] = useState<GarmentCondition>('good');
  const [showMeasurements, setShowMeasurements] = useState(false);
  const [chestCm, setChestCm] = useState('');
  const [waistCm, setWaistCm] = useState('');
  const [lengthCm, setLengthCm] = useState('');
  const [inseamCm, setInseamCm] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const isValid = useMemo(() => !!screenshotUri, [screenshotUri]);

  const handleSubmit = async () => {
    if (!isValid || !screenshotUri) {
      setError('Add a screenshot of the listing so Rewear has an image of the garment.');
      return;
    }
    setError(null);
    setSubmitting(true);
    try {
      const { garment } = await addListing({
        listing: {
          url: url.trim() || undefined,
          platformLabel,
          screenshotUri,
          price: price.trim() ? parseFloat(price) : undefined,
          currency: price.trim() ? 'USD' : undefined,
          brand: brand.trim() || undefined,
          size: size.trim() || undefined,
          condition,
        },
        garment: {
          category,
          imageUri: screenshotUri,
          croppedImageUri: screenshotUri,
          brand: brand.trim() || undefined,
          size: size.trim() || undefined,
          measurements: {
            chestCm: chestCm.trim() ? parseFloat(chestCm) : undefined,
            waistCm: waistCm.trim() ? parseFloat(waistCm) : undefined,
            lengthCm: lengthCm.trim() ? parseFloat(lengthCm) : undefined,
            inseamCm: inseamCm.trim() ? parseFloat(inseamCm) : undefined,
          },
        },
      });
      router.replace(`/try-on?garmentId=${garment.id}`);
    } catch {
      setError('Something went wrong saving this listing. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <ScreenContainer>
      <Text style={styles.intro}>
        Paste a link and/or add a screenshot. Rewear never fetches or scrapes the page for you —
        everything here comes from what you enter.
      </Text>

      <Card style={styles.card}>
        <Field label="Where is it from?">
          <View style={styles.chipRow}>
            {PLATFORMS.map((platform) => (
              <Chip key={platform} label={platform} selected={platformLabel === platform} onPress={() => setPlatformLabel(platform)} />
            ))}
          </View>
        </Field>

        <Field label="Listing URL (optional)">
          <TextInput
            style={styles.input}
            value={url}
            onChangeText={setUrl}
            placeholder="https://www.vinted.com/items/..."
            placeholderTextColor={colors.creamFaint}
            autoCapitalize="none"
            autoCorrect={false}
            keyboardType="url"
          />
        </Field>

        <Field label="Listing screenshot">
          <PhotoPicker uri={screenshotUri} onChange={setScreenshotUri} height={260} />
        </Field>
      </Card>

      <Card style={styles.card}>
        <Field label="Garment type">
          <View style={styles.chipRow}>
            {CATEGORIES.map((option) => (
              <Chip key={option} label={GARMENT_CATEGORY_LABELS[option]} selected={category === option} onPress={() => setCategory(option)} />
            ))}
          </View>
        </Field>

        <Field label="Price (optional)">
          <TextInput
            style={styles.input}
            value={price}
            onChangeText={setPrice}
            placeholder="e.g. 18"
            placeholderTextColor={colors.creamFaint}
            keyboardType="decimal-pad"
          />
        </Field>

        <View style={styles.row}>
          <View style={styles.rowItem}>
            <Field label="Brand (optional)">
              <TextInput
                style={styles.input}
                value={brand}
                onChangeText={setBrand}
                placeholder="e.g. Zara"
                placeholderTextColor={colors.creamFaint}
              />
            </Field>
          </View>
          <View style={styles.rowItem}>
            <Field label="Size (optional)">
              <TextInput
                style={styles.input}
                value={size}
                onChangeText={setSize}
                placeholder="e.g. M"
                placeholderTextColor={colors.creamFaint}
              />
            </Field>
          </View>
        </View>

        <Field label="Condition">
          <View style={styles.chipRow}>
            {CONDITIONS.map((option) => (
              <Chip key={option.value} label={option.label} selected={condition === option.value} onPress={() => setCondition(option.value)} />
            ))}
          </View>
        </Field>

        <Button
          label={showMeasurements ? 'Hide measurements' : 'Add measurements (optional)'}
          variant="ghost"
          onPress={() => setShowMeasurements((prev) => !prev)}
        />

        {showMeasurements ? (
          <View style={styles.measurements}>
            <Text style={styles.measurementHint}>
              Copy these from the listing description if the seller included them — they power the
              fit estimate later.
            </Text>
            {NEEDS_CHEST.has(category) ? (
              <Field label="Chest (cm)">
                <TextInput
                  style={styles.input}
                  value={chestCm}
                  onChangeText={setChestCm}
                  keyboardType="decimal-pad"
                  placeholder="e.g. 54"
                  placeholderTextColor={colors.creamFaint}
                />
              </Field>
            ) : null}
            {NEEDS_WAIST.has(category) ? (
              <>
                <Field label="Waist (cm)">
                  <TextInput
                    style={styles.input}
                    value={waistCm}
                    onChangeText={setWaistCm}
                    keyboardType="decimal-pad"
                    placeholder="e.g. 81"
                    placeholderTextColor={colors.creamFaint}
                  />
                </Field>
                <Field label="Inseam (cm)">
                  <TextInput
                    style={styles.input}
                    value={inseamCm}
                    onChangeText={setInseamCm}
                    keyboardType="decimal-pad"
                    placeholder="e.g. 81"
                    placeholderTextColor={colors.creamFaint}
                  />
                </Field>
              </>
            ) : null}
            <Field label="Length (cm)">
              <TextInput
                style={styles.input}
                value={lengthCm}
                onChangeText={setLengthCm}
                keyboardType="decimal-pad"
                placeholder="e.g. 70"
                placeholderTextColor={colors.creamFaint}
              />
            </Field>
          </View>
        ) : null}
      </Card>

      {error ? <Text style={styles.error}>{error}</Text> : null}

      <Button
        label="Continue to Try-On Studio"
        onPress={handleSubmit}
        loading={submitting}
        disabled={!isValid}
        fullWidth
        size="lg"
        style={styles.submit}
      />
    </ScreenContainer>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <View style={styles.field}>
      <Text style={styles.fieldLabel}>{label}</Text>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  intro: {
    ...typography.body,
    color: colors.creamMuted,
    marginTop: spacing.md,
    marginBottom: spacing.lg,
  },
  card: {
    marginBottom: spacing.lg,
    gap: spacing.md,
  },
  field: {
    gap: 6,
  },
  fieldLabel: {
    ...typography.caption,
    color: colors.creamMuted,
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
  chipRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.xs,
  },
  row: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  rowItem: {
    flex: 1,
  },
  measurements: {
    gap: spacing.md,
    marginTop: spacing.xs,
  },
  measurementHint: {
    ...typography.caption,
    color: colors.creamFaint,
  },
  error: {
    ...typography.small,
    color: colors.danger,
    marginBottom: spacing.sm,
  },
  submit: {
    marginTop: spacing.sm,
  },
});
