import React, { useMemo, useState } from 'react';
import { StyleSheet, Text, TextInput, View } from 'react-native';
import { router } from 'expo-router';
import { Button, Card, Chip, PhotoPicker, ScreenContainer, SectionHeader } from '@/components';
import { useAppState } from '@/context/AppStateContext';
import { colors, spacing, typography } from '@/theme';
import { FitPreference } from '@/types';

const FIT_OPTIONS: { value: FitPreference; label: string }[] = [
  { value: 'slim', label: 'Slim' },
  { value: 'regular', label: 'Regular' },
  { value: 'oversized', label: 'Oversized' },
];

export default function BodyProfileScreen() {
  const { bodyProfile, saveBodyProfile } = useAppState();
  const isEditing = !!bodyProfile;

  const [name, setName] = useState(bodyProfile?.name ?? '');
  const [heightCm, setHeightCm] = useState(bodyProfile?.heightCm ? String(bodyProfile.heightCm) : '');
  const [weightKg, setWeightKg] = useState(bodyProfile?.weightKg ? String(bodyProfile.weightKg) : '');
  const [usualTopSize, setUsualTopSize] = useState(bodyProfile?.usualTopSize ?? '');
  const [usualBottomSize, setUsualBottomSize] = useState(bodyProfile?.usualBottomSize ?? '');
  const [fitPreference, setFitPreference] = useState<FitPreference>(bodyProfile?.fitPreference ?? 'regular');
  const [photoUri, setPhotoUri] = useState<string | undefined>(bodyProfile?.referencePhotoUri);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const isValid = useMemo(() => {
    const heightValue = parseFloat(heightCm);
    return name.trim().length > 0 && !Number.isNaN(heightValue) && heightValue > 0 && usualTopSize.trim().length > 0 && usualBottomSize.trim().length > 0;
  }, [name, heightCm, usualTopSize, usualBottomSize]);

  const handleSave = async () => {
    if (!isValid) {
      setError('Add your name, height, and usual sizes to continue.');
      return;
    }
    setError(null);
    setSubmitting(true);
    try {
      await saveBodyProfile({
        name: name.trim(),
        heightCm: parseFloat(heightCm),
        weightKg: weightKg.trim() ? parseFloat(weightKg) : undefined,
        usualTopSize: usualTopSize.trim(),
        usualBottomSize: usualBottomSize.trim(),
        fitPreference,
        referencePhotoUri: photoUri,
      });
      if (isEditing) {
        router.back();
      } else {
        router.replace('/(tabs)');
      }
    } catch {
      setError('Could not save your profile. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <ScreenContainer>
      <Text style={styles.intro}>
        {isEditing
          ? 'Update your measurements any time — every future try-on uses this profile.'
          : 'This reusable profile powers every try-on. Nothing here is shared or used for anything beyond fit estimates and rendering.'}
      </Text>

      <SectionHeader title="About you" />
      <Card style={styles.card}>
        <Field label="Name">
          <TextInput
            style={styles.input}
            value={name}
            onChangeText={setName}
            placeholder="Your name"
            placeholderTextColor={colors.creamFaint}
          />
        </Field>
        <Field label="Height (cm)">
          <TextInput
            style={styles.input}
            value={heightCm}
            onChangeText={setHeightCm}
            placeholder="e.g. 172"
            placeholderTextColor={colors.creamFaint}
            keyboardType="numeric"
          />
        </Field>
        <Field label="Weight (kg) · optional">
          <TextInput
            style={styles.input}
            value={weightKg}
            onChangeText={setWeightKg}
            placeholder="e.g. 68"
            placeholderTextColor={colors.creamFaint}
            keyboardType="numeric"
          />
        </Field>
      </Card>

      <SectionHeader title="Usual sizing" />
      <Card style={styles.card}>
        <Field label="Usual top size">
          <TextInput
            style={styles.input}
            value={usualTopSize}
            onChangeText={setUsualTopSize}
            placeholder="e.g. M"
            placeholderTextColor={colors.creamFaint}
            autoCapitalize="characters"
          />
        </Field>
        <Field label="Usual bottom / waist size">
          <TextInput
            style={styles.input}
            value={usualBottomSize}
            onChangeText={setUsualBottomSize}
            placeholder="e.g. 32"
            placeholderTextColor={colors.creamFaint}
          />
        </Field>
        <Field label="Fit preference">
          <View style={styles.chipRow}>
            {FIT_OPTIONS.map((option) => (
              <Chip
                key={option.value}
                label={option.label}
                selected={fitPreference === option.value}
                onPress={() => setFitPreference(option.value)}
              />
            ))}
          </View>
        </Field>
      </Card>

      <SectionHeader title="Reference photo" />
      <Text style={styles.helper}>
        A clear, front-facing full-body photo gives the most realistic try-on. Plain background,
        good lighting, arms slightly away from your body.
      </Text>
      <PhotoPicker uri={photoUri} onChange={setPhotoUri} showBodyGuide height={340} />

      {error ? <Text style={styles.error}>{error}</Text> : null}

      <Button
        label={isEditing ? 'Save changes' : 'Save profile & continue'}
        onPress={handleSave}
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
    gap: spacing.xs,
  },
  helper: {
    ...typography.small,
    color: colors.creamMuted,
    marginBottom: spacing.sm,
  },
  error: {
    ...typography.small,
    color: colors.danger,
    marginTop: spacing.md,
  },
  submit: {
    marginTop: spacing.xl,
  },
});
