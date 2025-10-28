import {
  Stepen1Progress,
  Stepen2Progress,
  Stepen3Progress,
  Stepen4Progress,
} from '../types/progress';

// Get total number of items for a stepen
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

// Get number of completed items from progress object
export function getCompletedItemsForStepen(
  progress: Stepen1Progress | Stepen2Progress | Stepen3Progress | Stepen4Progress
): number {
  return Object.values(progress).filter((value) => value === true).length;
}

// Calculate progress percentage
export function calculateProgressPercentage(
  stepen: 1 | 2 | 3 | 4 | 5,
  progress: Stepen1Progress | Stepen2Progress | Stepen3Progress | Stepen4Progress
): number {
  const total = getTotalItemsForStepen(stepen);
  if (total === 0) return 0;

  const completed = getCompletedItemsForStepen(progress);
  return Math.round((completed / total) * 100);
}

// Generate random progress for mock data
export function generateRandomProgress(
  stepen: 1 | 2 | 3 | 4
): Stepen1Progress | Stepen2Progress | Stepen3Progress | Stepen4Progress {
  const randomBoolean = () => Math.random() > 0.5;

  switch (stepen) {
    case 1:
      return {
        sehadet: randomBoolean(),
        fatiha: randomBoolean(),
        sura_ihlas: randomBoolean(),
        sura_felek: randomBoolean(),
        sura_nas: randomBoolean(),
        sura_leheb: randomBoolean(),
        sura_ennasr: randomBoolean(),
        sura_kevser: randomBoolean(),
        sura_el_asr: randomBoolean(),
        sura_fil: randomBoolean(),
        sura_kurejs: randomBoolean(),
        sura_maun: randomBoolean(),
        islamski_ruknovi: randomBoolean(),
        imanski_ruknovi: randomBoolean(),
        abdest_farzovi: randomBoolean(),
        abdest_sunneti: randomBoolean(),
        ezan: randomBoolean(),
        ikamet: randomBoolean(),
        namaz_sabah: randomBoolean(),
        namaz_podne: randomBoolean(),
        namaz_ikindija: randomBoolean(),
        namaz_aksam: randomBoolean(),
        namaz_jacija: randomBoolean(),
      } as Stepen1Progress;

    case 2:
      return {
        harf_elif: randomBoolean(),
        harf_ba: randomBoolean(),
        harf_ta: randomBoolean(),
        harf_tha: randomBoolean(),
        harf_dzim: randomBoolean(),
        harf_ha: randomBoolean(),
        harf_kha: randomBoolean(),
        harf_dal: randomBoolean(),
        harf_zal: randomBoolean(),
        harf_ra: randomBoolean(),
        harf_za: randomBoolean(),
        harf_sin: randomBoolean(),
        harf_sin_shin: randomBoolean(),
        harf_sad: randomBoolean(),
        harf_dad: randomBoolean(),
        harf_ta_emphatic: randomBoolean(),
        harf_za_emphatic: randomBoolean(),
        harf_ain: randomBoolean(),
        harf_ghain: randomBoolean(),
        harf_fa: randomBoolean(),
        harf_kaf: randomBoolean(),
        harf_kef: randomBoolean(),
        harf_lam: randomBoolean(),
        harf_mim: randomBoolean(),
        harf_nun: randomBoolean(),
        harf_vav: randomBoolean(),
        harf_ha_end: randomBoolean(),
        harf_hemze: randomBoolean(),
      } as Stepen2Progress;

    case 3:
      const stepen3Progress: Stepen3Progress = {} as Stepen3Progress;
      for (let i = 1; i <= 50; i++) {
        const key = `stranica_${i}` as keyof Stepen3Progress;
        stepen3Progress[key] = randomBoolean();
      }
      return stepen3Progress;

    case 4:
      return {
        makharidz: randomBoolean(),
        sifati_harfova: randomBoolean(),
        gunna: randomBoolean(),
        idgham: randomBoolean(),
        ikhfa: randomBoolean(),
        iqlab: randomBoolean(),
        izhar: randomBoolean(),
        medovi: randomBoolean(),
        vukuf_ibtida: randomBoolean(),
        pravila_tenvina_nun_sakina: randomBoolean(),
        pravila_mim_sakina: randomBoolean(),
        teska_laka_slova: randomBoolean(),
        pravila_ra_lam: randomBoolean(),
        pravila_vakf_ibtida: randomBoolean(),
      } as Stepen4Progress;

    default:
      return {} as Stepen1Progress;
  }
}

// Get progress items with their status
export function getProgressItemsForStepen(
  stepen: 1 | 2 | 3 | 4,
  progress: Stepen1Progress | Stepen2Progress | Stepen3Progress | Stepen4Progress
): Array<{ key: string; label: string; completed: boolean }> {
  const entries = Object.entries(progress);
  return entries.map(([key, completed]) => ({
    key,
    label: key, // Will be mapped to readable names in progressConstants
    completed: completed as boolean,
  }));
}
