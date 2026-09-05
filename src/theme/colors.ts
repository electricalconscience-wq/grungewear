/**
 * Rewear palette — dark charcoal, warm off-white, muted green.
 * No gradients; flat, confident color used sparingly for accents.
 */
export const colors = {
  // Backgrounds
  charcoal900: '#1B1A17',
  charcoal800: '#242220',
  charcoal700: '#2F2C28',
  charcoal600: '#3C3833',

  // Text / foreground
  cream: '#F4EEE3',
  creamMuted: '#BBB2A3',
  creamFaint: '#8B8375',

  // Accent — muted sage green
  green: '#7E9873',
  greenDark: '#5F7455',
  greenSoft: '#31382B',

  // Secondary warm accent (price tags, highlights)
  clay: '#C98A5B',
  claySoft: '#3A2E22',

  // Feedback
  danger: '#D06A5C',
  dangerSoft: '#3A2521',
  warning: '#D8A24A',
  warningSoft: '#3A311F',

  border: '#3D3934',
  overlay: 'rgba(20, 18, 16, 0.72)',

  white: '#FFFFFF',
  black: '#000000',
} as const;

export type ColorToken = keyof typeof colors;
