import React, { useState } from 'react';
import { StyleSheet, Switch, Text, View } from 'react-native';
import { router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Button, Card, Wordmark } from '@/components';
import { useAppState } from '@/context/AppStateContext';
import { colors, spacing, typography } from '@/theme';

interface Slide {
  emoji: string;
  title: string;
  body: string;
}

const SLIDES: Slide[] = [
  {
    emoji: '📸',
    title: 'See it on you first',
    body: 'Save a listing screenshot from Vinted or anywhere else you shop secondhand, and preview it on your own body before you buy.',
  },
  {
    emoji: '🧺',
    title: 'Build a real closet',
    body: 'Classify each item as a top, pants, shorts, a dress, a jacket, or shoes, and mix it with things you already own to plan a full outfit.',
  },
  {
    emoji: '🔍',
    title: 'Compare before you commit',
    body: 'Line up a few options side by side — price, size, condition — and keep a link back to the original listing whenever you’re ready to buy.',
  },
];

export default function Onboarding() {
  const { completeOnboarding } = useAppState();
  const [step, setStep] = useState(0);
  const [consent, setConsent] = useState(false);
  const isLastSlide = step === SLIDES.length;

  const handleNext = () => {
    if (step < SLIDES.length) {
      setStep(step + 1);
      return;
    }
  };

  const handleFinish = async () => {
    await completeOnboarding();
    router.replace('/body-profile');
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.header}>
        <Wordmark size="md" />
      </View>

      <View style={styles.content}>
        {!isLastSlide ? (
          <SlideView slide={SLIDES[step]} index={step} total={SLIDES.length} />
        ) : (
          <ConsentSlide consent={consent} onToggleConsent={setConsent} />
        )}
      </View>

      <View style={styles.footer}>
        {!isLastSlide ? (
          <Button label={step === SLIDES.length - 1 ? "Almost there" : 'Next'} onPress={handleNext} fullWidth size="lg" />
        ) : (
          <Button
            label="Start my profile"
            onPress={handleFinish}
            disabled={!consent}
            fullWidth
            size="lg"
          />
        )}
      </View>
    </SafeAreaView>
  );
}

function SlideView({ slide, index, total }: { slide: Slide; index: number; total: number }) {
  return (
    <View style={styles.slide}>
      <Text style={styles.slideEmoji}>{slide.emoji}</Text>
      <Text style={styles.slideTitle}>{slide.title}</Text>
      <Text style={styles.slideBody}>{slide.body}</Text>
      <View style={styles.dots}>
        {Array.from({ length: total }, (_, i) => (
          <View key={i} style={[styles.dot, i === index && styles.dotActive]} />
        ))}
      </View>
    </View>
  );
}

function ConsentSlide({
  consent,
  onToggleConsent,
}: {
  consent: boolean;
  onToggleConsent: (value: boolean) => void;
}) {
  return (
    <View style={styles.slide}>
      <Text style={styles.slideEmoji}>🔒</Text>
      <Text style={styles.slideTitle}>Your photo, your call</Text>
      <Text style={styles.slideBody}>
        Rewear needs a full-body reference photo to show you wearing an item. It stays on this
        device for this prototype, is never used for face recognition or to infer anything about
        you, and you can delete it at any time from your profile.
      </Text>

      <Card style={styles.consentCard}>
        <View style={styles.consentRow}>
          <Switch
            value={consent}
            onValueChange={onToggleConsent}
            trackColor={{ true: colors.green, false: colors.charcoal600 }}
            thumbColor={colors.cream}
          />
          <Text style={styles.consentText}>
            I understand and consent to Rewear storing a reference photo of me for generating
            try-ons.
          </Text>
        </View>
      </Card>

      <Text style={styles.disclaimer}>
        Heads up: generated try-on images are approximate style previews. They do not guarantee
        how an item will physically fit you.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.charcoal900,
  },
  header: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.sm,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
  },
  footer: {
    padding: spacing.lg,
  },
  slide: {
    paddingHorizontal: spacing.xl,
    alignItems: 'center',
  },
  slideEmoji: {
    fontSize: 56,
    marginBottom: spacing.lg,
  },
  slideTitle: {
    ...typography.h1,
    color: colors.cream,
    textAlign: 'center',
    marginBottom: spacing.sm,
  },
  slideBody: {
    ...typography.body,
    color: colors.creamMuted,
    textAlign: 'center',
    lineHeight: 22,
  },
  dots: {
    flexDirection: 'row',
    gap: spacing.xs,
    marginTop: spacing.xxl,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.charcoal600,
  },
  dotActive: {
    backgroundColor: colors.green,
    width: 20,
  },
  consentCard: {
    marginTop: spacing.xl,
    alignSelf: 'stretch',
  },
  consentRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  consentText: {
    ...typography.small,
    color: colors.cream,
    flex: 1,
  },
  disclaimer: {
    ...typography.caption,
    color: colors.creamFaint,
    textAlign: 'center',
    marginTop: spacing.lg,
  },
});
