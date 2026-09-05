import React, { useEffect, useMemo, useRef, useState } from 'react';
import { LayoutChangeEvent, PanResponder, StyleSheet, Text, View } from 'react-native';
import { GarmentImage } from './GarmentImage';
import { colors, radii, spacing, typography } from '@/theme';

interface BeforeAfterSliderProps {
  beforeUri?: string;
  afterUri?: string;
  height?: number;
  isMock?: boolean;
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

/**
 * Drag anywhere to reveal more of the "before" reference photo versus the
 * generated "after" result. Uses PanResponder (not gesture-handler) so it
 * works the same on iOS, Android, and web with no extra native setup.
 */
export function BeforeAfterSlider({ beforeUri, afterUri, height = 420, isMock = true }: BeforeAfterSliderProps) {
  const [containerWidth, setContainerWidth] = useState(0);
  const [dividerX, setDividerX] = useState(0);

  // Mirrored into refs so the PanResponder callbacks (created once) always
  // see the latest values without needing to read state during render.
  const containerWidthRef = useRef(0);
  const dividerXRef = useRef(0);
  const grantXRef = useRef(0);

  useEffect(() => {
    containerWidthRef.current = containerWidth;
  }, [containerWidth]);

  useEffect(() => {
    dividerXRef.current = dividerX;
  }, [dividerX]);

  const onLayout = (event: LayoutChangeEvent) => {
    const width = event.nativeEvent.layout.width;
    setContainerWidth(width);
    setDividerX((current) => (current === 0 ? width / 2 : clamp(current, 0, width)));
  };

  // PanResponder's callbacks are only ever invoked by the native gesture
  // system, never during React's render — but that isn't something the
  // React Compiler's ref-safety lint can verify statically for an imperative
  // API like this one, so it's disabled for this well-understood case.
  /* eslint-disable react-hooks/refs, react-hooks/preserve-manual-memoization */
  const panResponder = useMemo(
    () =>
      PanResponder.create({
        onStartShouldSetPanResponder: () => true,
        onMoveShouldSetPanResponder: () => true,
        onPanResponderGrant: () => {
          grantXRef.current = dividerXRef.current;
        },
        onPanResponderMove: (_, gesture) => {
          setDividerX(clamp(grantXRef.current + gesture.dx, 0, containerWidthRef.current));
        },
      }),
    [],
  );
  /* eslint-enable react-hooks/refs, react-hooks/preserve-manual-memoization */

  return (
    <View style={[styles.container, { height }]} onLayout={onLayout} {...panResponder.panHandlers}>
      <View style={StyleSheet.absoluteFill}>
        <GarmentImage uri={afterUri} width={containerWidth || 1} height={height} radius={0} style={styles.fill} />
      </View>

      {containerWidth > 0 ? (
        <View style={[styles.beforeClip, { width: dividerX }]}>
          <GarmentImage uri={beforeUri} width={containerWidth} height={height} radius={0} style={styles.fill} />
        </View>
      ) : null}

      <View style={styles.labelRow} pointerEvents="none">
        <Text style={styles.label}>BEFORE</Text>
        <Text style={styles.label}>AFTER</Text>
      </View>

      {isMock ? (
        <View style={styles.demoBadge} pointerEvents="none">
          <Text style={styles.demoBadgeText}>DEMO RENDER</Text>
        </View>
      ) : null}

      {containerWidth > 0 ? (
        <View style={[styles.handle, { left: dividerX - 14 }]} pointerEvents="none">
          <View style={styles.handleBar} />
          <View style={styles.handleGrip}>
            <Text style={styles.handleGripText}>↔</Text>
          </View>
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: radii.lg,
    overflow: 'hidden',
    backgroundColor: colors.charcoal700,
  },
  fill: {
    width: '100%',
    height: '100%',
    borderRadius: 0,
  },
  beforeClip: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: 0,
    overflow: 'hidden',
  },
  labelRow: {
    position: 'absolute',
    top: spacing.sm,
    left: spacing.sm,
    right: spacing.sm,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  label: {
    ...typography.label,
    color: colors.cream,
    backgroundColor: colors.overlay,
    paddingVertical: 4,
    paddingHorizontal: spacing.xs,
    borderRadius: radii.sm,
    overflow: 'hidden',
  },
  demoBadge: {
    position: 'absolute',
    bottom: spacing.sm,
    alignSelf: 'center',
    backgroundColor: colors.clay,
    paddingVertical: 4,
    paddingHorizontal: spacing.sm,
    borderRadius: radii.pill,
  },
  demoBadgeText: {
    ...typography.label,
    color: colors.charcoal900,
  },
  handle: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    width: 28,
    alignItems: 'center',
  },
  handleBar: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    width: 2,
    left: 13,
    backgroundColor: colors.cream,
  },
  handleGrip: {
    position: 'absolute',
    top: '50%',
    marginTop: -14,
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: colors.cream,
    alignItems: 'center',
    justifyContent: 'center',
  },
  handleGripText: {
    color: colors.charcoal900,
    fontSize: 14,
    fontWeight: '700',
  },
});
