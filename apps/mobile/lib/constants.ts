/**
 * Centralizovane konstante za mobile aplikaciju
 * Kopirano iz apps/web/lib/constants.ts za konzistentnost
 */

// Kratki nazivi stepena (za badge-eve i kompaktne prikaze)
export const STEPEN_NAMES_SHORT: Record<number, string> = {
  1: "I Stepen",
  2: "II Stepen",
  3: "III Stepen",
  4: "IV Stepen",
  5: "V Stepen",
};

// Detaljni nazivi stepena (za headere i opise)
export const STEPEN_NAMES_DETAILED: Record<number, string> = {
  1: "I Stepen - Osnove",
  2: "II Stepen - Sufara",
  3: "III Stepen - Hatma",
  4: "IV Stepen - Tedzvid",
  5: "V Stepen - Napredni",
};

// Kompatibilnost sa starim kodom - stepenNames (detaljni)
export const stepenNames: Record<number, string> = {
  1: "I stepen - Osnove",
  2: "II stepen - Sufara",
  3: "III stepen - Hatma",
  4: "IV stepen - Ilmihal",
  5: "V stepen - Hifz",
};

// Konfiguracija stepena za dashboard prikaz
export const STEPEN_CONFIG: Record<number, { name: string; totalItems: number }> = {
  1: { name: "I Stepen - Osnove", totalItems: 23 },
  2: { name: "II Stepen - Sufara", totalItems: 28 },
  3: { name: "III Stepen - Hatma", totalItems: 50 },
  4: { name: "IV Stepen - Tedzvid", totalItems: 14 },
  5: { name: "V Stepen - Napredni", totalItems: 0 },
};

/**
 * Helper funkcija za dobijanje naziva stepena
 * @param stepen - Broj stepena (1-5)
 * @param detailed - Da li vratiti detaljni naziv (default: false)
 * @returns Naziv stepena ili fallback vrijednost
 */
export function getStepenLabel(stepen: number, detailed = false): string {
  if (detailed) {
    return STEPEN_NAMES_DETAILED[stepen] || `${stepen}. Stepen`;
  }
  return STEPEN_NAMES_SHORT[stepen] || `${stepen}. Stepen`;
}

/**
 * Get total number of items for a stepen
 */
export function getTotalItemsForStepen(stepen: 1 | 2 | 3 | 4 | 5): number {
  switch (stepen) {
    case 1:
      return 23; // I Stepen - Osnove
    case 2:
      return 28; // II Stepen - SUFARA
    case 3:
      return 50; // III Stepen - KUR'AN
    case 4:
      return 14; // IV Stepen - TEDZVID
    case 5:
      return 0; // V Stepen - Not defined yet
    default:
      return 0;
  }
}

/**
 * Get number of completed items from progress object
 */
export function getCompletedItemsForStepen(
  progress: Record<string, boolean>
): number {
  return Object.values(progress).filter((value) => value === true).length;
}

/**
 * Calculate progress percentage
 */
export function calculateProgressPercentage(
  stepen: 1 | 2 | 3 | 4 | 5,
  progress: Record<string, boolean> | undefined | null
): number {
  if (!progress) return 0;
  const total = getTotalItemsForStepen(stepen);
  if (total === 0) return 0;

  const completed = getCompletedItemsForStepen(progress);
  return Math.round((completed / total) * 100);
}

// ============================================
// Mobile-specific Constants
// ============================================

/**
 * API endpoints za mobile
 */
export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: "/mobile/auth/login",
    VERIFY: "/mobile/auth/verify",
    LOGOUT: "/mobile/auth/logout",
  },
  DIJETE: {
    PROFILE: "/mobile/student/me",
    LESSONS: "/mobile/lessons",
    PROGRESS: "/mobile/student/progress",
    QUIZ: "/mobile/quizzes",
    MESSAGES: "/mobile/messages",
  },
  RODITELJ: {
    PROFILE: "/mobile/parent/me",
    CHILDREN: "/mobile/parent/children",
    MESSAGES: "/mobile/messages",
    ATTENDANCE: "/mobile/parent/attendance",
    ABSENCE: "/mobile/odsustva",
  },
} as const;

/**
 * Screen names for navigation
 */
export const SCREENS = {
  AUTH: {
    LOGIN: "/(auth)/login",
    FORGOT_PASSWORD: "/(auth)/forgot-password",
  },
  DIJETE: {
    HOME: "/(app)/(dijete)",
    LESSONS: "/(app)/(dijete)/lekcije",
    QUIZ: "/(app)/(dijete)/kvizovi",
    PROFILE: "/(app)/(dijete)/profil",
  },
  RODITELJ: {
    HOME: "/(app)/(roditelj)/(tabs)",
    CHILDREN: "/(app)/(roditelj)/(tabs)/djeca",
    MESSAGES: "/(app)/(roditelj)/(tabs)/poruke",
    PROFILE: "/(app)/(roditelj)/(tabs)/profil",
  },
} as const;

/**
 * Cache keys for MMKV storage
 */
export const CACHE_KEYS = {
  LESSONS: "cache_lessons",
  PROGRESS: "cache_progress",
  MESSAGES: "cache_messages",
  CHILDREN: "cache_children",
  LAST_SYNC: "cache_last_sync",
} as const;

/**
 * Cache TTL values in milliseconds
 */
export const CACHE_TTL = {
  SHORT: 5 * 60 * 1000, // 5 minutes
  MEDIUM: 30 * 60 * 1000, // 30 minutes
  LONG: 60 * 60 * 1000, // 1 hour
  DAY: 24 * 60 * 60 * 1000, // 24 hours
} as const;

/**
 * Colors matching Tailwind config
 * Bazirano na logu: zlatna (#E5A800) + siva (#5C5C5C)
 */
export const COLORS = {
  primary: {
    DEFAULT: "#E5A800", // Zlatna iz loga
    dark: "#CA8A04",
    light: "#FBBF24",
  },
  secondary: {
    DEFAULT: "#5C5C5C", // Siva iz loga
    dark: "#3F3F46",
    light: "#A1A1AA",
  },
  success: "#10b981",
  warning: "#f59e0b",
  error: "#ef4444",
  info: "#3b82f6",
  background: {
    light: "#FAFAFA",
    dark: "#18181B",
  },
  text: {
    primary: "#18181B",
    secondary: "#5C5C5C",
  },
} as const;

/**
 * Test credentials za development i testing
 * Ovi kredencijali odgovaraju korisnicima iz seed podataka (prisma/seed.ts)
 *
 * Isti credentials kao web seed.ts:
 * - test.dijete@mekteb.ba / password123
 * - test.roditelj@mekteb.ba / password123
 */
export const TEST_CREDENTIALS = {
  STUDENT: {
    email: "test.dijete@mekteb.ba",
    password: "password123",
    organizationId: "org_1",
    label: "Test Login - Učenik",
    expectedRole: "DIJETE" as const,
  },
  PARENT: {
    email: "test.roditelj@mekteb.ba",
    password: "password123",
    organizationId: "org_1",
    label: "Test Login - Roditelj",
    expectedRole: "RODITELJ" as const,
  },
} as const;
