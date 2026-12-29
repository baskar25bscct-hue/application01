export type ColorPalette = {
  // Brand
  primary: string;
  onPrimary: string;
  primaryContainer: string;
  onPrimaryContainer: string;
  secondary: string;
  onSecondary: string;

  // Surfaces & Backgrounds
  background: string;
  surface: string;
  surfaceVariant: string;
  surfaceElevated: string;
  border: string;
  borderStrong: string;
  divider: string;

  // Typography
  textPrimary: string;
  textSecondary: string;
  textMuted: string;
  textInverse: string;

  // Semantic Status
  success: string;
  successContainer: string;
  onSuccessContainer: string;
  warning: string;
  warningContainer: string;
  onWarningContainer: string;
  error: string;
  errorContainer: string;
  onErrorContainer: string;
  info: string;
  infoContainer: string;
  onInfoContainer: string;
};

export const lightColors: ColorPalette = {
  primary: '#047857', // TransitMint Emerald 700
  onPrimary: '#FFFFFF',
  primaryContainer: '#D1FAE5',
  onPrimaryContainer: '#064E3B',
  secondary: '#0F766E', // Teal 700
  onSecondary: '#FFFFFF',

  background: '#F4F7F6',
  surface: '#FFFFFF',
  surfaceVariant: '#ECF1EF',
  surfaceElevated: '#FFFFFF',
  border: '#D6E0DC',
  borderStrong: '#9FB3AC',
  divider: '#E2E9E6',

  textPrimary: '#0F1F1B',
  textSecondary: '#3E544D',
  textMuted: '#6B7F78',
  textInverse: '#FFFFFF',

  success: '#15803D',
  successContainer: '#DCFCE7',
  onSuccessContainer: '#14532D',
  warning: '#B45309',
  warningContainer: '#FEF3C7',
  onWarningContainer: '#78350F',
  error: '#B91C1C',
  errorContainer: '#FEE2E2',
  onErrorContainer: '#7F1D1D',
  info: '#0369A1',
  infoContainer: '#E0F2FE',
  onInfoContainer: '#0C4A6E',
};

export const darkColors: ColorPalette = {
  primary: '#34D399', // TransitMint Emerald 400
  onPrimary: '#052E1E',
  primaryContainer: '#064E3B',
  onPrimaryContainer: '#A7F3D0',
  secondary: '#2DD4BF', // Teal 400
  onSecondary: '#042F2E',

  background: '#0B1210',
  surface: '#121C19',
  surfaceVariant: '#1B2824',
  surfaceElevated: '#1F2F2A',
  border: '#263832',
  borderStrong: '#3B574E',
  divider: '#1F2E29',

  textPrimary: '#EAF3F0',
  textSecondary: '#B2C5BE',
  textMuted: '#7E968E',
  textInverse: '#0B1210',

  success: '#4ADE80',
  successContainer: '#143321',
  onSuccessContainer: '#BBF7D0',
  warning: '#FBBF24',
  warningContainer: '#38260A',
  onWarningContainer: '#FDE68A',
  error: '#F87171',
  errorContainer: '#3B1515',
  onErrorContainer: '#FECACA',
  info: '#38BDF8',
  infoContainer: '#0C2D3F',
  onInfoContainer: '#BAE6FD',
};
