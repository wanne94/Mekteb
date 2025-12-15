/**
 * Utility funkcije i tipovi za rad sa napretkom učenika
 */

// ==================== PROGRESS TYPES ====================

// I Stepen - Osnove (23 stavke)
export interface Stepen1Progress {
  sehadet: boolean;
  fatiha: boolean;
  sura_ihlas: boolean;
  sura_felek: boolean;
  sura_nas: boolean;
  sura_leheb: boolean;
  sura_ennasr: boolean;
  sura_kevser: boolean;
  sura_el_asr: boolean;
  sura_fil: boolean;
  sura_kurejs: boolean;
  sura_maun: boolean;
  islamski_ruknovi: boolean;
  imanski_ruknovi: boolean;
  abdest_farzovi: boolean;
  abdest_sunneti: boolean;
  ezan: boolean;
  ikamet: boolean;
  namaz_sabah: boolean;
  namaz_podne: boolean;
  namaz_ikindija: boolean;
  namaz_aksam: boolean;
  namaz_jacija: boolean;
}

// II Stepen - SUFARA (28 harfova)
export interface Stepen2Progress {
  harf_elif: boolean;
  harf_ba: boolean;
  harf_ta: boolean;
  harf_tha: boolean;
  harf_dzim: boolean;
  harf_ha: boolean;
  harf_kha: boolean;
  harf_dal: boolean;
  harf_zal: boolean;
  harf_ra: boolean;
  harf_za: boolean;
  harf_sin: boolean;
  harf_sin_shin: boolean;
  harf_sad: boolean;
  harf_dad: boolean;
  harf_ta_emphatic: boolean;
  harf_za_emphatic: boolean;
  harf_ain: boolean;
  harf_ghain: boolean;
  harf_fa: boolean;
  harf_kaf: boolean;
  harf_kef: boolean;
  harf_lam: boolean;
  harf_mim: boolean;
  harf_nun: boolean;
  harf_vav: boolean;
  harf_ha_end: boolean;
  harf_hemze: boolean;
}

// III Stepen - KUR'AN (50 stranica)
export interface Stepen3Progress {
  stranica_1: boolean;
  stranica_2: boolean;
  stranica_3: boolean;
  stranica_4: boolean;
  stranica_5: boolean;
  stranica_6: boolean;
  stranica_7: boolean;
  stranica_8: boolean;
  stranica_9: boolean;
  stranica_10: boolean;
  stranica_11: boolean;
  stranica_12: boolean;
  stranica_13: boolean;
  stranica_14: boolean;
  stranica_15: boolean;
  stranica_16: boolean;
  stranica_17: boolean;
  stranica_18: boolean;
  stranica_19: boolean;
  stranica_20: boolean;
  stranica_21: boolean;
  stranica_22: boolean;
  stranica_23: boolean;
  stranica_24: boolean;
  stranica_25: boolean;
  stranica_26: boolean;
  stranica_27: boolean;
  stranica_28: boolean;
  stranica_29: boolean;
  stranica_30: boolean;
  stranica_31: boolean;
  stranica_32: boolean;
  stranica_33: boolean;
  stranica_34: boolean;
  stranica_35: boolean;
  stranica_36: boolean;
  stranica_37: boolean;
  stranica_38: boolean;
  stranica_39: boolean;
  stranica_40: boolean;
  stranica_41: boolean;
  stranica_42: boolean;
  stranica_43: boolean;
  stranica_44: boolean;
  stranica_45: boolean;
  stranica_46: boolean;
  stranica_47: boolean;
  stranica_48: boolean;
  stranica_49: boolean;
  stranica_50: boolean;
}

// IV Stepen - TEDŽVID (14 pravila)
export interface Stepen4Progress {
  makharidz: boolean;
  sifati_harfova: boolean;
  gunna: boolean;
  idgham: boolean;
  ikhfa: boolean;
  iqlab: boolean;
  izhar: boolean;
  medovi: boolean;
  vukuf_ibtida: boolean;
  pravila_tenvina_nun_sakina: boolean;
  pravila_mim_sakina: boolean;
  teska_laka_slova: boolean;
  pravila_ra_lam: boolean;
  pravila_vakf_ibtida: boolean;
}

// ==================== PROGRESS LABELS ====================

