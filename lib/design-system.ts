/**
 * Mekteb Design System
 *
 * Centralizovan design system koji definira sve design tokens,
 * spacing, typography, boje, shadows i ostale stilske konstante.
 *
 * @see /lib/design-system.md za dokumentaciju i primjere
 */

// ============================================================================
// COLORS - Light & Dark Mode
// ============================================================================

export const colors = {
  light: {
    background: 'oklch(1 0 0)',
    foreground: 'oklch(0.145 0 0)',

    primary: 'oklch(0.205 0 0)',
    primaryForeground: 'oklch(0.985 0 0)',

    secondary: 'oklch(0.97 0 0)',
    secondaryForeground: 'oklch(0.205 0 0)',

    muted: 'oklch(0.97 0 0)',
    mutedForeground: 'oklch(0.556 0 0)',

    accent: 'oklch(0.97 0 0)',
    accentForeground: 'oklch(0.205 0 0)',

    destructive: 'oklch(0.577 0.245 27.325)',
    destructiveForeground: 'oklch(0.985 0 0)',

    border: 'oklch(0.922 0 0)',
    input: 'oklch(0.922 0 0)',
    ring: 'oklch(0.708 0 0)',

    card: 'oklch(1 0 0)',
    cardForeground: 'oklch(0.145 0 0)',

    popover: 'oklch(1 0 0)',
    popoverForeground: 'oklch(0.145 0 0)',

    sidebar: 'oklch(0.985 0 0)',
    sidebarForeground: 'oklch(0.145 0 0)',
    sidebarPrimary: 'oklch(0.205 0 0)',
    sidebarPrimaryForeground: 'oklch(0.985 0 0)',
    sidebarAccent: 'oklch(0.97 0 0)',
    sidebarAccentForeground: 'oklch(0.205 0 0)',
    sidebarBorder: 'oklch(0.922 0 0)',
    sidebarRing: 'oklch(0.708 0 0)',

    chart1: 'oklch(0.646 0.222 41.116)',
    chart2: 'oklch(0.6 0.118 184.704)',
    chart3: 'oklch(0.398 0.07 227.392)',
    chart4: 'oklch(0.828 0.189 84.429)',
    chart5: 'oklch(0.769 0.188 70.08)',
  },

  dark: {
    background: 'oklch(0.145 0 0)',
    foreground: 'oklch(0.985 0 0)',

    primary: 'oklch(0.922 0 0)',
    primaryForeground: 'oklch(0.205 0 0)',

    secondary: 'oklch(0.269 0 0)',
    secondaryForeground: 'oklch(0.985 0 0)',

    muted: 'oklch(0.269 0 0)',
    mutedForeground: 'oklch(0.708 0 0)',

    accent: 'oklch(0.269 0 0)',
    accentForeground: 'oklch(0.985 0 0)',

    destructive: 'oklch(0.704 0.191 22.216)',
    destructiveForeground: 'oklch(0.985 0 0)',

    border: 'oklch(1 0 0 / 10%)',
    input: 'oklch(1 0 0 / 15%)',
    ring: 'oklch(0.556 0 0)',

    card: 'oklch(0.205 0 0)',
    cardForeground: 'oklch(0.985 0 0)',

    popover: 'oklch(0.205 0 0)',
    popoverForeground: 'oklch(0.985 0 0)',

    sidebar: 'oklch(0.205 0 0)',
    sidebarForeground: 'oklch(0.985 0 0)',
    sidebarPrimary: 'oklch(0.488 0.243 264.376)',
    sidebarPrimaryForeground: 'oklch(0.985 0 0)',
    sidebarAccent: 'oklch(0.269 0 0)',
    sidebarAccentForeground: 'oklch(0.985 0 0)',
    sidebarBorder: 'oklch(1 0 0 / 10%)',
    sidebarRing: 'oklch(0.556 0 0)',

    chart1: 'oklch(0.488 0.243 264.376)',
    chart2: 'oklch(0.696 0.17 162.48)',
    chart3: 'oklch(0.769 0.188 70.08)',
    chart4: 'oklch(0.627 0.265 303.9)',
    chart5: 'oklch(0.645 0.246 16.439)',
  },
} as const;

// ============================================================================
// TYPOGRAPHY
// ============================================================================

