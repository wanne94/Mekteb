/**
 * Color palette za Mekteb mobile app
 * Bazirana na logu: zlatna (#E5A800) + tamno siva (#5C5C5C)
 */
export const Colors = {
  // Primary colors - Zlatna/Amber (iz loga)
  primary: '#E5A800',
  primaryLight: '#FBBF24',
  primaryDark: '#CA8A04',

  // Secondary colors - Neutralna siva (iz loga)
  secondary: '#5C5C5C',
  secondaryLight: '#A1A1AA',
  secondaryDark: '#3F3F46',

  // Neutral colors
  white: '#FFFFFF',
  black: '#000000',
  gray: {
    50: '#FAFAFA',
    100: '#F4F4F5',
    200: '#E4E4E7',
    300: '#D4D4D8',
    400: '#A1A1AA',
    500: '#5C5C5C',
    600: '#52525B',
    700: '#3F3F46',
    800: '#27272A',
    900: '#18181B',
  },

  // Zlatna skala (za detaljne potrebe)
  gold: {
    50: '#FFFBEB',
    100: '#FEF3C7',
    200: '#FDE68A',
    300: '#FCD34D',
    400: '#FBBF24',
    500: '#E5A800',
    600: '#CA8A04',
    700: '#A16207',
    800: '#854D0E',
    900: '#713F12',
  },

  // Semantic colors
  success: '#10B981',
  warning: '#F59E0B',
  error: '#EF4444',
  info: '#3B82F6',

  // Background colors
  background: '#FFFFFF',
  backgroundSecondary: '#FAFAFA',
  surface: '#FFFFFF',

  // Text colors
  text: '#18181B',
  textSecondary: '#5C5C5C',
  textTertiary: '#A1A1AA',
  textInverse: '#FFFFFF',

  // Border colors
  border: '#E4E4E7',
  borderLight: '#F4F4F5',
  borderDark: '#D4D4D8',
} as const;
