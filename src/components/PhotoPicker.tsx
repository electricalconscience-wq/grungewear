import React, { useState } from 'react';
import * as ImagePicker from 'expo-image-picker';
import { StyleSheet, Text, View } from 'react-native';
import { GarmentImage } from './GarmentImage';
import { Button } from './Button';
import { colors, radii, spacing, typography } from '@/theme';

interface PhotoPickerProps {
  uri?: string;
  onChange: (uri: string) => void;
  height?: number;
  /** Shows a full-body silhouette guide, used for the body-profile reference photo. */
  showBodyGuide?: boolean;
  helperText?: string;
}

export function PhotoPicker({ uri, onChange, height = 320, showBodyGuide = false, helperText }: PhotoPickerProps) {
  const [error, setError] = useState<string | null>(null);

  const pickFrom = async (source: 'library' | 'camera') => {
    setError(null);
    try {
      const permission =
        source === 'library'
          ? await ImagePicker.requestMediaLibraryPermissionsAsync()
          : await ImagePicker.requestCameraPermissionsAsync();

      if (!permission.granted) {
        setError(
          source === 'library'
            ? 'Rewear needs photo library access to add this image.'
            : 'Rewear needs camera access to take this photo.',
        );
        return;
      }

      const result =
        source === 'library'
          ? await ImagePicker.launchImageLibraryAsync({
              mediaTypes: ['images'],
              quality: 0.85,
              allowsEditing: true,
            })
          : await ImagePicker.launchCameraAsync({
              quality: 0.85,
              allowsEditing: true,
            });

      if (!result.canceled && result.assets && result.assets[0]?.uri) {
        onChange(result.assets[0].uri);
      }
    } catch {
      setError('Something went wrong opening your photos. Please try again.');
    }
  };

  return (
    <View>
      <View style={[styles.frame, { height }]}>
        <GarmentImage uri={uri} height={height} radius={radii.lg} style={styles.image} />
        {showBodyGuide && !uri ? (
          <View style={styles.guideOverlay} pointerEvents="none">
            <Text style={styles.guideSilhouette}>🧍</Text>
            <Text style={styles.guideText}>Stand facing forward, full body in frame, plain background</Text>
          </View>
        ) : null}
      </View>

      {helperText ? <Text style={styles.helper}>{helperText}</Text> : null}
      {error ? <Text style={styles.error}>{error}</Text> : null}

      <View style={styles.actions}>
        <Button label="Choose photo" variant="secondary" onPress={() => pickFrom('library')} style={styles.actionButton} />
        <Button label="Take photo" variant="secondary" onPress={() => pickFrom('camera')} style={styles.actionButton} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  frame: {
    borderRadius: radii.lg,
    overflow: 'hidden',
    backgroundColor: colors.charcoal700,
  },
  image: {
    width: '100%',
  },
  guideOverlay: {
    ...StyleSheet.absoluteFill,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.overlay,
    padding: spacing.lg,
  },
  guideSilhouette: {
    fontSize: 64,
    opacity: 0.5,
    marginBottom: spacing.sm,
  },
  guideText: {
    ...typography.small,
    color: colors.cream,
    textAlign: 'center',
  },
  helper: {
    ...typography.caption,
    color: colors.creamMuted,
    marginTop: spacing.xs,
  },
  error: {
    ...typography.caption,
    color: colors.danger,
    marginTop: spacing.xs,
  },
  actions: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginTop: spacing.sm,
  },
  actionButton: {
    flex: 1,
  },
});
