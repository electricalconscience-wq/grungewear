import { TextStyle } from 'react-native';
import { colors } from './colors';

type TypeStyle = Pick<TextStyle, 'fontSize' | 'lineHeight' | 'fontWeight' | 'letterSpacing'>;

export const typography: Record<
  'display' | 'h1' | 'h2' | 'h3' | 'body' | 'bodyMedium' | 'small' | 'caption' | 'label',
  TypeStyle
> = {
  display: { fontSize: 32, lineHeight: 38, fontWeight: '700', letterSpacing: -0.5 },
  h1: { fontSize: 26, lineHeight: 32, fontWeight: '700', letterSpacing: -0.3 },
  h2: { fontSize: 21, lineHeight: 27, fontWeight: '700', letterSpacing: -0.2 },
  h3: { fontSize: 17, lineHeight: 22, fontWeight: '600' },
  body: { fontSize: 15, lineHeight: 21, fontWeight: '400' },
  bodyMedium: { fontSize: 15, lineHeight: 21, fontWeight: '600' },
  small: { fontSize: 13, lineHeight: 18, fontWeight: '400' },
  caption: { fontSize: 12, lineHeight: 16, fontWeight: '500' },
  label: { fontSize: 11, lineHeight: 14, fontWeight: '700', letterSpacing: 0.6 },
};

export const textColors = {
  primary: colors.cream,
  secondary: colors.creamMuted,
  faint: colors.creamFaint,
  onAccent: colors.charcoal900,
  danger: colors.danger,
  accent: colors.green,
};
