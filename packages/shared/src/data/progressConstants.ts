import { Stepen1Progress, Stepen2Progress, Stepen3Progress, Stepen4Progress } from '../types/progress';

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
  harf_ta_emphatic: 'ط - Ta\'',
  harf_za_emphatic: 'ظ - Za\'',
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

// Helper function to get labels for any stepen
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
