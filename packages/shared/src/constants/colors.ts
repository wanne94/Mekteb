/**
 * Centralna paleta boja za Mekteb aplikaciju
 * Bazirana na logu: zlatna (#E5A800) + tamno siva (#5C5C5C)
 */

// Primarna - Zlatna/Amber paleta
export const primaryColors = {
  50: '#FFFBEB',
  100: '#FEF3C7',
  200: '#FDE68A',
  300: '#FCD34D',
  400: '#FBBF24',
  500: '#E5A800', // Glavna primarna (iz loga)
  600: '#CA8A04',
  700: '#A16207',
  800: '#854D0E',
  900: '#713F12',
  950: '#422006',
} as const;

// Neutralna - Siva paleta (iz loga)
export const neutralColors = {
  50: '#FAFAFA',
  100: '#F4F4F5',
  200: '#E4E4E7',
  300: '#D4D4D8',
  400: '#A1A1AA',
  500: '#5C5C5C', // Glavna neutralna (iz loga)
  600: '#52525B',
  700: '#3F3F46',
  800: '#27272A',
  900: '#18181B',
  950: '#09090B',
} as const;

// Semanticke boje
export const semanticColors = {
  success: '#10B981',
  successLight: '#34D399',
  successDark: '#059669',
  warning: '#F59E0B',
  warningLight: '#FBBF24',
  warningDark: '#D97706',
  error: '#EF4444',
  errorLight: '#F87171',
  errorDark: '#DC2626',
  info: '#3B82F6',
  infoLight: '#60A5FA',
  infoDark: '#2563EB',
} as const;

// Kompletna paleta boja
export const colors = {
  // Primarna - Zlatna/Amber
  primary: primaryColors,

  // Neutralna - Siva
  neutral: neutralColors,

  // Semanticke
  success: semanticColors.success,
  successLight: semanticColors.successLight,
  successDark: semanticColors.successDark,
  warning: semanticColors.warning,
  warningLight: semanticColors.warningLight,
  warningDark: semanticColors.warningDark,
  error: semanticColors.error,
  errorLight: semanticColors.errorLight,
  errorDark: semanticColors.errorDark,
  info: semanticColors.info,
  infoLight: semanticColors.infoLight,
  infoDark: semanticColors.infoDark,

  // Osnovne
  white: '#FFFFFF',
  black: '#000000',
} as const;

// OKLCH verzije za web CSS varijable
export const colorsOKLCH = {
  primary: {
    50: 'oklch(0.987 0.022 95)',
    100: 'oklch(0.962 0.059 95)',
    200: 'oklch(0.925 0.12 95)',
    300: 'oklch(0.879 0.169 91)',
    400: 'oklch(0.828 0.189 84)',
    500: 'oklch(0.769 0.188 85)', // Glavna
    600: 'oklch(0.681 0.162 80)',
    700: 'oklch(0.554 0.135 73)',
    800: 'oklch(0.47 0.114 68)',
    900: 'oklch(0.407 0.098 66)',
    950: 'oklch(0.279 0.077 55)',
  },
  neutral: {
    50: 'oklch(0.985 0 0)',
    100: 'oklch(0.967 0 0)',
    200: 'oklch(0.918 0 0)',
    300: 'oklch(0.869 0 0)',
    400: 'oklch(0.708 0 0)',
    500: 'oklch(0.556 0 0)', // Glavna
    600: 'oklch(0.446 0 0)',
    700: 'oklch(0.372 0 0)',
    800: 'oklch(0.269 0 0)',
    900: 'oklch(0.205 0 0)',
    950: 'oklch(0.145 0 0)',
  },
} as const;

// Tipovi
export type PrimaryColor = keyof typeof primaryColors;
export type NeutralColor = keyof typeof neutralColors;
export type ColorPalette = typeof colors;