// Readable names for Stepen 1 items
export const STEPEN1_LABELS: Record<keyof Stepen1Progress, string> = {
  sehadet: 'Šehadet i njegovo značenje',
  fatiha: 'Fatiha',
  sura_ihlas: 'Sura Ihlas',
  sura_felek: 'Sura Felek',
  sura_nas: 'Sura Nas',
  sura_leheb: 'Sura Leheb',
  sura_ennasr: 'Sura En-Nasr',
  sura_kevser: 'Sura Kevser',
  sura_el_asr: 'Sura El-Asr',
  sura_fil: 'Sura Fil',
  sura_kurejs: 'Sura Kurejš',
  sura_maun: 'Sura Maun',
  islamski_ruknovi: 'Islamski ruknovi',
  imanski_ruknovi: 'Imanski ruknovi',
  abdest_farzovi: 'Abdest - Farzovi',
  abdest_sunneti: 'Abdest - Sunneti',
  ezan: 'Ezan',
  ikamet: 'Ikamet',
  namaz_sabah: 'Namaz - Sabah',
  namaz_podne: 'Namaz - Podne',
  namaz_ikindija: 'Namaz - Ikindija',
  namaz_aksam: 'Namaz - Akšam',
  namaz_jacija: 'Namaz - Jacija',
};

// Readable names for Stepen 2 items (Arabic letters)
export const STEPEN2_LABELS: Record<keyof Stepen2Progress, string> = {
  harf_elif: 'ا - Elif',
  harf_ba: 'ب - Ba',
  harf_ta: 'ت - Ta',
  harf_tha: 'ث - Tha',
  harf_dzim: 'ج - Džim',
  harf_ha: 'ح - Ha',
  harf_kha: 'خ - Kha',
  harf_dal: 'د - Dal',
  harf_zal: 'ذ - Zal',
  harf_ra: 'ر - Ra',
  harf_za: 'ز - Za',
  harf_sin: 'س - Sin',
  harf_sin_shin: 'ش - Šin',
  harf_sad: 'ص - Sad',
  harf_dad: 'ض - Dad',
  harf_ta_emphatic: "ط - Ta'",
  harf_za_emphatic: "ظ - Za'",
  harf_ain: 'ع - Ain',
  harf_ghain: 'غ - Ghain',
  harf_fa: 'ف - Fa',
  harf_kaf: 'ق - Kaf',
  harf_kef: 'ك - Kef',
  harf_lam: 'ل - Lam',
  harf_mim: 'م - Mim',
  harf_nun: 'ن - Nun',
  harf_vav: 'و - Vav',
  harf_ha_end: 'ه - Ha',
  harf_hemze: 'ء - Hemze',
};

// Readable names for Stepen 3 items (Quran pages)
export const STEPEN3_LABELS: Record<keyof Stepen3Progress, string> = {
  stranica_1: 'Stranica 1',
  stranica_2: 'Stranica 2',
  stranica_3: 'Stranica 3',
  stranica_4: 'Stranica 4',
  stranica_5: 'Stranica 5',
  stranica_6: 'Stranica 6',
  stranica_7: 'Stranica 7',
  stranica_8: 'Stranica 8',
  stranica_9: 'Stranica 9',
  stranica_10: 'Stranica 10',
  stranica_11: 'Stranica 11',
  stranica_12: 'Stranica 12',
  stranica_13: 'Stranica 13',
  stranica_14: 'Stranica 14',
  stranica_15: 'Stranica 15',
  stranica_16: 'Stranica 16',
  stranica_17: 'Stranica 17',
  stranica_18: 'Stranica 18',
  stranica_19: 'Stranica 19',
  stranica_20: 'Stranica 20',
  stranica_21: 'Stranica 21',
  stranica_22: 'Stranica 22',
  stranica_23: 'Stranica 23',
  stranica_24: 'Stranica 24',
  stranica_25: 'Stranica 25',
  stranica_26: 'Stranica 26',
  stranica_27: 'Stranica 27',
  stranica_28: 'Stranica 28',
  stranica_29: 'Stranica 29',
  stranica_30: 'Stranica 30',
  stranica_31: 'Stranica 31',
  stranica_32: 'Stranica 32',
  stranica_33: 'Stranica 33',
  stranica_34: 'Stranica 34',
  stranica_35: 'Stranica 35',
  stranica_36: 'Stranica 36',
  stranica_37: 'Stranica 37',
  stranica_38: 'Stranica 38',
  stranica_39: 'Stranica 39',
  stranica_40: 'Stranica 40',
  stranica_41: 'Stranica 41',
  stranica_42: 'Stranica 42',
  stranica_43: 'Stranica 43',
  stranica_44: 'Stranica 44',
  stranica_45: 'Stranica 45',
  stranica_46: 'Stranica 46',
  stranica_47: 'Stranica 47',
  stranica_48: 'Stranica 48',
  stranica_49: 'Stranica 49',
  stranica_50: 'Stranica 50',
};

