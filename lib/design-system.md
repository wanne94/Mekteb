# Mekteb Design System

Dobrodošli u Mekteb Design System dokumentaciju! Ovaj design system pruža centralizovan način za korištenje boja, typography-ja, spacing-a, shadows-a i drugih design tokena u aplikaciji.

## 📚 Sadržaj

- [Uvod](#uvod)
- [Instalacija](#instalacija)
- [Boje](#boje)
- [Typography](#typography)
- [Spacing](#spacing)
- [Border Radius](#border-radius)
- [Shadows](#shadows)
- [Breakpoints](#breakpoints)
- [Z-Index](#z-index)
- [Transitions](#transitions)
- [Helper funkcije](#helper-funkcije)
- [Best Practices](#best-practices)

---

## Uvod

Design system je centralizovan u `/lib/design-system.ts` fajlu i pruža:
- **Type safety** - TypeScript tipovi osiguravaju da koristite validne vrijednosti
- **Konzistentnost** - Svi design tokeni su definisani na jednom mjestu
- **Laka održivost** - Promjene se vrše samo u jednom fajlu
- **Dark mode podrška** - Automatska podrška za light i dark mode

---

## Instalacija

```typescript
import { ds } from '@/lib/design-system';

// Ili importuj pojedinačne dijelove:
import { colors, typography, spacing } from '@/lib/design-system';
```

---

## Boje

Design system podržava light i dark mode sa svim bojama iz `globals.css`.

### Korištenje

```typescript
import { ds } from '@/lib/design-system';

// Direktan pristup
const lightPrimary = ds.colors.light.primary;      // 'oklch(0.205 0 0)'
const darkPrimary = ds.colors.dark.primary;        // 'oklch(0.922 0 0)'

// Korištenje helper funkcije
const primaryColor = ds.getColor('primary', 'light');
```

### Dostupne boje

**Osnovne boje:**
- `background` / `foreground`
- `primary` / `primaryForeground`
- `secondary` / `secondaryForeground`
- `muted` / `mutedForeground`
- `accent` / `accentForeground`
- `destructive` / `destructiveForeground`

**UI elementi:**
- `border`, `input`, `ring`
- `card` / `cardForeground`
- `popover` / `popoverForeground`
- `sidebar*` (8 sidebar boja)

**Chart boje:**
- `chart1`, `chart2`, `chart3`, `chart4`, `chart5`

### Primjer u komponenti

```tsx
// U CSS-in-JS ili inline styles
const buttonStyle = {
  backgroundColor: ds.colors.light.primary,
  color: ds.colors.light.primaryForeground,
};

// Sa Tailwind CSS varijablama (preporučeno)
<button className="bg-primary text-primary-foreground">
  Klikni me
</button>
```

---

## Typography

Kompletan typography sistem sa font sizes, weights, line heights i font families.

### Font Sizes

```typescript
import { ds } from '@/lib/design-system';

const sizes = {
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
};

// Korištenje
const fontSize = ds.typography.sizes.lg;
// ili
const fontSize = ds.getTypographySize('lg'); // '1.125rem'
```

### Font Weights

```typescript
const weights = {
  light: 300,
  normal: 400,
  medium: 500,
  semibold: 600,
  bold: 700,
  extrabold: 800,
};

// Korištenje
const fontWeight = ds.typography.weights.semibold; // 600
// ili
const fontWeight = ds.getTypographyWeight('semibold'); // 600
```

### Line Heights

```typescript
const lineHeights = {
  none: 1,
  tight: 1.25,
  snug: 1.375,
  normal: 1.5,
  relaxed: 1.625,
  loose: 2,
};

// Korištenje
const lineHeight = ds.typography.lineHeights.relaxed; // 1.625
```

### Font Families

```typescript
const families = {
  sans: 'var(--font-geist-sans)',
  mono: 'var(--font-geist-mono)',
};

// Korištenje
const fontFamily = ds.typography.families.sans;
```

### Primjer

```tsx
const headingStyle = {
  fontSize: ds.typography.sizes['3xl'],
  fontWeight: ds.typography.weights.bold,
  lineHeight: ds.typography.lineHeights.tight,
  fontFamily: ds.typography.families.sans,
};

<h1 style={headingStyle}>Naslov</h1>
```

---

## Spacing

Tailwind-kompatibilan spacing scale za margins, paddings, gaps, itd.

### Scale

```typescript
const spacing = {
  0: '0',
  0.5: '0.125rem',  // 2px
  1: '0.25rem',     // 4px
  2: '0.5rem',      // 8px
  3: '0.75rem',     // 12px
  4: '1rem',        // 16px
  6: '1.5rem',      // 24px
  8: '2rem',        // 32px
  12: '3rem',       // 48px
  16: '4rem',       // 64px
  // ... do 96
};
```

### Korištenje

```typescript
import { ds } from '@/lib/design-system';

// Direktan pristup
const padding = ds.spacing[4]; // '1rem'

// Helper funkcija
const margin = ds.getSpacing(6); // '1.5rem'
```

### Primjer

```tsx
const cardStyle = {
  padding: ds.spacing[6],    // 24px
  marginBottom: ds.spacing[4], // 16px
  gap: ds.spacing[2],        // 8px
};

<div style={cardStyle}>Card sadržaj</div>
```

---

## Border Radius

Konzistentni border radius vrijednosti.

### Scale

```typescript
const radius = {
  none: '0',
  sm: 'calc(0.625rem - 4px)',
  md: 'calc(0.625rem - 2px)',
  lg: '0.625rem',               // var(--radius)
  xl: 'calc(0.625rem + 4px)',
  '2xl': '1rem',
  '3xl': '1.5rem',
  full: '9999px',
};
```

### Korištenje

```typescript
import { ds } from '@/lib/design-system';

const borderRadius = ds.radius.lg; // '0.625rem'
// ili
const borderRadius = ds.getRadius('md');
```

### Primjer

```tsx
const buttonStyle = {
  borderRadius: ds.radius.md,
};

<button style={buttonStyle}>Button</button>

// Sa Tailwind (preporučeno)
<button className="rounded-lg">Button</button>
```

---

## Shadows

Tailwind shadow vrijednosti za različite nivoe.

### Scale

```typescript
const shadows = {
  xs: '0 1px 2px 0 rgb(0 0 0 / 0.05)',
  sm: '0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)',
  md: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)',
  lg: '0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)',
  xl: '0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)',
  '2xl': '0 25px 50px -12px rgb(0 0 0 / 0.25)',
  inner: 'inset 0 2px 4px 0 rgb(0 0 0 / 0.05)',
  none: 'none',
};
```

### Korištenje

```typescript
import { ds } from '@/lib/design-system';

const boxShadow = ds.shadows.lg;
// ili
const boxShadow = ds.getShadow('md');
```

### Primjer

```tsx
const cardStyle = {
  boxShadow: ds.shadows.sm,
};

<div style={cardStyle}>Card sa shadow</div>

// Sa Tailwind (preporučeno)
<div className="shadow-sm">Card</div>
```

---

## Breakpoints

Responsive breakpoints za media queries.

### Vrijednosti

```typescript
const breakpoints = {
  sm: '640px',
  md: '768px',
  lg: '1024px',
  xl: '1280px',
  '2xl': '1536px',
};
```

### Korištenje

```typescript
import { ds } from '@/lib/design-system';

// Direktan pristup
const mdBreakpoint = ds.breakpoints.md; // '768px'

// Helper funkcija za media query
const mediaQuery = ds.getMediaQuery('md');
// '@media (min-width: 768px)'
```

### Primjer

```tsx
// U CSS-in-JS
const styles = {
  [ds.getMediaQuery('md')]: {
    fontSize: ds.typography.sizes.lg,
  },
};

// Sa Tailwind (preporučeno)
<div className="text-base md:text-lg">
  Responsive text
</div>
```

---

## Z-Index

Standardizovani z-index vrijednosti za layering.

### Scale

```typescript
const zIndex = {
  base: 0,
  dropdown: 1000,
  sticky: 1020,
  fixed: 1030,
  backdrop: 1040,
  modal: 1050,
  popover: 1060,
  tooltip: 1070,
};
```

### Korištenje

```typescript
import { ds } from '@/lib/design-system';

const zIndex = ds.zIndex.modal; // 1050
// ili
const zIndex = ds.getZIndex('modal'); // 1050
```

### Primjer

```tsx
const modalStyle = {
  zIndex: ds.zIndex.modal,
};

<div style={modalStyle}>Modal</div>
```

---

## Transitions

Predefined transition vrijednosti za animacije.

### Durations

```typescript
const durations = {
  fast: '150ms',
  base: '200ms',
  slow: '300ms',
  slower: '500ms',
};
```

### Timing Functions

```typescript
const timings = {
  linear: 'linear',
  ease: 'ease',
  easeIn: 'ease-in',
  easeOut: 'ease-out',
  easeInOut: 'ease-in-out',
};
```

### Presets

```typescript
const presets = {
  fade: 'opacity 200ms ease-in-out',
  slide: 'transform 200ms ease-in-out',
  scale: 'transform 200ms ease-in-out',
  all: 'all 200ms ease-in-out',
};
```

### Korištenje

```typescript
import { ds } from '@/lib/design-system';

// Korištenje preset-a
const transition = ds.getTransition('fade');
// 'opacity 200ms ease-in-out'

// Kreiranje custom transition-a
const customTransition = ds.createTransition('transform', 'slow', 'easeOut');
// 'transform 300ms ease-out'
```

### Primjer

```tsx
const buttonStyle = {
  transition: ds.transitions.presets.all,
};

// Ili custom
const hoverStyle = {
  transition: ds.createTransition('background-color', 'base', 'easeInOut'),
};
```

---

## Helper funkcije

Design system pruža type-safe helper funkcije za lakši pristup vrijednostima.

### Sve dostupne funkcije

```typescript
// Boje
ds.getColor('primary', 'light') // → 'oklch(0.205 0 0)'

// Spacing
ds.getSpacing(4) // → '1rem'

// Typography
ds.getTypographySize('lg') // → '1.125rem'
ds.getTypographyWeight('semibold') // → 600

// Radius
ds.getRadius('md') // → 'calc(0.625rem - 2px)'

// Shadows
ds.getShadow('lg') // → '0 10px 15px -3px...'

// Z-Index
ds.getZIndex('modal') // → 1050

// Media Queries
ds.getMediaQuery('md') // → '@media (min-width: 768px)'

// Transitions
ds.getTransition('fade') // → 'opacity 200ms ease-in-out'
ds.createTransition('opacity', 'slow', 'easeOut') // → 'opacity 300ms ease-out'
```

---

## Best Practices

### 1. Koristi Tailwind gdje god je moguće

```tsx
// ✅ Dobro (Tailwind klase)
<button className="bg-primary text-primary-foreground rounded-md px-4 py-2">
  Klikni
</button>

// ⚠️ OK, ali manje fleksibilno (inline styles)
<button style={{
  backgroundColor: ds.colors.light.primary,
  color: ds.colors.light.primaryForeground,
}}>
  Klikni
</button>
```

### 2. Koristi design tokens za custom komponente

```tsx
// ✅ Dobro
const CustomCard = () => {
  return (
    <div style={{
      padding: ds.spacing[6],
      borderRadius: ds.radius.lg,
      boxShadow: ds.shadows.sm,
    }}>
      Card sadržaj
    </div>
  );
};
```

### 3. Koristi TypeScript tipove

```typescript
// ✅ Type-safe
import { ColorToken, SpacingToken } from '@/lib/design-system';

interface ButtonProps {
  variant?: ColorToken;
  spacing?: SpacingToken;
}
```

### 4. Centralizuj stilove u jednom mjestu

```typescript
// styles.ts
import { ds } from '@/lib/design-system';

export const buttonStyles = {
  base: {
    padding: `${ds.spacing[2]} ${ds.spacing[4]}`,
    borderRadius: ds.radius.md,
    transition: ds.transitions.presets.all,
  },
  primary: {
    backgroundColor: ds.colors.light.primary,
    color: ds.colors.light.primaryForeground,
  },
};
```

### 5. Dark mode sa helper funkcijama

```tsx
import { useTheme } from 'next-themes';
import { ds } from '@/lib/design-system';

function MyComponent() {
  const { theme } = useTheme();
  const mode = theme === 'dark' ? 'dark' : 'light';

  return (
    <div style={{
      backgroundColor: ds.getColor('background', mode),
      color: ds.getColor('foreground', mode),
    }}>
      Sadržaj
    </div>
  );
}
```

---

## Zaključak

Mekteb Design System pruža:
- ✅ **Konzistentnost** - Svi design tokeni na jednom mjestu
- ✅ **Type Safety** - TypeScript tipovi sprečavaju greške
- ✅ **Dark Mode** - Automatska podrška
- ✅ **Lako održavanje** - Promjene se vrše u jednom fajlu
- ✅ **Dokumentacija** - Sve je dobro dokumentovano

Za pitanja ili sugestije, kontaktirajte tim za razvoj.

---

**Verzija:** 1.0.0
**Datum:** 2025-10-19