export const typography = {
  sizes: {
    xs: '0.75rem',      // 12px
    sm: '0.875rem',     // 14px
    base: '1rem',       // 16px
    lg: '1.125rem',     // 18px
    xl: '1.25rem',      // 20px
    '2xl': '1.5rem',    // 24px
    '3xl': '1.875rem',  // 30px
    '4xl': '2.25rem',   // 36px
    '5xl': '3rem',      // 48px
    '6xl': '3.75rem',   // 60px
  },

  weights: {
    light: 300,
    normal: 400,
    medium: 500,
    semibold: 600,
    bold: 700,
    extrabold: 800,
  },

  lineHeights: {
    none: 1,
    tight: 1.25,
    snug: 1.375,
    normal: 1.5,
    relaxed: 1.625,
    loose: 2,
  },

  families: {
    sans: 'var(--font-geist-sans)',
    mono: 'var(--font-geist-mono)',
  },
} as const;

// ============================================================================
// SPACING
// ============================================================================

export const spacing = {
  0: '0',
  0.5: '0.125rem',  // 2px
  1: '0.25rem',     // 4px
  1.5: '0.375rem',  // 6px
  2: '0.5rem',      // 8px
  2.5: '0.625rem',  // 10px
  3: '0.75rem',     // 12px
  3.5: '0.875rem',  // 14px
  4: '1rem',        // 16px
  5: '1.25rem',     // 20px
  6: '1.5rem',      // 24px
  7: '1.75rem',     // 28px
  8: '2rem',        // 32px
  9: '2.25rem',     // 36px
  10: '2.5rem',     // 40px
  11: '2.75rem',    // 44px
  12: '3rem',       // 48px
  14: '3.5rem',     // 56px
  16: '4rem',       // 64px
  20: '5rem',       // 80px
  24: '6rem',       // 96px
  28: '7rem',       // 112px
  32: '8rem',       // 128px
  36: '9rem',       // 144px
  40: '10rem',      // 160px
  44: '11rem',      // 176px
  48: '12rem',      // 192px
  52: '13rem',      // 208px
  56: '14rem',      // 224px
  60: '15rem',      // 240px
  64: '16rem',      // 256px
  72: '18rem',      // 288px
  80: '20rem',      // 320px
  96: '24rem',      // 384px
} as const;

// ============================================================================
// BORDER RADIUS
// ============================================================================

export const radius = {
  none: '0',
  sm: 'calc(0.625rem - 4px)',   // var(--radius) - 4px
  md: 'calc(0.625rem - 2px)',   // var(--radius) - 2px
  lg: '0.625rem',               // var(--radius)
  xl: 'calc(0.625rem + 4px)',   // var(--radius) + 4px
  '2xl': '1rem',
  '3xl': '1.5rem',
  full: '9999px',
} as const;

// ============================================================================
// SHADOWS
// ============================================================================

export const shadows = {
  xs: '0 1px 2px 0 rgb(0 0 0 / 0.05)',
  sm: '0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)',
  md: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)',
  lg: '0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)',
  xl: '0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)',
  '2xl': '0 25px 50px -12px rgb(0 0 0 / 0.25)',
  inner: 'inset 0 2px 4px 0 rgb(0 0 0 / 0.05)',
  none: 'none',
} as const;

// ============================================================================
// BREAKPOINTS
// ============================================================================

export const breakpoints = {
  sm: '640px',
  md: '768px',
  lg: '1024px',
  xl: '1280px',
  '2xl': '1536px',
} as const;

// ============================================================================
// Z-INDEX
// ============================================================================

export const zIndex = {
  base: 0,
  dropdown: 1000,
  sticky: 1020,
  fixed: 1030,
  backdrop: 1040,
  modal: 1050,
  popover: 1060,
  tooltip: 1070,
} as const;

// ============================================================================
// TRANSITIONS
// ============================================================================

export const transitions = {
  durations: {
    fast: '150ms',
    base: '200ms',
    slow: '300ms',
    slower: '500ms',
  },

  timings: {
    linear: 'linear',
    ease: 'ease',
    easeIn: 'ease-in',
    easeOut: 'ease-out',
    easeInOut: 'ease-in-out',
  },

  // Predefined transition presets
  presets: {
    fade: 'opacity 200ms ease-in-out',
    slide: 'transform 200ms ease-in-out',
    scale: 'transform 200ms ease-in-out',
    all: 'all 200ms ease-in-out',
  },
} as const;

// ============================================================================
// TYPES
// ============================================================================