// Readable names for Stepen 4 items (Tajweed rules)
export const STEPEN4_LABELS: Record<keyof Stepen4Progress, string> = {
  makharidz: 'Izgovor harfova (makharidž)',
  sifati_harfova: 'Sifati harfova',
  gunna: 'Gunna',
  idgham: 'Idgham',
  ikhfa: 'Ikhfa',
  iqlab: 'Iqlab',
  izhar: 'Izhar',
  medovi: 'Medovi (kratki i dugi)',
  vukuf_ibtida: 'Vukuf i ibtida (stajanje i početak)',
  pravila_tenvina_nun_sakina: 'Pravila tenvina i nun sâkina',
  pravila_mim_sakina: 'Pravila mim sâkina',
  teska_laka_slova: 'Teška i laka slova (tafhim i tarqiq)',
  pravila_ra_lam: 'Pravila vezana za ra i lam',
  pravila_vakf_ibtida: 'Pravila stajanja (vakf) i početka (ibtida)',
};

// ==================== PROGRESS GROUPS ====================

// Grouping structure for Stepen 1 (for better UI organization)
export const STEPEN1_GROUPS = {
  osnove: {
    title: 'Osnove',
    items: ['sehadet', 'fatiha'] as Array<keyof Stepen1Progress>,
  },
  kratke_sure: {
    title: '10 Kratkih Sura',
    items: [
      'sura_ihlas',
      'sura_felek',
      'sura_nas',
      'sura_leheb',
      'sura_ennasr',
      'sura_kevser',
      'sura_el_asr',
      'sura_fil',
      'sura_kurejs',
      'sura_maun',
    ] as Array<keyof Stepen1Progress>,
  },
  ruknovi: {
    title: 'Ruknovi',
    items: ['islamski_ruknovi', 'imanski_ruknovi'] as Array<keyof Stepen1Progress>,
  },
  abdest: {
    title: 'Abdest',
    items: ['abdest_farzovi', 'abdest_sunneti'] as Array<keyof Stepen1Progress>,
  },
  ezan_ikamet: {
    title: 'Ezan i Ikamet',
    items: ['ezan', 'ikamet'] as Array<keyof Stepen1Progress>,
  },
  namazi: {
    title: 'Pet dnevnih namaza',
    items: [
      'namaz_sabah',
      'namaz_podne',
      'namaz_ikindija',
      'namaz_aksam',
      'namaz_jacija',
    ] as Array<keyof Stepen1Progress>,
  },
};

// ==================== MAPPING PROGRESS KEY TO LESSON TITLE ====================

/**
 * Mapiranje progress ključeva na naslove lekcija u bazi
 * Koristi se za povezivanje frontend progress objekta sa lekcijama iz baze
 */
