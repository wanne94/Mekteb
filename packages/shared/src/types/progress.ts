// Progress types for each Stepen (Grade)

// I Stepen - Osnove (22 stavke)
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

// Union type for student progress based on their Stepen
export type StudentProgressByStepen =
  | { stepen: 1; progress: Stepen1Progress }
  | { stepen: 2; progress: Stepen2Progress }
  | { stepen: 3; progress: Stepen3Progress }
  | { stepen: 4; progress: Stepen4Progress };