export type ColorMode = 'light' | 'dark';
export type ColorToken = keyof typeof colors.light;
export type TypographySize = keyof typeof typography.sizes;
export type TypographyWeight = keyof typeof typography.weights;
export type TypographyLineHeight = keyof typeof typography.lineHeights;
export type TypographyFamily = keyof typeof typography.families;
export type SpacingToken = keyof typeof spacing;
export type RadiusToken = keyof typeof radius;
export type ShadowToken = keyof typeof shadows;
export type BreakpointToken = keyof typeof breakpoints;
export type ZIndexToken = keyof typeof zIndex;
export type TransitionDuration = keyof typeof transitions.durations;
export type TransitionTiming = keyof typeof transitions.timings;
export type TransitionPreset = keyof typeof transitions.presets;

// ============================================================================
// HELPER FUNCTIONS
// ============================================================================

/**
 * Vraća vrijednost boje iz design systema za dati color mode
 * @param token - Color token (npr. 'primary', 'secondary')
 * @param mode - Light ili dark mode (default: 'light')
 * @returns CSS color vrijednost
 *
 * @example
 * const bgColor = getColor('primary', 'dark');
 */
export function getColor(token: ColorToken, mode: ColorMode = 'light'): string {
  return colors[mode][token];
}

/**
 * Vraća spacing vrijednost iz design systema
 * @param size - Spacing token
 * @returns CSS spacing vrijednost
 *
 * @example
 * const padding = getSpacing(4); // '1rem'
 */
export function getSpacing(size: SpacingToken): string {
  return spacing[size];
}

/**
 * Vraća typography vrijednost
 * @param size - Typography size token
 * @returns CSS font-size vrijednost
 *
 * @example
 * const fontSize = getTypographySize('lg'); // '1.125rem'
 */
export function getTypographySize(size: TypographySize): string {
  return typography.sizes[size];
}

/**
 * Vraća font weight vrijednost
 * @param weight - Typography weight token
 * @returns Font weight broj
 *
 * @example
 * const fontWeight = getTypographyWeight('semibold'); // 600
 */
export function getTypographyWeight(weight: TypographyWeight): number {
  return typography.weights[weight];
}

/**
 * Vraća border radius vrijednost
 * @param size - Radius token
 * @returns CSS border-radius vrijednost
 *
 * @example
 * const borderRadius = getRadius('md'); // 'calc(0.625rem - 2px)'
 */
export function getRadius(size: RadiusToken): string {
  return radius[size];
}

/**
 * Vraća shadow vrijednost
 * @param size - Shadow token
 * @returns CSS box-shadow vrijednost
 *
 * @example
 * const shadow = getShadow('lg');
 */
export function getShadow(size: ShadowToken): string {
  return shadows[size];
}

/**
 * Vraća z-index vrijednost
 * @param layer - Z-index token
 * @returns Z-index broj
 *
 * @example
 * const zIndex = getZIndex('modal'); // 1050
 */
export function getZIndex(layer: ZIndexToken): number {
  return zIndex[layer];
}

/**
 * Vraća media query string za dati breakpoint
 * @param breakpoint - Breakpoint token
 * @returns Media query string
 *
 * @example
 * const mediaQuery = getMediaQuery('md'); // '@media (min-width: 768px)'
 */
export function getMediaQuery(breakpoint: BreakpointToken): string {
  return `@media (min-width: ${breakpoints[breakpoint]})`;
}

/**
 * Vraća transition CSS vrijednost
 * @param preset - Transition preset
 * @returns CSS transition vrijednost
 *
 * @example
 * const transition = getTransition('fade'); // 'opacity 200ms ease-in-out'
 */
export function getTransition(preset: TransitionPreset): string {
  return transitions.presets[preset];
}

/**
 * Kreira custom transition
 * @param property - CSS property za transition
 * @param duration - Duration token
 * @param timing - Timing function token
 * @returns CSS transition vrijednost
 *
 * @example
 * const transition = createTransition('transform', 'slow', 'easeOut');
 */
export function createTransition(
  property: string,
  duration: TransitionDuration = 'base',
  timing: TransitionTiming = 'easeInOut'
): string {
  return `${property} ${transitions.durations[duration]} ${transitions.timings[timing]}`;
}

// ============================================================================
// DEFAULT EXPORT
// ============================================================================

/**
 * Glavni design system objekt
 * Koristi ga kao `ds.colors.light.primary`, `ds.spacing[4]`, itd.
 */
export const ds = {
  colors,
  typography,
  spacing,
  radius,
  shadows,
  breakpoints,
  zIndex,
  transitions,

  // Helper functions
  getColor,
  getSpacing,
  getTypographySize,
  getTypographyWeight,
  getRadius,
  getShadow,
  getZIndex,
  getMediaQuery,
  getTransition,
  createTransition,
} as const;

export default ds;