export const PROGRESS_KEY_TO_LESSON_TITLE: Record<string, string> = {
  // Stepen 1
  sehadet: 'Šehadet i njegovo značenje',
  fatiha: 'Fatiha',
  sura_ihlas: 'Sura Ihlas',
  sura_felek: 'Sura Felek',
  sura_nas: 'Sura Nas',
  sura_leheb: 'Sura Leheb',
  sura_ennasr: 'Sura EnNasr',
  sura_kevser: 'Sura Kevser',
  sura_el_asr: 'Sura El Asr',
  sura_fil: 'Sura Fil',
  sura_kurejs: 'Sura Kurejš',
  sura_maun: 'Sura Maun',
  islamski_ruknovi: 'Islamski ruknovi',
  imanski_ruknovi: 'Imanski ruknovi',
  abdest_farzovi: 'Abdest - Farzovi',
  abdest_sunneti: 'Abdest - Sunneti',
  ezan: 'Ezan',
  ikamet: 'Ikamet',
  namaz_sabah: 'Sabah namaz',
  namaz_podne: 'Podne namaz',
  namaz_ikindija: 'Ikindija namaz',
  namaz_aksam: 'Akšam namaz',
  namaz_jacija: 'Jacija namaz',
  // Stepen 2
  harf_elif: 'Elif - ا',
  harf_ba: 'Ba - ب',
  harf_ta: 'Ta - ت',
  harf_tha: 'Tha - ث',
  harf_dzim: 'Džim - ج',
  harf_ha: 'Ha - ح',
  harf_kha: 'Kha - خ',
  harf_dal: 'Dal - د',
  harf_zal: 'Zal - ذ',
  harf_ra: 'Ra - ر',
  harf_za: 'Za - ز',
  harf_sin: 'Sin - س',
  harf_sin_shin: 'Šin - ش',
  harf_sad: 'Sad - ص',
  harf_dad: 'Dad - ض',
  harf_ta_emphatic: "Ta' - ط",
  harf_za_emphatic: "Za' - ظ",
  harf_ain: 'Ain - ع',
  harf_ghain: 'Ghain - غ',
  harf_fa: 'Fa - ف',
  harf_kaf: 'Kaf - ق',
  harf_kef: 'Kef - ك',
  harf_lam: 'Lam - ل',
  harf_mim: 'Mim - م',
  harf_nun: 'Nun - ن',
  harf_vav: 'Vav - و',
  harf_ha_end: 'Ha - ه',
  harf_hemze: 'Hemze - ء',
  // Stepen 4
  makharidz: 'Izgovor harfova (makharidž)',
  sifati_harfova: 'Sifati harfova',
  gunna: 'Gunna',
  idgham: 'Idgham',
  ikhfa: 'Ikhfa',
  iqlab: 'Iqlab',
  izhar: 'Izhar',
  medovi: 'Medovi (kratki i dugi)',
  vukuf_ibtida: 'Vukuf i ibtida (stajanje i početak)',
  pravila_tenvina_nun_sakina: 'Pravila tenvina i nun sâkina',
  pravila_mim_sakina: 'Pravila mim sâkina',
  teska_laka_slova: 'Teška i laka slova (tafhim i tarqiq)',
  pravila_ra_lam: 'Pravila vezana za ra i lam',
  pravila_vakf_ibtida: 'Pravila stajanja (vakf) i početka (ibtida)',
};

// Za Stepen 3 generišemo dinamički jer su stranice numerisane
for (let i = 1; i <= 50; i++) {
  PROGRESS_KEY_TO_LESSON_TITLE[`stranica_${i}`] = `Stranica ${i}`;
}

// ==================== HELPER FUNCTIONS ====================

/**
 * Helper function to get labels for any stepen
 */
export function getLabelsForStepen(stepen: 1 | 2 | 3 | 4): Record<string, string> {
  switch (stepen) {
    case 1:
      return STEPEN1_LABELS;
    case 2:
      return STEPEN2_LABELS;
    case 3:
      return STEPEN3_LABELS;
    case 4:
      return STEPEN4_LABELS;
    default:
      return {};
  }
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
 * Calculate progress percentage based on stepen and progress object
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

/**
 * Check if all items for a stepen are completed
 */
export function isStepenComplete(
  stepen: 1 | 2 | 3 | 4,
  progress: Record<string, boolean> | undefined | null
): boolean {
  if (!progress) return false;
  const total = getTotalItemsForStepen(stepen);
  const completed = getCompletedItemsForStepen(progress);
  return completed >= total;
}

/**
 * Create empty progress object for a stepen
 */
export function createEmptyProgress(stepen: 1 | 2 | 3 | 4): Record<string, boolean> {
  const labels = getLabelsForStepen(stepen);
  const progress: Record<string, boolean> = {};
  for (const key of Object.keys(labels)) {
    progress[key] = false;
  }
  return progress;
}

/**
 * Get stepen name
 */
export function getStepenName(stepen: number): string {
  switch (stepen) {
    case 1:
      return 'I Stepen - Osnove';
    case 2:
      return 'II Stepen - Sufara';
    case 3:
      return 'III Stepen - Kur\'an';
    case 4:
      return 'IV Stepen - Tedzvid';
    default:
      return `Stepen ${stepen}`;
  }
}
