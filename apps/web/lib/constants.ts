/**
 * Centralizovane konstante za aplikaciju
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
  4: "IV Stepen - Tedžvid",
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
      return 14; // IV Stepen - TEDŽVID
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
