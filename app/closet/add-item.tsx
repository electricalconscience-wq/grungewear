import React, { useMemo, useState } from 'react';
import { StyleSheet, Text, TextInput, View } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { Button, Card, Chip, PhotoPicker, ScreenContainer } from '@/components';
import { useAppState } from '@/context/AppStateContext';
import { CLOSET_CATEGORY_LABELS, makeMockUri } from '@/lib/garmentVisuals';
import { colors, spacing, typography } from '@/theme';
import { ClosetCategory } from '@/types';

const CATEGORIES: ClosetCategory[] = ['tops', 'bottoms', 'dresses', 'jackets', 'shoes', 'accessories'];

export default function AddClosetItemScreen() {
  const { id } = useLocalSearchParams<{ id?: string }>();
  const { closetItems, addManualClosetItem, updateClosetItem, removeClosetItem } = useAppState();
  const existing = useMemo(() => closetItems.find((item) => item.id === id), [closetItems, id]);
  const isEditing = !!existing;

  const [label, setLabel] = useState(existing?.label ?? '');
  const [category, setCategory] = useState<ClosetCategory>(existing?.category ?? 'tops');
  const [brand, setBrand] = useState(existing?.brand ?? '');
  const [size, setSize] = useState(existing?.size ?? '');
  const [imageUri, setImageUri] = useState<string | undefined>(existing?.imageUri);
  const [submitting, setSubmitting] = useState(false);

  const handleSave = async () => {
    if (!label.trim()) return;
    setSubmitting(true);
    try {
      const finalImageUri = imageUri ?? makeMockUri(category, label.trim());
      if (isEditing && existing) {
        await updateClosetItem(existing.id, {
          label: label.trim(),
          category,
          brand: brand.trim() || undefined,
          size: size.trim() || undefined,
          imageUri: finalImageUri,
        });
      } else {
        await addManualClosetItem({
          label: label.trim(),
          category,
          brand: brand.trim() || undefined,
          size: size.trim() || undefined,
          imageUri: finalImageUri,
        });
      }
      router.back();
    } finally {
      setSubmitting(false);
    }
  };

  const handleRemove = async () => {
    if (!existing) return;
    await removeClosetItem(existing.id);
    router.back();
  };

  return (
    <ScreenContainer>
      <Text style={styles.intro}>
        {isEditing ? 'Update this closet item.' : 'Add something you already own — it can be combined with new finds in the Try-On Studio.'}
      </Text>

      <Card style={styles.card}>
        <Field label="Photo (optional)">
          <PhotoPicker uri={imageUri} onChange={setImageUri} height={200} />
        </Field>

        <Field label="Name">
          <TextInput
            style={styles.input}
            value={label}
            onChangeText={setLabel}
            placeholder="e.g. Grey wool coat"
            placeholderTextColor={colors.creamFaint}
          />
        </Field>

        <Field label="Category">
          <View style={styles.chipRow}>
            {CATEGORIES.map((option) => (
              <Chip
                key={option}
                label={CLOSET_CATEGORY_LABELS[option]}
                selected={category === option}
                onPress={() => setCategory(option)}
              />
            ))}
          </View>
        </Field>

        <Field label="Brand (optional)">
          <TextInput
            style={styles.input}
            value={brand}
            onChangeText={setBrand}
            placeholder="e.g. Uniqlo"
            placeholderTextColor={colors.creamFaint}
          />
        </Field>

        <Field label="Size (optional)">
          <TextInput
            style={styles.input}
            value={size}
            onChangeText={setSize}
            placeholder="e.g. M"
            placeholderTextColor={colors.creamFaint}
          />
        </Field>
      </Card>

      <Button
        label={isEditing ? 'Save changes' : 'Add to closet'}
        onPress={handleSave}
        loading={submitting}
        disabled={!label.trim()}
        fullWidth
        size="lg"
        style={styles.submit}
      />

      {isEditing ? (
        <Button label="Remove from closet" variant="danger" onPress={handleRemove} fullWidth style={styles.remove} />
      ) : null}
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
  submit: {
    marginTop: spacing.xl,
  },
  remove: {
    marginTop: spacing.sm,
  },
});
