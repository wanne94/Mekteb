// Mock Data za Mekteb Aplikaciju
// Kompletan set realističnih podataka za sve dashboarde

import type {
  Student,
  Mualim,
  Parent,
  Admin,
  StudentNote,
  Subject,
  Lesson,
  Razred,
  OblastPredmet,
  Message,
  SubjectCompletion,
} from '../types';

// ==================== DATA ====================

// ==================== MUALIMI ====================

export const mualims: Mualim[] = [
  {
    id: 1,
    firstName: "Haris",
    lastName: "Softić",
    email: "haris.softic@mekteb.ba",
    phone: "+387 62 123 456",
    stepenIds: [1, 2],
    studentIds: [1, 2, 3, 4, 5, 6, 7],
  },
  {
    id: 2,
    firstName: "Fatima",
    lastName: "Begić",
    email: "fatima.begic@mekteb.ba",
    phone: "+387 61 234 567",
    stepenIds: [2, 3],
    studentIds: [8, 9, 10, 11, 12],
  },
  {
    id: 3,
    firstName: "Emir",
    lastName: "Hadžić",
    email: "emir.hadzic@mekteb.ba",
    phone: "+387 63 345 678",
    stepenIds: [3, 4],
    studentIds: [13, 14, 15, 16, 17],
  },
  {
    id: 4,
    firstName: "Amina",
    lastName: "Čolić",
    email: "amina.colic@mekteb.ba",
    phone: "+387 62 456 789",
    stepenIds: [4, 5],
    studentIds: [18, 19, 20, 21],
  },
  {
    id: 5,
    firstName: "Ibrahim",
    lastName: "Mujić",
    email: "ibrahim.mujic@mekteb.ba",
    phone: "+387 61 567 890",
    stepenIds: [1, 5],
    studentIds: [22, 23, 24, 25],
  },
];

// ==================== RODITELJI ====================

export const parents: Parent[] = [
  {
    id: 1,
    firstName: "Mustafa",
    lastName: "Mahmutović",
    email: "mustafa.mahmutovic@email.ba",
    phone: "+387 61 111 222",
    childrenIds: [1, 2],
  },
  {
    id: 2,
    firstName: "Hasan",
    lastName: "Softić",
    email: "hasan.softic@email.ba",
    phone: "+387 62 222 333",
    childrenIds: [3, 4],
  },
  {
    id: 3,
    firstName: "Kemal",
    lastName: "Hodžić",
    email: "kemal.hodzic@email.ba",
    phone: "+387 63 333 444",
    childrenIds: [5],
  },
  {
    id: 4,
    firstName: "Adnan",
    lastName: "Begić",
    email: "adnan.begic@email.ba",
    phone: "+387 61 444 555",
    childrenIds: [6, 7],
  },
  {
    id: 5,
    firstName: "Faruk",
    lastName: "Hasić",
    email: "faruk.hasic@email.ba",
    phone: "+387 62 555 666",
    childrenIds: [8],
  },
  {
    id: 6,
    firstName: "Esad",
    lastName: "Kurtović",
    email: "esad.kurtovic@email.ba",
    phone: "+387 63 666 777",
    childrenIds: [9, 10],
  },
  {
    id: 7,
    firstName: "Nedžad",
    lastName: "Spahić",
    email: "nedzad.spahic@email.ba",
    phone: "+387 61 777 888",
    childrenIds: [11],
  },
  {
    id: 8,
    firstName: "Senad",
    lastName: "Hadžić",
    email: "senad.hadzic@email.ba",
    phone: "+387 62 888 999",
    childrenIds: [12, 13],
  },
  {
    id: 9,
    firstName: "Nihad",
    lastName: "Čolić",
    email: "nihad.colic@email.ba",
    phone: "+387 63 999 000",
    childrenIds: [14],
  },
  {
    id: 10,
    firstName: "Damir",
    lastName: "Mujić",
    email: "damir.mujic@email.ba",
    phone: "+387 61 000 111",
    childrenIds: [15, 16, 17],
  },
  // Roditelji nesvrstanih učenika
  {
    id: 19,
    firstName: "Fahrudin",
    lastName: "Jusić",
    email: "fahrudin.jusic@email.ba",
    phone: "+387 61 123 789",
    childrenIds: [26],
  },
  {
    id: 20,
    firstName: "Emin",
    lastName: "Halilović",
    email: "emin.halilovic@email.ba",
    phone: "+387 62 456 123",
    childrenIds: [27],
  },
  {
    id: 21,
    firstName: "Samir",
    lastName: "Kurtanić",
    email: "samir.kurtanic@email.ba",
    phone: "+387 63 789 456",
    childrenIds: [28],
  },
  // Roditelji bez djece
  {
    id: 22,
    firstName: "Almir",
    lastName: "Husić",
    email: "almir.husic@email.ba",
    phone: "+387 61 234 890",
    childrenIds: [],
  },
  {
    id: 23,
    firstName: "Sejad",
    lastName: "Omerović",
    email: "sejad.omerovic@email.ba",
    phone: "+387 62 345 901",
    childrenIds: [],
  },
  {
    id: 24,
    firstName: "Nedim",
    lastName: "Sinanović",
    email: "nedim.sinanovic@email.ba",
    phone: "+387 63 456 012",
    childrenIds: [],
  },
  {
    id: 25,
    firstName: "Sanela",
    lastName: "Halilović",
    email: "sanela.halilovic@email.ba",
    phone: "+387 61 567 123",
    childrenIds: [],
  },
  {
    id: 26,
    firstName: "Zehra",
    lastName: "Ahmetović",
    email: "zehra.ahmetovic@email.ba",
    phone: "+387 62 678 234",
    childrenIds: [],
  },
];

// ==================== ADMINI ====================

export const admins: Admin[] = [
  {
    id: 1,
    firstName: "Omer",
    lastName: "Administratorović",
    email: "admin@mekteb.ba",
  },
  {
    id: 2,
    firstName: "Amina",
    lastName: "Adminić",
    email: "amina.admin@mekteb.ba",
  },
];

// ==================== UČENICI ====================

export const students: Student[] = [
  // Stepen 1
  {
    id: 1,
    firstName: "Ahmed",
    lastName: "Mahmutović",
    parentName: "Mustafa",
    dateOfBirth: "2010-03-15",
    phone: "+387 61 111 222",
    stepen: 1,
    mualimId: 1,
    parentId: 1,
    progress: {
      sehadet: true,
      fatiha: true,
      sura_ihlas: true,
      sura_felek: false,
      sura_nas: true,
      sura_leheb: false,
      sura_ennasr: false,
      sura_kevser: false,
      sura_el_asr: true,
      sura_fil: false,
      sura_kurejs: true,
      sura_maun: true,
      islamski_ruknovi: true,
      imanski_ruknovi: true,
      abdest_farzovi: true,
      abdest_sunneti: false,
      ezan: true,
      ikamet: false,
      namaz_sabah: false,
      namaz_podne: true,
      namaz_ikindija: false,
      namaz_aksam: true,
      namaz_jacija: true,
    },
    badges: ["100-percent-attendance", "first-stepen-master", "akida-expert"],
    notes: "Odličan učenik, marljiv i revan.",
  },
  {
    id: 2,
    firstName: "Aisha",
    lastName: "Mahmutović",
    parentName: "Mustafa",
    dateOfBirth: "2012-07-22",
    phone: "+387 61 111 222",
    stepen: 1,
    mualimId: 1,
    parentId: 1,
    progress: {
      sehadet: true,
      fatiha: true,
      sura_ihlas: false,
      sura_felek: true,
      sura_nas: true,
      sura_leheb: true,
      sura_ennasr: true,
      sura_kevser: false,
      sura_el_asr: true,
      sura_fil: false,
      sura_kurejs: true,
      sura_maun: true,
      islamski_ruknovi: true,
      imanski_ruknovi: true,
      abdest_farzovi: true,
      abdest_sunneti: true,
      ezan: true,
      ikamet: true,
      namaz_sabah: true,
      namaz_podne: false,
      namaz_ikindija: false,
      namaz_aksam: true,
      namaz_jacija: false,
    },
    badges: ["first-stepen-master", "10-days-streak"],
  },
  {
    id: 3,
    firstName: "Emir",
    lastName: "Softić",
    parentName: "Hasan",
    dateOfBirth: "2011-05-10",
    phone: "+387 62 222 333",
    stepen: 1,
    mualimId: 1,
    parentId: 2,
    progress: {
      sehadet: true,
      fatiha: true,
      sura_ihlas: true,
      sura_felek: false,
      sura_nas: true,
      sura_leheb: true,
      sura_ennasr: true,
      sura_kevser: false,
      sura_el_asr: false,
      sura_fil: true,
      sura_kurejs: false,
      sura_maun: true,
      islamski_ruknovi: true,
      imanski_ruknovi: true,
      abdest_farzovi: false,
      abdest_sunneti: true,
      ezan: false,
      ikamet: true,
      namaz_sabah: true,
      namaz_podne: true,
      namaz_ikindija: false,
      namaz_aksam: false,
      namaz_jacija: true,
    },
    badges: ["akida-expert"],
  },
  {
    id: 4,
    firstName: "Amina",
    lastName: "Softić",
    parentName: "Hasan",
    dateOfBirth: "2013-09-18",
    phone: "+387 62 222 333",
    stepen: 1,
    mualimId: 1,
    parentId: 2,
    progress: {
      sehadet: true,
      fatiha: true,
      sura_ihlas: true,
      sura_felek: true,
      sura_nas: true,
      sura_leheb: false,
      sura_ennasr: true,
      sura_kevser: true,
      sura_el_asr: true,
      sura_fil: false,
      sura_kurejs: true,
      sura_maun: false,
      islamski_ruknovi: true,
      imanski_ruknovi: true,
      abdest_farzovi: true,
      abdest_sunneti: true,
      ezan: false,
      ikamet: false,
      namaz_sabah: false,
      namaz_podne: true,
      namaz_ikindija: false,
      namaz_aksam: false,
      namaz_jacija: false,
    },
    badges: ["10-days-streak"],
  },
  {
    id: 5,
    firstName: "Lejla",
    lastName: "Hodžić",
    parentName: "Kemal",
    dateOfBirth: "2012-11-25",
    phone: "+387 63 333 444",
    stepen: 1,
    mualimId: 1,
    parentId: 3,
    progress: {
      sehadet: true,
      fatiha: true,
      sura_ihlas: true,
      sura_felek: false,
      sura_nas: false,
      sura_leheb: true,
      sura_ennasr: true,
      sura_kevser: true,
      sura_el_asr: true,
      sura_fil: true,
      sura_kurejs: true,
      sura_maun: false,
      islamski_ruknovi: false,
      imanski_ruknovi: true,
      abdest_farzovi: true,
      abdest_sunneti: true,
      ezan: false,
      ikamet: true,
      namaz_sabah: false,
      namaz_podne: false,
      namaz_ikindija: false,
      namaz_aksam: true,
      namaz_jacija: false,
    },
    badges: [],
  },

  // Stepen 2
  {
    id: 6,
    firstName: "Amar",
    lastName: "Begić",
    parentName: "Adnan",
    dateOfBirth: "2010-04-14",
    phone: "+387 61 444 555",
    stepen: 2,
    mualimId: 1,
    parentId: 4,
    progress: {
      harf_elif: false,
      harf_ba: true,
      harf_ta: true,
      harf_tha: true,
      harf_dzim: false,
      harf_ha: true,
      harf_kha: false,
      harf_dal: true,
      harf_zal: true,
      harf_ra: false,
      harf_za: true,
      harf_sin: false,
      harf_sin_shin: true,
      harf_sad: false,
      harf_dad: true,
      harf_ta_emphatic: false,
      harf_za_emphatic: false,
      harf_ain: true,
      harf_ghain: false,
      harf_fa: true,
      harf_kaf: true,
      harf_kef: true,
      harf_lam: true,
      harf_mim: true,
      harf_nun: true,
      harf_vav: true,
      harf_ha_end: false,
      harf_hemze: false,
    },
    badges: ["100-percent-attendance", "first-stepen-master", "second-stepen-master"],
  },
  {
    id: 7,
    firstName: "Sara",
    lastName: "Begić",
    parentName: "Adnan",
    dateOfBirth: "2012-08-30",
    phone: "+387 61 444 555",
    stepen: 2,
    mualimId: 1,
    parentId: 4,
    progress: {
      harf_elif: true,
      harf_ba: true,
      harf_ta: true,
      harf_tha: true,
      harf_dzim: false,
      harf_ha: true,
      harf_kha: true,
      harf_dal: true,
      harf_zal: true,
      harf_ra: true,
      harf_za: true,
      harf_sin: false,
      harf_sin_shin: false,
      harf_sad: false,
      harf_dad: false,
      harf_ta_emphatic: true,
      harf_za_emphatic: true,
      harf_ain: false,
      harf_ghain: false,
      harf_fa: false,
      harf_kaf: false,
      harf_kef: true,
      harf_lam: false,
      harf_mim: true,
      harf_nun: true,
      harf_vav: false,
      harf_ha_end: true,
      harf_hemze: false,
    },
    badges: ["first-stepen-master", "10-days-streak"],
  },
  {
    id: 8,
    firstName: "Tarik",
    lastName: "Hasić",
    parentName: "Faruk",
    dateOfBirth: "2011-02-20",
    phone: "+387 62 555 666",
    stepen: 2,
    mualimId: 2,
    parentId: 5,
    progress: {
      harf_elif: false,
      harf_ba: true,
      harf_ta: true,
      harf_tha: true,
      harf_dzim: true,
      harf_ha: false,
      harf_kha: true,
      harf_dal: false,
      harf_zal: false,
      harf_ra: true,
      harf_za: true,
      harf_sin: false,
      harf_sin_shin: true,
      harf_sad: true,
      harf_dad: true,
      harf_ta_emphatic: true,
      harf_za_emphatic: true,
      harf_ain: true,
      harf_ghain: false,
      harf_fa: false,
      harf_kaf: false,
      harf_kef: false,
      harf_lam: false,
      harf_mim: true,
      harf_nun: false,
      harf_vav: true,
      harf_ha_end: true,
      harf_hemze: true,
    },
    badges: ["first-stepen-master"],
  },
  {
    id: 9,
    firstName: "Hana",
    lastName: "Kurtović",
    parentName: "Esad",
    dateOfBirth: "2012-06-12",
    phone: "+387 63 666 777",
    stepen: 2,
    mualimId: 2,
    parentId: 6,
    progress: {
      harf_elif: false,
      harf_ba: true,
      harf_ta: false,
      harf_tha: true,
      harf_dzim: true,
      harf_ha: false,
      harf_kha: true,
      harf_dal: true,
      harf_zal: false,
      harf_ra: true,
      harf_za: true,
      harf_sin: false,
      harf_sin_shin: false,
      harf_sad: false,
      harf_dad: true,
      harf_ta_emphatic: true,
      harf_za_emphatic: false,
      harf_ain: false,
      harf_ghain: true,
      harf_fa: true,
      harf_kaf: true,
      harf_kef: true,
      harf_lam: false,
      harf_mim: true,
      harf_nun: false,
      harf_vav: false,
      harf_ha_end: false,
      harf_hemze: true,
    },
    badges: ["first-stepen-master", "10-days-streak"],
  },
  {
    id: 10,
    firstName: "Dina",
    lastName: "Kurtović",
    parentName: "Esad",
    dateOfBirth: "2013-10-05",
    phone: "+387 63 666 777",
    stepen: 2,
    mualimId: 2,
    parentId: 6,
    progress: {
      harf_elif: false,
      harf_ba: false,
      harf_ta: false,
      harf_tha: true,
      harf_dzim: true,
      harf_ha: false,
      harf_kha: true,
      harf_dal: true,
      harf_zal: false,
      harf_ra: false,
      harf_za: true,
      harf_sin: true,
      harf_sin_shin: true,
      harf_sad: true,
      harf_dad: true,
      harf_ta_emphatic: true,
      harf_za_emphatic: false,
      harf_ain: false,
      harf_ghain: true,
      harf_fa: true,
      harf_kaf: false,
      harf_kef: true,
      harf_lam: false,
      harf_mim: false,
      harf_nun: true,
      harf_vav: false,
      harf_ha_end: true,
      harf_hemze: true,
    },
    badges: [],
  },

  // Stepen 3
  {
    id: 11,
    firstName: "Eldin",
    lastName: "Spahić",
    parentName: "Nedžad",
    dateOfBirth: "2010-01-18",
    phone: "+387 61 777 888",
    stepen: 3,
    mualimId: 2,
    parentId: 7,
    progress: {
      stranica_1: true,
      stranica_2: true,
      stranica_3: true,
      stranica_4: false,
      stranica_5: true,
      stranica_6: true,
      stranica_7: true,
      stranica_8: false,
      stranica_9: false,
      stranica_10: true,
      stranica_11: true,
      stranica_12: true,
      stranica_13: true,
      stranica_14: true,
      stranica_15: false,
      stranica_16: true,
      stranica_17: true,
      stranica_18: true,
      stranica_19: false,
      stranica_20: true,
      stranica_21: true,
      stranica_22: true,
      stranica_23: true,
      stranica_24: true,
      stranica_25: false,
      stranica_26: false,
      stranica_27: false,
      stranica_28: true,
      stranica_29: false,
      stranica_30: true,
      stranica_31: false,
      stranica_32: true,
      stranica_33: true,
      stranica_34: true,
      stranica_35: true,
      stranica_36: true,
      stranica_37: false,
      stranica_38: true,
      stranica_39: true,
      stranica_40: false,
      stranica_41: true,
      stranica_42: true,
      stranica_43: false,
      stranica_44: false,
      stranica_45: true,
      stranica_46: true,
      stranica_47: true,
      stranica_48: true,
      stranica_49: false,
      stranica_50: false,
    },
    badges: ["100-percent-attendance", "first-stepen-master", "second-stepen-master", "third-stepen-master"],
  },
  {
    id: 12,
    firstName: "Selma",
    lastName: "Hadžić",
    parentName: "Senad",
    dateOfBirth: "2011-03-28",
    phone: "+387 62 888 999",
    stepen: 3,
    mualimId: 2,
    parentId: 8,
    progress: {
      stranica_1: false,
      stranica_2: true,
      stranica_3: false,
      stranica_4: true,
      stranica_5: false,
      stranica_6: false,
      stranica_7: true,
      stranica_8: false,
      stranica_9: true,
      stranica_10: true,
      stranica_11: true,
      stranica_12: true,
      stranica_13: true,
      stranica_14: true,
      stranica_15: false,
      stranica_16: true,
      stranica_17: true,
      stranica_18: false,
      stranica_19: true,
      stranica_20: true,
      stranica_21: false,
      stranica_22: true,
      stranica_23: false,
      stranica_24: true,
      stranica_25: true,
      stranica_26: true,
      stranica_27: false,
      stranica_28: false,
      stranica_29: true,
      stranica_30: true,
      stranica_31: true,
      stranica_32: true,
      stranica_33: false,
      stranica_34: true,
      stranica_35: true,
      stranica_36: true,
      stranica_37: true,
      stranica_38: false,
      stranica_39: true,
      stranica_40: true,
      stranica_41: false,
      stranica_42: true,
      stranica_43: true,
      stranica_44: true,
      stranica_45: true,
      stranica_46: false,
      stranica_47: true,
      stranica_48: true,
      stranica_49: true,
      stranica_50: true,
    },
    badges: ["first-stepen-master", "second-stepen-master", "10-days-streak"],
  },
  {
    id: 13,
    firstName: "Nejra",
    lastName: "Hadžić",
    parentName: "Senad",
    dateOfBirth: "2012-11-15",
    phone: "+387 62 888 999",
    stepen: 3,
    mualimId: 3,
    parentId: 8,
    progress: {
      stranica_1: false,
      stranica_2: true,
      stranica_3: true,
      stranica_4: true,
      stranica_5: true,
      stranica_6: false,
      stranica_7: true,
      stranica_8: false,
      stranica_9: false,
      stranica_10: true,
      stranica_11: false,
      stranica_12: false,
      stranica_13: true,
      stranica_14: false,
      stranica_15: false,
      stranica_16: false,
      stranica_17: true,
      stranica_18: true,
      stranica_19: false,
      stranica_20: true,
      stranica_21: true,
      stranica_22: false,
      stranica_23: false,
      stranica_24: false,
      stranica_25: false,
      stranica_26: true,
      stranica_27: false,
      stranica_28: true,
      stranica_29: true,
      stranica_30: false,
      stranica_31: true,
      stranica_32: true,
      stranica_33: true,
      stranica_34: true,
      stranica_35: true,
      stranica_36: true,
      stranica_37: false,
      stranica_38: false,
      stranica_39: true,
      stranica_40: true,
      stranica_41: true,
      stranica_42: true,
      stranica_43: false,
      stranica_44: true,
      stranica_45: false,
      stranica_46: true,
      stranica_47: true,
      stranica_48: false,
      stranica_49: true,
      stranica_50: false,
    },
    badges: ["first-stepen-master", "second-stepen-master"],
  },
  {
    id: 14,
    firstName: "Ajla",
    lastName: "Čolić",
    parentName: "Nihad",
    dateOfBirth: "2011-07-09",
    phone: "+387 63 999 000",
    stepen: 3,
    mualimId: 3,
    parentId: 9,
    progress: {
      stranica_1: false,
      stranica_2: true,
      stranica_3: true,
      stranica_4: true,
      stranica_5: true,
      stranica_6: true,
      stranica_7: true,
      stranica_8: false,
      stranica_9: true,
      stranica_10: true,
      stranica_11: true,
      stranica_12: false,
      stranica_13: false,
      stranica_14: false,
      stranica_15: true,
      stranica_16: false,
      stranica_17: true,
      stranica_18: false,
      stranica_19: false,
      stranica_20: false,
      stranica_21: true,
      stranica_22: false,
      stranica_23: true,
      stranica_24: false,
      stranica_25: true,
      stranica_26: false,
      stranica_27: false,
      stranica_28: false,
      stranica_29: true,
      stranica_30: false,
      stranica_31: false,
      stranica_32: false,
      stranica_33: true,
      stranica_34: true,
      stranica_35: false,
      stranica_36: false,
      stranica_37: false,
      stranica_38: true,
      stranica_39: true,
      stranica_40: true,
      stranica_41: true,
      stranica_42: true,
      stranica_43: false,
      stranica_44: true,
      stranica_45: false,
      stranica_46: true,
      stranica_47: false,
      stranica_48: false,
      stranica_49: true,
      stranica_50: false,
    },
    badges: ["first-stepen-master"],
  },
  {
    id: 15,
    firstName: "Zerina",
    lastName: "Mujić",
    parentName: "Damir",
    dateOfBirth: "2012-04-22",
    phone: "+387 61 000 111",
    stepen: 3,
    mualimId: 3,
    parentId: 10,
    progress: {
      stranica_1: true,
      stranica_2: true,
      stranica_3: true,
      stranica_4: true,
      stranica_5: false,
      stranica_6: true,
      stranica_7: true,
      stranica_8: false,
      stranica_9: false,
      stranica_10: true,
      stranica_11: true,
      stranica_12: true,
      stranica_13: true,
      stranica_14: false,
      stranica_15: true,
      stranica_16: true,
      stranica_17: false,
      stranica_18: true,
      stranica_19: false,
      stranica_20: true,
      stranica_21: true,
      stranica_22: true,
      stranica_23: true,
      stranica_24: true,
      stranica_25: true,
      stranica_26: false,
      stranica_27: false,
      stranica_28: true,
      stranica_29: true,
      stranica_30: false,
      stranica_31: true,
      stranica_32: true,
      stranica_33: true,
      stranica_34: false,
      stranica_35: false,
      stranica_36: true,
      stranica_37: true,
      stranica_38: true,
      stranica_39: true,
      stranica_40: true,
      stranica_41: true,
      stranica_42: false,
      stranica_43: false,
      stranica_44: true,
      stranica_45: false,
      stranica_46: true,
      stranica_47: true,
      stranica_48: true,
      stranica_49: false,
      stranica_50: true,
    },
    badges: ["first-stepen-master", "10-days-streak"],
  },

  // Stepen 4
  {
    id: 16,
    firstName: "Ilhan",
    lastName: "Mujić",
    parentName: "Damir",
    dateOfBirth: "2010-09-13",
    phone: "+387 61 000 111",
    stepen: 4,
    mualimId: 3,
    parentId: 10,
    progress: {
      makharidz: false,
      sifati_harfova: true,
      gunna: true,
      idgham: true,
      ikhfa: true,
      iqlab: false,
      izhar: true,
      medovi: true,
      vukuf_ibtida: true,
      pravila_tenvina_nun_sakina: true,
      pravila_mim_sakina: false,
      teska_laka_slova: true,
      pravila_ra_lam: false,
      pravila_vakf_ibtida: false,
    },
    badges: ["100-percent-attendance", "first-stepen-master", "second-stepen-master", "third-stepen-master", "fourth-stepen-master"],
  },
  {
    id: 17,
    firstName: "Lamija",
    lastName: "Mujić",
    parentName: "Damir",
    dateOfBirth: "2011-12-07",
    phone: "+387 61 000 111",
    stepen: 4,
    mualimId: 3,
    parentId: 10,
    progress: {
      makharidz: true,
      sifati_harfova: true,
      gunna: false,
      idgham: true,
      ikhfa: false,
      iqlab: false,
      izhar: false,
      medovi: false,
      vukuf_ibtida: false,
      pravila_tenvina_nun_sakina: false,
      pravila_mim_sakina: true,
      teska_laka_slova: true,
      pravila_ra_lam: false,
      pravila_vakf_ibtida: false,
    },
    badges: ["first-stepen-master", "second-stepen-master", "third-stepen-master", "10-days-streak"],
  },
  {
    id: 18,
    firstName: "Suad",
    lastName: "Avdić",
    parentName: "Samir",
    dateOfBirth: "2010-05-25",
    phone: "+387 62 111 333",
    stepen: 4,
    mualimId: 4,
    parentId: 11,
    progress: {
      makharidz: true,
      sifati_harfova: false,
      gunna: false,
      idgham: true,
      ikhfa: false,
      iqlab: true,
      izhar: false,
      medovi: true,
      vukuf_ibtida: true,
      pravila_tenvina_nun_sakina: true,
      pravila_mim_sakina: false,
      teska_laka_slova: false,
      pravila_ra_lam: true,
      pravila_vakf_ibtida: true,
    },
    badges: ["first-stepen-master", "second-stepen-master", "third-stepen-master"],
  },
  {
    id: 19,
    firstName: "Merjem",
    lastName: "Softić",
    parentName: "Aldin",
    dateOfBirth: "2011-08-17",
    phone: "+387 63 222 444",
    stepen: 4,
    mualimId: 4,
    parentId: 12,
    progress: {
      makharidz: false,
      sifati_harfova: false,
      gunna: false,
      idgham: true,
      ikhfa: true,
      iqlab: true,
      izhar: true,
      medovi: true,
      vukuf_ibtida: true,
      pravila_tenvina_nun_sakina: true,
      pravila_mim_sakina: true,
      teska_laka_slova: true,
      pravila_ra_lam: false,
      pravila_vakf_ibtida: false,
    },
    badges: ["first-stepen-master", "second-stepen-master"],
  },

  // Stepen 5
  {
    id: 20,
    firstName: "Muhamed",
    lastName: "Begić",
    parentName: "Mehmed",
    dateOfBirth: "2009-10-30",
    phone: "+387 61 333 555",
    stepen: 5,
    mualimId: 4,
    parentId: 13,
    progress: { sehadet: false, fatiha: false, sura_ihlas: false, sura_felek: false, sura_nas: false, sura_leheb: false, sura_ennasr: false, sura_kevser: false, sura_el_asr: false, sura_fil: false, sura_kurejs: false, sura_maun: false, islamski_ruknovi: false, imanski_ruknovi: false, abdest_farzovi: false, abdest_sunneti: false, ezan: false, ikamet: false, namaz_sabah: false, namaz_podne: false, namaz_ikindija: false, namaz_aksam: false, namaz_jacija: false },
    badges: ["100-percent-attendance", "first-stepen-master", "second-stepen-master", "third-stepen-master", "fourth-stepen-master", "fifth-stepen-progress"],
  },
  {
    id: 21,
    firstName: "Sumeja",
    lastName: "Hodžić",
    parentName: "Enes",
    dateOfBirth: "2010-02-14",
    phone: "+387 62 444 666",
    stepen: 5,
    mualimId: 4,
    parentId: 14,
    progress: { sehadet: false, fatiha: false, sura_ihlas: false, sura_felek: false, sura_nas: false, sura_leheb: false, sura_ennasr: false, sura_kevser: false, sura_el_asr: false, sura_fil: false, sura_kurejs: false, sura_maun: false, islamski_ruknovi: false, imanski_ruknovi: false, abdest_farzovi: false, abdest_sunneti: false, ezan: false, ikamet: false, namaz_sabah: false, namaz_podne: false, namaz_ikindija: false, namaz_aksam: false, namaz_jacija: false },
    badges: ["first-stepen-master", "second-stepen-master", "third-stepen-master", "fourth-stepen-master", "10-days-streak"],
  },
  {
    id: 22,
    firstName: "Malik",
    lastName: "Čolić",
    parentName: "Harun",
    dateOfBirth: "2009-06-08",
    phone: "+387 63 555 777",
    stepen: 5,
    mualimId: 5,
    parentId: 15,
    progress: { sehadet: false, fatiha: false, sura_ihlas: false, sura_felek: false, sura_nas: false, sura_leheb: false, sura_ennasr: false, sura_kevser: false, sura_el_asr: false, sura_fil: false, sura_kurejs: false, sura_maun: false, islamski_ruknovi: false, imanski_ruknovi: false, abdest_farzovi: false, abdest_sunneti: false, ezan: false, ikamet: false, namaz_sabah: false, namaz_podne: false, namaz_ikindija: false, namaz_aksam: false, namaz_jacija: false },
    badges: ["first-stepen-master", "second-stepen-master", "third-stepen-master", "fourth-stepen-master"],
  },
  {
    id: 23,
    firstName: "Iman",
    lastName: "Hasić",
    parentName: "Irfan",
    dateOfBirth: "2010-11-20",
    phone: "+387 61 666 888",
    stepen: 5,
    mualimId: 5,
    parentId: 16,
    progress: { sehadet: false, fatiha: false, sura_ihlas: false, sura_felek: false, sura_nas: false, sura_leheb: false, sura_ennasr: false, sura_kevser: false, sura_el_asr: false, sura_fil: false, sura_kurejs: false, sura_maun: false, islamski_ruknovi: false, imanski_ruknovi: false, abdest_farzovi: false, abdest_sunneti: false, ezan: false, ikamet: false, namaz_sabah: false, namaz_podne: false, namaz_ikindija: false, namaz_aksam: false, namaz_jacija: false },
    badges: ["first-stepen-master", "second-stepen-master", "third-stepen-master", "10-days-streak"],
  },
  {
    id: 24,
    firstName: "Jasmina",
    lastName: "Mujić",
    parentName: "Jasmin",
    dateOfBirth: "2010-03-03",
    phone: "+387 62 777 999",
    stepen: 5,
    mualimId: 5,
    parentId: 17,
    progress: { sehadet: false, fatiha: false, sura_ihlas: false, sura_felek: false, sura_nas: false, sura_leheb: false, sura_ennasr: false, sura_kevser: false, sura_el_asr: false, sura_fil: false, sura_kurejs: false, sura_maun: false, islamski_ruknovi: false, imanski_ruknovi: false, abdest_farzovi: false, abdest_sunneti: false, ezan: false, ikamet: false, namaz_sabah: false, namaz_podne: false, namaz_ikindija: false, namaz_aksam: false, namaz_jacija: false },
    badges: ["first-stepen-master", "second-stepen-master", "third-stepen-master"],
  },
  {
    id: 25,
    firstName: "Dženan",
    lastName: "Avdić",
    parentName: "Džemal",
    dateOfBirth: "2011-07-16",
    phone: "+387 63 888 000",
    stepen: 5,
    mualimId: 5,
    parentId: 18,
    progress: { sehadet: false, fatiha: false, sura_ihlas: false, sura_felek: false, sura_nas: false, sura_leheb: false, sura_ennasr: false, sura_kevser: false, sura_el_asr: false, sura_fil: false, sura_kurejs: false, sura_maun: false, islamski_ruknovi: false, imanski_ruknovi: false, abdest_farzovi: false, abdest_sunneti: false, ezan: false, ikamet: false, namaz_sabah: false, namaz_podne: false, namaz_ikindija: false, namaz_aksam: false, namaz_jacija: false },
    badges: ["first-stepen-master", "second-stepen-master", "10-days-streak"],
  },

  // ==================== NESVRSTANI (mualimId: 0) ====================
  {
    id: 26,
    firstName: "Faruk",
    lastName: "Jusić",
    parentName: "Fahrudin",
    dateOfBirth: "2013-04-12",
    city: "Sarajevo",
    phone: "+387 61 123 789",
    stepen: 1,
    mualimId: 0, // Nesvrstani
    parentId: 19,
    progress: {
      sehadet: false,
      fatiha: true,
      sura_ihlas: false,
      sura_felek: false,
      sura_nas: false,
      sura_leheb: true,
      sura_ennasr: true,
      sura_kevser: false,
      sura_el_asr: true,
      sura_fil: false,
      sura_kurejs: false,
      sura_maun: true,
      islamski_ruknovi: false,
      imanski_ruknovi: true,
      abdest_farzovi: false,
      abdest_sunneti: true,
      ezan: true,
      ikamet: true,
      namaz_sabah: false,
      namaz_podne: true,
      namaz_ikindija: true,
      namaz_aksam: false,
      namaz_jacija: true,
    },
    badges: [],
    notes: "Novi učenik - tek upisan",
  },
  {
    id: 27,
    firstName: "Emina",
    lastName: "Halilović",
    parentName: "Emin",
    dateOfBirth: "2012-08-25",
    city: "Zenica",
    phone: "+387 62 456 123",
    stepen: 1,
    mualimId: 0, // Nesvrstani
    parentId: 20,
    progress: {
      sehadet: false,
      fatiha: false,
      sura_ihlas: true,
      sura_felek: true,
      sura_nas: true,
      sura_leheb: false,
      sura_ennasr: true,
      sura_kevser: true,
      sura_el_asr: false,
      sura_fil: false,
      sura_kurejs: true,
      sura_maun: true,
      islamski_ruknovi: false,
      imanski_ruknovi: true,
      abdest_farzovi: true,
      abdest_sunneti: true,
      ezan: true,
      ikamet: false,
      namaz_sabah: true,
      namaz_podne: false,
      namaz_ikindija: true,
      namaz_aksam: true,
      namaz_jacija: false,
    },
    badges: [],
    notes: "Čeka dodjelu mualima",
  },
  {
    id: 28,
    firstName: "Salih",
    lastName: "Kurtanić",
    parentName: "Samir",
    dateOfBirth: "2011-11-30",
    city: "Tuzla",
    phone: "+387 63 789 456",
    stepen: 2,
    mualimId: 0, // Nesvrstani
    parentId: 21,
    progress: {
      harf_elif: true,
      harf_ba: false,
      harf_ta: true,
      harf_tha: false,
      harf_dzim: true,
      harf_ha: true,
      harf_kha: false,
      harf_dal: false,
      harf_zal: true,
      harf_ra: false,
      harf_za: true,
      harf_sin: true,
      harf_sin_shin: true,
      harf_sad: true,
      harf_dad: true,
      harf_ta_emphatic: false,
      harf_za_emphatic: false,
      harf_ain: true,
      harf_ghain: false,
      harf_fa: true,
      harf_kaf: false,
      harf_kef: true,
      harf_lam: true,
      harf_mim: false,
      harf_nun: true,
      harf_vav: false,
      harf_ha_end: false,
      harf_hemze: true,
    },
    badges: [],
    notes: "Prebačen iz drugog mekteba - čeka dodjelu",
  },
];

// ==================== PREDMETI ====================

export const subjects: Subject[] = [
  // ========== 1. TEUHID (I stepen) ==========
  {
    id: 1,
    name: "Teuhid",
    icon: "☪️",
    description: "Osnove islamske vjere - Šehadet i ruknovi imana",
    lessons: [
      { id: 1, title: "Šehadet i njegovo značenje", completed: false },
      { id: 2, title: "Islamski ruknovi (5 stubova islama)", completed: false },
      { id: 3, title: "Imanski ruknovi (6 temelja imana)", completed: false },
    ],
  },

  // ========== 2. ABDEST (I stepen) ==========
  {
    id: 2,
    name: "Abdest",
    icon: "💧",
    description: "Taharet i propisi uzimanja abdesta",
    lessons: [
      { id: 1, title: "Farzovi abdesta", completed: false },
      { id: 2, title: "Sunneti abdesta", completed: false },
    ],
  },

  // ========== 3. NAMAZ (I stepen) ==========
  {
    id: 3,
    name: "Namaz",
    icon: "🕌",
    description: "Pet dnevnih namaza i njihovi propisi",
    lessons: [
      { id: 1, title: "Sabah namaz", completed: false },
      { id: 2, title: "Podne namaz", completed: false },
      { id: 3, title: "Ikindija namaz", completed: false },
      { id: 4, title: "Akšam namaz", completed: false },
      { id: 5, title: "Jacija namaz", completed: false },
      { id: 6, title: "Ezan", completed: false },
      { id: 7, title: "Ikamet", completed: false },
    ],
  },

  // ========== 4. KUR'AN (I stepen) ==========
  {
    id: 4,
    name: "Kur'an",
    icon: "📖",
    description: "Učenje Fatihe i kratkih sura",
    lessons: [
      { id: 1, title: "Fatiha", completed: false },
      { id: 2, title: "Sura Ihlas", completed: false },
      { id: 3, title: "Sura Felek", completed: false },
      { id: 4, title: "Sura Nas", completed: false },
      { id: 5, title: "Sura Leheb", completed: false },
      { id: 6, title: "Sura EnNasr", completed: false },
      { id: 7, title: "Sura Kevser", completed: false },
      { id: 8, title: "Sura El Asr", completed: false },
      { id: 9, title: "Sura Fil", completed: false },
      { id: 10, title: "Sura Kurejš", completed: false },
      { id: 11, title: "Sura Maun", completed: false },
    ],
  },

  // ========== 5. SUFARA (II stepen) ==========
  {
    id: 5,
    name: "Sufara",
    icon: "🔤",
    description: "Učenje arapskih slova i osnove čitanja",
    lessons: [
      { id: 1, title: "Elif - ا", completed: false },
      { id: 2, title: "Ba - ب", completed: false },
      { id: 3, title: "Ta - ت", completed: false },
      { id: 4, title: "Tha - ث", completed: false },
      { id: 5, title: "Džim - ج", completed: false },
      { id: 6, title: "Ha - ح", completed: false },
      { id: 7, title: "Kha - خ", completed: false },
      { id: 8, title: "Dal - د", completed: false },
      { id: 9, title: "Zal - ذ", completed: false },
      { id: 10, title: "Ra - ر", completed: false },
      { id: 11, title: "Za - ز", completed: false },
      { id: 12, title: "Sin - س", completed: false },
      { id: 13, title: "Šin - ش", completed: false },
      { id: 14, title: "Sad - ص", completed: false },
      { id: 15, title: "Dad - ض", completed: false },
      { id: 16, title: "Ta' - ط", completed: false },
      { id: 17, title: "Za' - ظ", completed: false },
      { id: 18, title: "Ain - ع", completed: false },
      { id: 19, title: "Ghain - غ", completed: false },
      { id: 20, title: "Fa - ف", completed: false },
      { id: 21, title: "Kaf - ق", completed: false },
      { id: 22, title: "Kef - ك", completed: false },
      { id: 23, title: "Lam - ل", completed: false },
      { id: 24, title: "Mim - م", completed: false },
      { id: 25, title: "Nun - ن", completed: false },
      { id: 26, title: "Vav - و", completed: false },
      { id: 27, title: "Ha - ه", completed: false },
      { id: 28, title: "Hemze - ء", completed: false },
    ],
  },

  // ========== 6. HATMA (III stepen) ==========
  {
    id: 6,
    name: "Hatma",
    icon: "📿",
    description: "Učenje Kur'ana stranica po stranica - Sura Al Beqara",
    lessons: [
      { id: 1, title: "Stranica 1", completed: false },
      { id: 2, title: "Stranica 2", completed: false },
      { id: 3, title: "Stranica 3", completed: false },
      { id: 4, title: "Stranica 4", completed: false },
      { id: 5, title: "Stranica 5", completed: false },
      { id: 6, title: "Stranica 6", completed: false },
      { id: 7, title: "Stranica 7", completed: false },
      { id: 8, title: "Stranica 8", completed: false },
      { id: 9, title: "Stranica 9", completed: false },
      { id: 10, title: "Stranica 10", completed: false },
      { id: 11, title: "Stranica 11", completed: false },
      { id: 12, title: "Stranica 12", completed: false },
      { id: 13, title: "Stranica 13", completed: false },
      { id: 14, title: "Stranica 14", completed: false },
      { id: 15, title: "Stranica 15", completed: false },
      { id: 16, title: "Stranica 16", completed: false },
      { id: 17, title: "Stranica 17", completed: false },
      { id: 18, title: "Stranica 18", completed: false },
      { id: 19, title: "Stranica 19", completed: false },
      { id: 20, title: "Stranica 20", completed: false },
      { id: 21, title: "Stranica 21", completed: false },
      { id: 22, title: "Stranica 22", completed: false },
      { id: 23, title: "Stranica 23", completed: false },
      { id: 24, title: "Stranica 24", completed: false },
      { id: 25, title: "Stranica 25", completed: false },
      { id: 26, title: "Stranica 26", completed: false },
      { id: 27, title: "Stranica 27", completed: false },
      { id: 28, title: "Stranica 28", completed: false },
      { id: 29, title: "Stranica 29", completed: false },
      { id: 30, title: "Stranica 30", completed: false },
      { id: 31, title: "Stranica 31", completed: false },
      { id: 32, title: "Stranica 32", completed: false },
      { id: 33, title: "Stranica 33", completed: false },
      { id: 34, title: "Stranica 34", completed: false },
      { id: 35, title: "Stranica 35", completed: false },
      { id: 36, title: "Stranica 36", completed: false },
      { id: 37, title: "Stranica 37", completed: false },
      { id: 38, title: "Stranica 38", completed: false },
      { id: 39, title: "Stranica 39", completed: false },
      { id: 40, title: "Stranica 40", completed: false },
      { id: 41, title: "Stranica 41", completed: false },
      { id: 42, title: "Stranica 42", completed: false },
      { id: 43, title: "Stranica 43", completed: false },
      { id: 44, title: "Stranica 44", completed: false },
      { id: 45, title: "Stranica 45", completed: false },
      { id: 46, title: "Stranica 46", completed: false },
      { id: 47, title: "Stranica 47", completed: false },
      { id: 48, title: "Stranica 48", completed: false },
      { id: 49, title: "Stranica 49", completed: false },
      { id: 50, title: "Stranica 50", completed: false },
    ],
  },

  // ========== 7. TEDŽVID (IV stepen) ==========
  {
    id: 7,
    name: "Tedžvid",
    icon: "🎵",
    description: "Napredna grupa - Pravila lijepog recitovanja Kur'ana",
    lessons: [
      { id: 1, title: "Izgovor harfova (makharidž)", completed: false },
      { id: 2, title: "Sifati harfova", completed: false },
      { id: 3, title: "Gunna", completed: false },
      { id: 4, title: "Idgham", completed: false },
      { id: 5, title: "Ikhfa", completed: false },
      { id: 6, title: "Iqlab", completed: false },
      { id: 7, title: "Izhar", completed: false },
      { id: 8, title: "Medovi (kratki i dugi)", completed: false },
      { id: 9, title: "Vukuf i ibtida (stajanje i početak)", completed: false },
      { id: 10, title: "Pravila tenvina i nun sâkina", completed: false },
      { id: 11, title: "Pravila mim sâkina", completed: false },
      { id: 12, title: "Teška i laka slova (tafhim i tarqiq)", completed: false },
      { id: 13, title: "Pravila vezana za ra i lam", completed: false },
      { id: 14, title: "Pravila stajanja (vakf) i početka (ibtida)", completed: false },
    ],
  },
];

// ==================== PORUKE ====================

export const messages: Message[] = [
  {
    id: 1,
    senderId: 1, // Mustafa Mahmutović (roditelj)
    senderType: "parent",
    receiverId: 1, // Haris Softić (mualim)
    receiverType: "mualim",
    studentId: 1, // Ahmed Mahmutović
    subject: "Pitanje o napretku u Akidi",
    content: "Selam alejkum, mualime Harise. Vidim da je Ahmed odlično napredovao u Akidi. Hvala vam na trudu! Imam pitanje - da li možemo dodatno poraditi na tedžvidu?",
    createdAt: "2025-10-15T14:30:00",
    read: true,
  },
  {
    id: 2,
    senderId: 1, // Haris Softić (mualim)
    senderType: "mualim",
    receiverId: 1, // Mustafa Mahmutović (roditelj)
    receiverType: "parent",
    studentId: 1, // Ahmed Mahmutović
    subject: "Odgovor: Pitanje o napretku u Akidi",
    content: "Alejkum selam, brate Mustafa. Hvala na lijepim riječima. Ahmed je stvarno marljiv i zaslužuje sve pohvale. Što se tiče tedžvida, planirao sam da sa njim krenemo sljedeće sedmice. Vidimo se uskoro, inšaAllah.",
    createdAt: "2025-10-15T16:45:00",
    read: false,
  },
  {
    id: 3,
    senderId: 2, // Hasan Softić (roditelj)
    senderType: "parent",
    receiverId: 1, // Haris Softić (mualim)
    receiverType: "mualim",
    studentId: 3, // Emir Softić
    subject: "Izostanak sa časa",
    content: "Selam alejkum, mualime. Emir neće moći doći na čas u četvrtak zbog posjete ljekaru. Molim vas da mu date zadatak koji može raditi kod kuće. Hvala unaprijed!",
    createdAt: "2025-10-16T09:20:00",
    read: true,
  },
  {
    id: 4,
    senderId: 4, // Adnan Begić (roditelj)
    senderType: "parent",
    receiverId: 1, // Haris Softić (mualim)
    receiverType: "mualim",
    studentId: 6, // Amar Begić
    subject: "Hvala na podršci",
    content: "Selam alejkum, mualime Harise. Želio sam da vam se zahvalim na tome što ste Amaru pomogli da završi II stepen. Vidim koliko je sretan i motivisan. Neka vas Allah nagradi za sav vaš trud!",
    createdAt: "2025-10-13T18:00:00",
    read: true,
  },
  {
    id: 5,
    senderId: 6, // Esad Kurtović (roditelj)
    senderType: "parent",
    receiverId: 2, // Fatima Begić (mualim)
    receiverType: "mualim",
    studentId: 9, // Hana Kurtović
    subject: "Pitanje o prisustvu",
    content: "Selam alejkum, mualima Fatima. Primjetio sam da je Hana imala par izostanaka prošle sedmice. Da li je sve u redu? Molim vas da mi date povratnu informaciju. Hvala!",
    createdAt: "2025-10-14T11:15:00",
    read: false,
  },
  {
    id: 6,
    senderId: 1, // Haris Softić (mualim)
    senderType: "mualim",
    receiverId: 2, // Hasan Softić (roditelj)
    receiverType: "parent",
    studentId: 3, // Emir Softić
    subject: "Odgovor: Izostanak sa časa",
    content: "Alejkum selam, brate Hasane. Naravno, razumijem situaciju. Poslao sam Emiru zadatak putem dnevnika. Neka pročita lekciju 5 iz Fikha i pripremi pitanja za sljedeći čas. Hvala na obavještenju!",
    createdAt: "2025-10-16T14:20:00",
    read: false,
  },
  {
    id: 7,
    senderId: 3, // Kemal Hodžić (roditelj)
    senderType: "parent",
    receiverId: 1, // Haris Softić (mualim)
    receiverType: "mualim",
    studentId: 5, // Lejla Hodžić
    subject: "Dodatna nastava za Lejlu",
    content: "Selam alejkum, mualime Harise. Lejla ima poteškoća sa učenjem tedžvida. Da li je moguće organizovati dodatni čas ili mi preporučiti neki materijal koji bi mogao pomoći? Hvala unaprijed.",
    createdAt: "2025-10-17T10:00:00",
    read: false,
  },
  {
    id: 8,
    senderId: 2, // Fatima Begić (mualim)
    senderType: "mualim",
    receiverId: 6, // Esad Kurtović (roditelj)
    receiverType: "parent",
    studentId: 9, // Hana Kurtović
    subject: "Odgovor: Pitanje o prisustvu",
    content: "Alejkum selam, brate Esade. Hana je bila bolesna, ali se oporavila. Jučer je bila na času i učestvovala odlično. Nema razloga za brigu, sve je u redu, alhamdulillah.",
    createdAt: "2025-10-14T16:30:00",
    read: true,
  },
  {
    id: 9,
    senderId: 4, // Adnan Begić (roditelj)
    senderType: "parent",
    receiverId: 1, // Haris Softić (mualim)
    receiverType: "mualim",
    studentId: 7, // Sara Begić
    subject: "Sara i takmičenje",
    content: "Selam alejkum, mualime Harise. Čuo sam da se organizuje takmičenje u recitaciji Kur'ana. Sara bi voljela da učestvuje. Šta mislite, da li je spremna za to? Molim vas za savjet.",
    createdAt: "2025-10-17T18:45:00",
    read: false,
  },
  {
    id: 10,
    senderId: 1, // Haris Softić (mualim)
    senderType: "mualim",
    receiverId: 1, // Mustafa Mahmutović (roditelj)
    receiverType: "parent",
    studentId: 2, // Aisha Mahmutović
    subject: "Napredak Aishe u Akidi",
    content: "Selam alejkum, brate Mustafa. Želio sam da vas obavijestim da je Aisha pokazala ogroman napredak u Akidi ovog mjeseca. Vrlo je revna i znatiželjna. Mashallah, nastavite je podsticati kod kuće!",
    createdAt: "2025-10-18T09:15:00",
    read: false,
  },
  {
    id: 11,
    senderId: 7, // Nedžad Spahić (roditelj)
    senderType: "parent",
    receiverId: 2, // Fatima Begić (mualim)
    receiverType: "mualim",
    studentId: 11, // Eldin Spahić
    subject: "Pitanje o završnom ispitu",
    content: "Selam alejkum, mualima Fatima. Eldin se priprema za završni ispit III stepena. Možete li mi reći koji materijali su najvažniji i da li ima nešto posebno na što treba obratiti pažnju? Hvala vam!",
    createdAt: "2025-10-17T15:20:00",
    read: true,
  },
  {
    id: 12,
    senderId: 2, // Fatima Begić (mualim)
    senderType: "mualim",
    receiverId: 7, // Nedžad Spahić (roditelj)
    receiverType: "parent",
    studentId: 11, // Eldin Spahić
    subject: "Odgovor: Pitanje o završnom ispitu",
    content: "Alejkum selam, brate Nedžade. Eldin je odlično pripremljen. Trebao bi ponoviti lekcije 10-15 iz Fikha i posebno obratiti pažnju na tedžvid. Poslat ću vam spisak tema putem emaila. InšaAllah, sve će biti dobro!",
    createdAt: "2025-10-17T19:00:00",
    read: false,
  },
  {
    id: 13,
    senderId: 1, // Mustafa Mahmutović (roditelj)
    senderType: "parent",
    receiverId: 1, // Haris Softić (mualim)
    receiverType: "mualim",
    studentId: 2, // Aisha Mahmutović
    subject: "Raspored časova sljedeće sedmice",
    content: "Selam alejkum, mualime Harise. Da li će biti promjena u rasporedu časova sljedeće sedmice? Aisha ima ljekarski pregled u srijedu i ne može doći na čas. Može li nadoknaditi neki drugi dan?",
    createdAt: "2025-10-18T11:30:00",
    read: false,
  },
  {
    id: 14,
    senderId: 5, // Faruk Hasić (roditelj)
    senderType: "parent",
    receiverId: 2, // Fatima Begić (mualim)
    receiverType: "mualim",
    studentId: 8, // Tarik Hasić
    subject: "Tarikova motivacija",
    content: "Selam alejkum, mualima Fatima. Primjetio sam da Tarik nije više motivisan kao ranije. Da li se nešto desilo na času? Molim vas da mi kažete ako ima neki problem kako bismo ga zajedno riješili.",
    createdAt: "2025-10-16T13:45:00",
    read: true,
  },
  {
    id: 15,
    senderId: 2, // Fatima Begić (mualim)
    senderType: "mualim",
    receiverId: 5, // Faruk Hasić (roditelj)
    receiverType: "parent",
    studentId: 8, // Tarik Hasić
    subject: "Odgovor: Tarikova motivacija",
    content: "Alejkum selam, brate Faruk. Tarik je dobar učenik, ali primjećujem da je ponekad umoran. Možda ima previše obaveza? Preporučujem da razgovarate sa njim i vidite kako se osjeća. Ja ću mu posvetiti dodatnu pažnju na časovima.",
    createdAt: "2025-10-16T20:15:00",
    read: true,
  },
];

// ==================== AKTIVNOSTI ====================

// ==================== STUDENT NOTES ====================

export const studentNotes: StudentNote[] = [
  {
    id: 1,
    studentId: 1,
    mualimId: 1,
    category: "progress",
    content: "Ahmed je pokazao odličan napredak u Akidi. Potrebno je dodatno raditi na tedžvidu.",
    isPrivate: false,
    createdAt: "2025-10-10T10:00:00",
  },
  {
    id: 2,
    studentId: 6,
    mualimId: 1,
    category: "general",
    content: "Amar je vrlo marljiv učenik. Pokazuje veliki interes za Fikh.",
    isPrivate: false,
    createdAt: "2025-10-12T14:30:00",
  },
];

// ==================== SUBJECT COMPLETIONS ====================

export const subjectCompletions: SubjectCompletion[] = [
  // Ahmed Mahmutović - završio Akidu i Fikh u Razredu A
  {
    id: 1,
    studentId: 1,
    subjectId: 1, // Akida
    stepen: 1,
    completedAt: "2025-09-15T10:00:00",
    mualimId: 1,
    grade: "odlican",
    finalScore: 95,
    certificateIssued: true,
    classId: 1,
    oblastNaziv: "Teuhid",
  },
  {
    id: 2,
    studentId: 1,
    subjectId: 2, // Fikh
    stepen: 1,
    completedAt: "2025-09-20T10:00:00",
    mualimId: 1,
    grade: "odlican",
    finalScore: 92,
    certificateIssued: true,
    classId: 1,
    oblastNaziv: "Abdest i namaz",
  },
  // Aisha Mahmutović - završila Akidu
  {
    id: 3,
    studentId: 2,
    subjectId: 1, // Akida
    stepen: 1,
    completedAt: "2025-09-18T10:00:00",
    mualimId: 1,
    grade: "odlican",
    finalScore: 90,
    certificateIssued: true,
    classId: 1,
    oblastNaziv: "Teuhid",
  },
  // Emir Softić - završio Akidu
  {
    id: 4,
    studentId: 3,
    subjectId: 1, // Akida
    stepen: 1,
    completedAt: "2025-09-22T10:00:00",
    mualimId: 1,
    grade: "vrlo-dobar",
    finalScore: 88,
    certificateIssued: true,
    classId: 1,
    oblastNaziv: "Teuhid",
  },
  // Amar Begić - završio više predmeta u Razredu B
  {
    id: 5,
    studentId: 6,
    subjectId: 1, // Akida
    stepen: 2,
    completedAt: "2025-09-25T10:00:00",
    mualimId: 1,
    grade: "odlican",
    finalScore: 96,
    certificateIssued: true,
    classId: 2,
    oblastNaziv: "Šest temelja imana",
  },
  {
    id: 6,
    studentId: 6,
    subjectId: 2, // Fikh
    stepen: 2,
    completedAt: "2025-09-28T10:00:00",
    mualimId: 1,
    grade: "odlican",
    finalScore: 94,
    certificateIssued: true,
    classId: 2,
    oblastNaziv: "Ibadet",
  },
  // Sara Begić - završila Akidu
  {
    id: 7,
    studentId: 7,
    subjectId: 1, // Akida
    stepen: 2,
    completedAt: "2025-09-30T10:00:00",
    mualimId: 1,
    grade: "odlican",
    finalScore: 93,
    certificateIssued: true,
    classId: 2,
    oblastNaziv: "Šest temelja imana",
  },
  // Tarik Hasić - Razred C
  {
    id: 8,
    studentId: 8,
    subjectId: 1, // Akida
    stepen: 2,
    completedAt: "2025-10-02T10:00:00",
    mualimId: 2,
    grade: "vrlo-dobar",
    finalScore: 87,
    certificateIssued: true,
    classId: 3,
    oblastNaziv: "Akida",
  },
  // Eldin Spahić - Razred D
  {
    id: 9,
    studentId: 11,
    subjectId: 1, // Akida
    stepen: 3,
    completedAt: "2025-10-05T10:00:00",
    mualimId: 2,
    grade: "odlican",
    finalScore: 98,
    certificateIssued: true,
    classId: 4,
    oblastNaziv: "Akida",
  },
  {
    id: 10,
    studentId: 11,
    subjectId: 2, // Fikh
    stepen: 3,
    completedAt: "2025-10-08T10:00:00",
    mualimId: 2,
    grade: "odlican",
    finalScore: 97,
    certificateIssued: true,
    classId: 4,
    oblastNaziv: "Fikh",
  },
];

// ==================== RAZREDI ====================

export const razredi: Razred[] = [
  {
    id: 1,
    naziv: "Razred A - Početnici",
    stepen: 1,
    mualimId: 1,
    studentIds: [1, 2, 3],
    subjectIds: [1, 2, 3, 4],
    oblastiPredmeti: [
      { oblastNaziv: "Teuhid", subjectId: 1, opis: "Osnove islamskog vjerovanja i šest temelja imana" },
      { oblastNaziv: "Abdest", subjectId: 2, opis: "Taharet i propisi uzimanja abdesta" },
      { oblastNaziv: "Namaz", subjectId: 3, opis: "Pet dnevnih namaza i njihovi propisi" },
      { oblastNaziv: "Kur'an", subjectId: 4, opis: "Učenje Fatihe i kratkih sura" },
    ],
    createdAt: "2025-09-01T08:00:00",
  },
  {
    id: 2,
    naziv: "Razred B - Napredni",
    stepen: 2,
    mualimId: 1,
    studentIds: [4, 5, 6, 7],
    subjectIds: [5],
    oblastiPredmeti: [
      { oblastNaziv: "Sufara", subjectId: 5, opis: "Učenje arapskih slova i osnove čitanja" },
    ],
    createdAt: "2025-09-01T09:00:00",
  },
  {
    id: 3,
    naziv: "Razred C - Stepen 2",
    stepen: 2,
    mualimId: 2,
    studentIds: [8, 9, 10],
    subjectIds: [5],
    oblastiPredmeti: [
      { oblastNaziv: "Sufara", subjectId: 5, opis: "Učenje arapskih slova i osnove čitanja" },
    ],
    createdAt: "2025-09-02T08:00:00",
  },
  {
    id: 4,
    naziv: "Razred D - Stepen 3",
    stepen: 3,
    mualimId: 2,
    studentIds: [11, 12, 13, 14],
    subjectIds: [6],
    oblastiPredmeti: [
      { oblastNaziv: "Hatma", subjectId: 6, opis: "Učenje Kur'ana stranica po stranica - Sura Al Beqara" },
    ],
    createdAt: "2025-09-02T09:00:00",
  },
];

// ==================== HELPER FUNKCIJE ====================

// ==================== HELPER FUNKCIJE ZA DOBIJANJE PODATAKA ====================

export function getStudentsByStepen(stepen: 1 | 2 | 3 | 4 | 5): Student[] {
  return students.filter((s) => s.stepen === stepen);
}

export function getStudentById(id: number): Student | undefined {
  return students.find((s) => s.id === id);
}

export function getMualimById(id: number): Mualim | undefined {
  return mualims.find((m) => m.id === id);
}

export function getParentById(id: number): Parent | undefined {
  return parents.find((p) => p.id === id);
}

export function getAdminById(id: number): Admin | undefined {
  return admins.find((a) => a.id === id);
}

export function getStudentsByMualimId(mualimId: number): Student[] {
  return students.filter((s) => s.mualimId === mualimId);
}

export function getChildrenByParentId(parentId: number): Student[] {
  const parent = parents.find((p) => p.id === parentId);
  if (!parent) return [];
  return students.filter((s) => parent.childrenIds.includes(s.id));
}

// Stepenski nazivi
export const stepenNames = {
  1: "I stepen - Osnove",
  2: "II stepen - Sufara",
  3: "III stepen - Hatma",
  4: "IV stepen - Ilmihal",
  5: "V stepen - Hifz",
};

// ==================== FUNKCIJE ZA DODAVANJE NOVIH PODATAKA ====================

export interface NewStudentData {
  firstName: string;
  lastName: string;
  parentName: string; // Ime roditelja
  dateOfBirth: string; // ISO format
  city: string; // Grad
  phone: string;
  parentId: number;
  address?: string;
  notes?: string;
}

export interface NewParentData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
}

/**
 * Dodaje novog roditelja u listu roditelja
 * @param data - Podaci o novom roditelju
 * @returns ID novog roditelja
 */
export function addNewParent(data: NewParentData): number {
  // Generiši novi ID
  const newId = parents.length > 0 ? Math.max(...parents.map(p => p.id)) + 1 : 1;

  const newParent: Parent = {
    id: newId,
    firstName: data.firstName,
    lastName: data.lastName,
    email: data.email,
    phone: data.phone,
    childrenIds: [],
  };

  parents.push(newParent);
  return newId;
}

/**
 * Pronađi roditelja po email-u
 * @param email - Email roditelja
 * @returns Parent ili undefined ako ne postoji
 */
export function findParentByEmail(email: string): Parent | undefined {
  return parents.find(p => p.email.toLowerCase() === email.toLowerCase());
}

/**
 * Dodaje novo dijete u listu učenika
 * @param data - Podaci o novom učeniku
 * @param parentData - Podaci o roditelju (opcionalno, ako roditelj ne postoji)
 * @returns Novi učenik objekat
 */
export function addNewStudent(
  data: NewStudentData,
  parentData?: NewParentData
): Student {
  // Generiši novi ID
  const newStudentId = students.length > 0 ? Math.max(...students.map(s => s.id)) + 1 : 1;

  let parentId = data.parentId;

  // Ako je parentData proslijeđen, prvo dodaj ili pronađi roditelja
  if (parentData) {
    const existingParent = findParentByEmail(parentData.email);
    if (existingParent) {
      parentId = existingParent.id;
      // Dodaj dijete u listu djece roditelja ako već nije
      if (!existingParent.childrenIds.includes(newStudentId)) {
        existingParent.childrenIds.push(newStudentId);
      }
    } else {
      parentId = addNewParent(parentData);
      // Dodaj dijete u listu djece novog roditelja
      const parent = getParentById(parentId);
      if (parent) {
        parent.childrenIds.push(newStudentId);
      }
    }
  }

  // Kreiraj novog učenika sa default vrijednostima
  const newStudent: Student = {
    id: newStudentId,
    firstName: data.firstName,
    lastName: data.lastName,
    parentName: data.parentName, // Map parentName to fatherName (ime roditelja)
    dateOfBirth: data.dateOfBirth,
    city: data.city, // Grad
    phone: data.phone,
    stepen: 1, // Početni stepen - admin/mualim će kasnije dodijeliti pravi stepen
    mualimId: 1, // Default mualim - admin/mualim će kasnije dodijeliti pravog mualima
    parentId: parentId,
    progress: {
      sehadet: false,
      fatiha: false,
      sura_ihlas: false,
      sura_felek: false,
      sura_nas: false,
      sura_leheb: false,
      sura_ennasr: false,
      sura_kevser: false,
      sura_el_asr: false,
      sura_fil: false,
      sura_kurejs: false,
      sura_maun: false,
      islamski_ruknovi: false,
      imanski_ruknovi: false,
      abdest_farzovi: false,
      abdest_sunneti: false,
      ezan: false,
      ikamet: false,
      namaz_sabah: false,
      namaz_podne: false,
      namaz_ikindija: false,
      namaz_aksam: false,
      namaz_jacija: false,
    },
    badges: [],
    notes: data.notes || "",
  };

  students.push(newStudent);

  return newStudent;
}

// ==================== HELPER FUNKCIJE ZA NESVRSTANE UČENIKE ====================

/**
 * Dobij sve nesvrstane učenike (mualimId === 0)
 * @returns Array<Student> - Lista nesvrstanih učenika
 */
export function getUnassignedStudents(): Student[] {
  return students.filter((s) => s.mualimId === 0);
}

/**
 * Dodijeli učenika mualimom
 * @param studentId - ID učenika
 * @param mualimId - ID mualima
 * @returns boolean - true ako je uspješno
 */
export function assignStudentToMualim(studentId: number, mualimId: number): boolean {
  const student = students.find((s) => s.id === studentId);
  const mualim = mualims.find((m) => m.id === mualimId);

  if (!student || !mualim) {
    return false;
  }

  // Postavi mualima učeniku
  student.mualimId = mualimId;

  // Dodaj učenika u listu mualimovih učenika ako već nije
  if (!mualim.studentIds.includes(studentId)) {
    mualim.studentIds.push(studentId);
  }

  return true;
}

/**
 * Skloni učenika od mualima (vrati u nesvrstane)
 * @param studentId - ID učenika
 * @returns boolean - true ako je uspješno
 */
export function unassignStudentFromMualim(studentId: number): boolean {
  const student = students.find((s) => s.id === studentId);

  if (!student || student.mualimId === 0) {
    return false;
  }

  const oldMualimId = student.mualimId;
  const oldMualim = mualims.find((m) => m.id === oldMualimId);

  // Skloni učenika od mualima
  student.mualimId = 0;

  // Ukloni učenika iz liste mualimovih učenika
  if (oldMualim) {
    const index = oldMualim.studentIds.indexOf(studentId);
    if (index > -1) {
      oldMualim.studentIds.splice(index, 1);
    }
  }

  return true;
}

// ==================== HELPER FUNKCIJE ZA PORUKE ====================

/**
 * Dobij sve poruke za određenog korisnika (poslane i primljene)
 * @param userId - ID korisnika
 * @param userType - Tip korisnika (parent ili mualim)
 * @returns Array<Message> - Lista poruka
 */
export function getMessagesByUserId(userId: number, userType: "parent" | "mualim"): Message[] {
  return messages.filter(
    (m) =>
      (m.senderId === userId && m.senderType === userType) ||
      (m.receiverId === userId && m.receiverType === userType)
  );
}

/**
 * Dobij poruke koje je mualim primio od roditelja
 * @param mualimId - ID mualima
 * @returns Array<Message> - Lista poruka
 */
export function getMessagesForMualim(mualimId: number): Message[] {
  return messages.filter(
    (m) => m.receiverId === mualimId && m.receiverType === "mualim"
  );
}

/**
 * Dobij poruke koje je roditelj primio od mualima
 * @param parentId - ID roditelja
 * @returns Array<Message> - Lista poruka
 */
export function getMessagesForParent(parentId: number): Message[] {
  return messages.filter(
    (m) => m.receiverId === parentId && m.receiverType === "parent"
  );
}

/**
 * Dobij poruke koje je roditelj poslao
 * @param parentId - ID roditelja
 * @returns Array<Message> - Lista poslanih poruka
 */
export function getSentMessagesByParent(parentId: number): Message[] {
  return messages.filter(
    (m) => m.senderId === parentId && m.senderType === "parent"
  );
}

/**
 * Dobij poruke koje je mualim poslao
 * @param mualimId - ID mualima
 * @returns Array<Message> - Lista poslanih poruka
 */
export function getSentMessagesByMualim(mualimId: number): Message[] {
  return messages.filter(
    (m) => m.senderId === mualimId && m.senderType === "mualim"
  );
}

/**
 * Dodaj novu poruku
 * @param data - Podaci o novoj poruci
 * @returns Message - Nova poruka
 */
export function addNewMessage(data: {
  senderId: number;
  senderType: "parent" | "mualim";
  receiverId: number;
  receiverType: "parent" | "mualim";
  studentId: number;
  subject: string;
  content: string;
}): Message {
  const newId = messages.length > 0 ? Math.max(...messages.map((m) => m.id)) + 1 : 1;

  const newMessage: Message = {
    id: newId,
    senderId: data.senderId,
    senderType: data.senderType,
    receiverId: data.receiverId,
    receiverType: data.receiverType,
    studentId: data.studentId,
    subject: data.subject,
    content: data.content,
    createdAt: new Date().toISOString(),
    read: false,
  };

  messages.push(newMessage);

  return newMessage;
}

/**
 * Označi poruku kao pročitanu
 * @param messageId - ID poruke
 * @returns boolean - true ako je uspješno
 */
export function markMessageAsRead(messageId: number): boolean {
  const message = messages.find((m) => m.id === messageId);
  if (!message) return false;

  message.read = true;
  return true;
}

/**
 * Dobij broj nepročitanih poruka za korisnika
 * @param userId - ID korisnika
 * @param userType - Tip korisnika
 * @returns number - Broj nepročitanih poruka
 */
export function getUnreadMessagesCount(userId: number, userType: "parent" | "mualim"): number {
  return messages.filter(
    (m) => m.receiverId === userId && m.receiverType === userType && !m.read
  ).length;
}

// ==================== HELPER FUNKCIJE ZA RAZREDE ====================

/**
 * Dobij sve razrede koje vodi određeni mualim
 * @param mualimId - ID mualima
 * @returns Razred[] - Lista razreda
 */
export function getClassesByMualimId(mualimId: number): Razred[] {
  return razredi.filter((razred) => razred.mualimId === mualimId);
}

/**
 * Dodaj učenika u razred
 * @param studentId - ID učenika
 * @param classId - ID razreda
 * @returns boolean - Da li je operacija uspješna
 */
export function addStudentToClass(studentId: number, classId: number): boolean {
  const student = students.find((s) => s.id === studentId);
  const razred = razredi.find((r) => r.id === classId);

  if (!student || !razred) return false;

  // Provjeri da li je učenik već u razredu
  if (razred.studentIds.includes(studentId)) return false;

  // Dodaj učenika u razred
  razred.studentIds.push(studentId);

  // Ažuriraj mualimId učenika
  student.mualimId = razred.mualimId;

  return true;
}

/**
 * Ukloni učenika iz razreda
 * @param studentId - ID učenika
 * @param classId - ID razreda
 * @returns boolean - Da li je operacija uspješna
 */
export function removeStudentFromClass(studentId: number, classId: number): boolean {
  const student = students.find((s) => s.id === studentId);
  const razred = razredi.find((r) => r.id === classId);

  if (!student || !razred) return false;

  // Ukloni učenika iz razreda
  razred.studentIds = razred.studentIds.filter((id) => id !== studentId);

  // Postavi mualimId na 0 (nesvrstani)
  student.mualimId = 0;

  return true;
}

/**
 * Ažuriraj razred
 * @param classId - ID razreda
 * @param updates - Parcijalni update objekta
 * @returns boolean - Da li je operacija uspješna
 */
export function updateClass(classId: number, updates: Partial<Razred>): boolean {
  const razred = razredi.find((r) => r.id === classId);
  if (!razred) return false;

  // Ažuriraj razred sa novim podacima
  Object.assign(razred, updates);

  return true;
}

/**
 * Kreiraj novi razred
 * @param mualimId - ID mualima koji vodi razred
 * @param naziv - Naziv razreda
 * @param stepen - Stepen razreda
 * @returns Razred - Novi razred
 */
export function createClass(
  mualimId: number,
  naziv: string,
  stepen: 1 | 2 | 3 | 4 | 5
): Razred {
  const newRazred: Razred = {
    id: Math.max(...razredi.map((r) => r.id), 0) + 1,
    naziv,
    stepen,
    mualimId,
    studentIds: [],
    subjectIds: [1, 2, 3, 4, 5], // Svi predmeti po defaultu
    oblastiPredmeti: [], // Oblasti će biti dodane naknadno
    createdAt: new Date().toISOString(),
  };

  razredi.push(newRazred);
  return newRazred;
}

/**
 * Dobij razred po ID-u
 * @param classId - ID razreda
 * @returns Razred | undefined
 */
export function getClassById(classId: number): Razred | undefined {
  return razredi.find((r) => r.id === classId);
}

// ============================================
// HELPER FUNKCIJE ZA RAD SA OBLASTIMA
// ============================================

/**
 * Dodaje oblast u razred
 * @param classId - ID razreda
 * @param oblastNaziv - Naziv oblasti (npr. "Teuhid")
 * @param subjectId - ID predmeta koji se predaje u toj oblasti
 * @param opis - Opcionalan opis oblasti
 * @returns boolean - Da li je uspješno dodato
 */
export function addOblastToClass(
  classId: number,
  oblastNaziv: string,
  subjectId: number,
  opis?: string
): boolean {
  const razred = razredi.find((r) => r.id === classId);
  if (!razred) return false;

  // Provjeri da li oblast već postoji
  const postojiOblast = razred.oblastiPredmeti.some(
    (op) => op.oblastNaziv === oblastNaziv && op.subjectId === subjectId
  );
  if (postojiOblast) return false;

  // Dodaj oblast
  razred.oblastiPredmeti.push({
    oblastNaziv,
    subjectId,
    opis,
  });

  return true;
}

/**
 * Ažurira oblast u razredu
 * @param classId - ID razreda
 * @param oldNaziv - Stari naziv oblasti
 * @param oldSubjectId - Stari ID predmeta
 * @param newNaziv - Novi naziv oblasti
 * @param newSubjectId - Novi ID predmeta
 * @param opis - Novi opis oblasti
 * @returns boolean - Da li je uspješno ažurirano
 */
export function updateOblast(
  classId: number,
  oldNaziv: string,
  oldSubjectId: number,
  newNaziv: string,
  newSubjectId: number,
  opis?: string
): boolean {
  const razred = razredi.find((r) => r.id === classId);
  if (!razred) return false;

  const oblastIndex = razred.oblastiPredmeti.findIndex(
    (op) => op.oblastNaziv === oldNaziv && op.subjectId === oldSubjectId
  );

  if (oblastIndex === -1) return false;

  razred.oblastiPredmeti[oblastIndex] = {
    oblastNaziv: newNaziv,
    subjectId: newSubjectId,
    opis,
  };

  return true;
}

/**
 * Briše oblast iz razreda
 * @param classId - ID razreda
 * @param oblastNaziv - Naziv oblasti
 * @param subjectId - ID predmeta
 * @returns boolean - Da li je uspješno obrisano
 */
export function deleteOblast(classId: number, oblastNaziv: string, subjectId: number): boolean {
  const razred = razredi.find((r) => r.id === classId);
  if (!razred) return false;

  const initialLength = razred.oblastiPredmeti.length;
  razred.oblastiPredmeti = razred.oblastiPredmeti.filter(
    (op) => !(op.oblastNaziv === oblastNaziv && op.subjectId === subjectId)
  );

  return razred.oblastiPredmeti.length < initialLength;
}

/**
 * Dobij sve oblasti u razredu
 * @param classId - ID razreda
 * @returns OblastPredmet[] - Niz oblasti
 */
export function getOblastiByClass(classId: number): OblastPredmet[] {
  const razred = razredi.find((r) => r.id === classId);
  if (!razred) return [];
  return razred.oblastiPredmeti;
}

/**
 * Dobij detalje specifične oblasti
 * @param classId - ID razreda
 * @param oblastNaziv - Naziv oblasti
 * @returns OblastPredmet[] - Niz predmeta u toj oblasti (može biti više predmeta sa istim nazivom oblasti)
 */
export function getOblastDetails(classId: number, oblastNaziv: string): OblastPredmet[] {
  const razred = razredi.find((r) => r.id === classId);
  if (!razred) return [];
  return razred.oblastiPredmeti.filter((op) => op.oblastNaziv === oblastNaziv);
}

/**
 * Dobij učenike koji su položili predmet u određenoj oblasti
 * @param classId - ID razreda
 * @param oblastNaziv - Naziv oblasti
 * @param subjectId - ID predmeta
 * @returns SubjectCompletion[] - Niz završenih predmeta
 */
export function getStudentsWhoCompletedInOblast(
  classId: number,
  oblastNaziv: string,
  subjectId: number
): SubjectCompletion[] {
  return subjectCompletions.filter(
    (sc) =>
      sc.classId === classId &&
      sc.oblastNaziv === oblastNaziv &&
      sc.subjectId === subjectId
  );
}

/**
 * Označava učenika kao da je položio predmet u određenoj oblasti
 * @param studentId - ID učenika
 * @param classId - ID razreda
 * @param oblastNaziv - Naziv oblasti
 * @param subjectId - ID predmeta
 * @param grade - Ocjena
 * @param finalScore - Konačan rezultat (%)
 * @param notes - Opcionalne napomene
 * @returns number - ID novog SubjectCompletion zapisa
 */
export function markStudentCompletedInOblast(
  studentId: number,
  classId: number,
  oblastNaziv: string,
  subjectId: number,
  grade: "odlican" | "vrlo-dobar" | "dobar" | "dovoljan",
  finalScore: number,
  notes?: string
): number {
  const student = students.find((s) => s.id === studentId);
  if (!student) return -1;

  const razred = razredi.find((r) => r.id === classId);
  if (!razred) return -1;

  // Provjeri da li učenik pripada tom razredu
  if (!razred.studentIds.includes(studentId)) return -1;

  // Provjeri da li već postoji zapis
  const postojiZapis = subjectCompletions.some(
    (sc) =>
      sc.studentId === studentId &&
      sc.classId === classId &&
      sc.oblastNaziv === oblastNaziv &&
      sc.subjectId === subjectId
  );

  if (postojiZapis) return -1;

  // Kreiraj novi SubjectCompletion zapis
  const newId =
    subjectCompletions.length > 0 ? Math.max(...subjectCompletions.map((sc) => sc.id)) + 1 : 1;

  const newCompletion: SubjectCompletion = {
    id: newId,
    studentId,
    subjectId,
    stepen: student.stepen,
    completedAt: new Date().toISOString(),
    mualimId: razred.mualimId,
    grade,
    finalScore,
    certificateIssued: true,
    notes,
    classId,
    oblastNaziv,
  };

  subjectCompletions.push(newCompletion);

  // Provjeri da li treba promovirati učenika
  checkAndPromoteToNextStepen(studentId);

  return newId;
}

// ==================== ADMIN FUNKCIJE ZA RAZREDE ====================

/**
 * Dobija sve razrede u sistemu
 * @returns Array svih razreda
 */
export function getAllRazredi(): Razred[] {
  return razredi;
}

/**
 * Ažurira razred (bilo koji)
 * @param razredId - ID razreda
 * @param updates - Parcijalni podaci za ažuriranje
 * @returns true ako je uspješno, false ako nije
 */
export function updateRazred(
  razredId: number,
  updates: Partial<Pick<Razred, "naziv" | "stepen" | "mualimId">>
): boolean {
  const razred = razredi.find((r) => r.id === razredId);
  if (!razred) return false;

  if (updates.naziv) razred.naziv = updates.naziv;
  if (updates.stepen) razred.stepen = updates.stepen;
  if (updates.mualimId !== undefined) razred.mualimId = updates.mualimId;

  return true;
}

/**
 * Dodaje učenika u razred
 * @param studentId - ID učenika
 * @param razredId - ID razreda
 * @returns true ako je uspješno, false ako nije
 */
export function addStudentToRazred(studentId: number, razredId: number): boolean {
  const razred = razredi.find((r) => r.id === razredId);
  if (!razred) return false;

  const student = students.find((s) => s.id === studentId);
  if (!student) return false;

  // Provjeri da li učenik već postoji u razredu
  if (razred.studentIds.includes(studentId)) return false;

  razred.studentIds.push(studentId);
  return true;
}

/**
 * Uklanja učenika iz razreda
 * @param studentId - ID učenika
 * @param razredId - ID razreda
 * @returns true ako je uspješno, false ako nije
 */
export function removeStudentFromRazred(studentId: number, razredId: number): boolean {
  const razred = razredi.find((r) => r.id === razredId);
  if (!razred) return false;

  const index = razred.studentIds.indexOf(studentId);
  if (index === -1) return false;

  razred.studentIds.splice(index, 1);
  return true;
}

// ==================== ADMIN FUNKCIJE ZA PREDMETE ====================

/**
 * Dodaje novi predmet u sistem
 * @param name - Naziv predmeta
 * @param description - Opis predmeta
 * @param icon - Emoji ikona
 * @param lessons - Lista lekcija
 * @returns Novi predmet
 */
export function addSubject(
  name: string,
  description: string,
  icon: string,
  lessons: Array<{ title: string; completed: boolean }>
): Subject {
  const newId = subjects.length > 0 ? Math.max(...subjects.map((s) => s.id)) + 1 : 1;

  const newSubject: Subject = {
    id: newId,
    name,
    description,
    icon,
    lessons: lessons.map((lesson, index) => ({
      id: index + 1,
      title: lesson.title,
      completed: lesson.completed,
    })),
  };

  subjects.push(newSubject);
  return newSubject;
}

/**
 * Ažurira postojeći predmet
 * @param id - ID predmeta
 * @param updates - Parcijalni podaci za ažuriranje
 * @returns true ako je uspješno, false ako nije
 */
export function updateSubject(
  id: number,
  updates: Partial<Pick<Subject, "name" | "description" | "icon" | "lessons">>
): boolean {
  const subject = subjects.find((s) => s.id === id);
  if (!subject) return false;

  if (updates.name) subject.name = updates.name;
  if (updates.description) subject.description = updates.description;
  if (updates.icon) subject.icon = updates.icon;
  if (updates.lessons) subject.lessons = updates.lessons;

  return true;
}

/**
 * Provjerava da li se predmet koristi u nekim razredima
 * @param id - ID predmeta
 * @returns true ako se koristi, false ako ne
 */
export function isSubjectInUse(id: number): boolean {
  // Provjeri da li postoji u nekim razredima
  const usedInRazredi = razredi.some((r) =>
    r.subjectIds.includes(id) || r.oblastiPredmeti.some((op) => op.subjectId === id)
  );

  // Provjeri da li postoje položeni predmeti za ovaj predmet
  const usedInCompletions = subjectCompletions.some((sc) => sc.subjectId === id);

  return usedInRazredi || usedInCompletions;
}

/**
 * Briše predmet iz sistema
 * @param id - ID predmeta
 * @returns true ako je uspješno, false ako nije (predmet se koristi)
 */
export function deleteSubject(id: number): boolean {
  // Provjeri da li se predmet koristi
  if (isSubjectInUse(id)) return false;

  const index = subjects.findIndex((s) => s.id === id);
  if (index === -1) return false;

  subjects.splice(index, 1);
  return true;
}

// ==================== ADMIN FUNKCIJE ZA OBLASTI ====================

/**
 * Dodaje novu oblast u razred
 * @param razredId - ID razreda
 * @param oblastNaziv - Naziv oblasti
 * @param subjectIds - ID-jevi predmeta koji se predaju
 * @param opis - Opis oblasti
 * @returns true ako je uspješno, false ako nije
 */
export function addOblastToRazred(
  razredId: number,
  oblastNaziv: string,
  subjectIds: number[],
  opis?: string
): boolean {
  const razred = razredi.find((r) => r.id === razredId);
  if (!razred) return false;

  // Dodaj svaki predmet kao zasebnu oblast
  subjectIds.forEach((subjectId) => {
    razred.oblastiPredmeti.push({
      oblastNaziv,
      subjectId,
      opis,
    });

    // Dodaj predmet u subjectIds ako već nije
    if (!razred.subjectIds.includes(subjectId)) {
      razred.subjectIds.push(subjectId);
    }
  });

  return true;
}

/**
 * Ažurira oblast u razredu
 * @param razredId - ID razreda
 * @param oldOblastNaziv - Stari naziv oblasti
 * @param newOblastNaziv - Novi naziv oblasti
 * @param subjectIds - Novi ID-jevi predmeta
 * @param opis - Novi opis
 * @returns true ako je uspješno, false ako nije
 */
export function updateOblastInRazred(
  razredId: number,
  oldOblastNaziv: string,
  newOblastNaziv: string,
  subjectIds: number[],
  opis?: string
): boolean {
  const razred = razredi.find((r) => r.id === razredId);
  if (!razred) return false;

  // Ukloni stare oblasti sa ovim nazivom
  razred.oblastiPredmeti = razred.oblastiPredmeti.filter(
    (op) => op.oblastNaziv !== oldOblastNaziv
  );

  // Dodaj nove oblasti
  subjectIds.forEach((subjectId) => {
    razred.oblastiPredmeti.push({
      oblastNaziv: newOblastNaziv,
      subjectId,
      opis,
    });

    // Dodaj predmet u subjectIds ako već nije
    if (!razred.subjectIds.includes(subjectId)) {
      razred.subjectIds.push(subjectId);
    }
  });

  return true;
}

/**
 * Briše oblast iz razreda
 * @param razredId - ID razreda
 * @param oblastNaziv - Naziv oblasti za brisanje
 * @returns true ako je uspješno, false ako nije
 */
export function deleteOblastFromRazred(razredId: number, oblastNaziv: string): boolean {
  const razred = razredi.find((r) => r.id === razredId);
  if (!razred) return false;

  // Provjeri da li ima učenika koji su položili predmete u ovoj oblasti
  const hasCompletions = subjectCompletions.some(
    (sc) => sc.classId === razredId && sc.oblastNaziv === oblastNaziv
  );

  if (hasCompletions) {
    // Ne dozvoli brisanje ako ima položenih predmeta
    console.warn(`Ne možete obrisati oblast "${oblastNaziv}" jer ima učenika koji su položili predmete u njoj.`);
    return false;
  }

  // Ukloni oblast
  razred.oblastiPredmeti = razred.oblastiPredmeti.filter(
    (op) => op.oblastNaziv !== oblastNaziv
  );

  return true;
}

// ==================== PROMOCIJA UČENIKA ====================

/**
 * Provjerava da li učenik treba biti promoviran na sljedeći stepen
 * @param studentId - ID učenika
 * @returns boolean - Da li je učenik promoviran
 */
export function checkAndPromoteToNextStepen(studentId: number): boolean {
  const student = students.find((s) => s.id === studentId);
  if (!student) return false;

  // TODO: Implementirati logiku za promociju učenika
  // Treba provjeriti da li je učenik završio sve potrebne predmete za trenutni stepen
  // i automatski ga promovirati na sljedeći stepen ako jeste

  // Za sada, funkcija ne radi ništa - ostavlja učenika na trenutnom stepenu
  return false;
}

// ==================== PLANER - STUDENT NOTES FUNKCIJE ====================

/**
 * Vraća sve napomene za učenika
 */
export function getStudentNotesByStudentId(studentId: number): StudentNote[] {
  return studentNotes.filter((n) => n.studentId === studentId);
}

/**
 * Vraća sve napomene koje je mualim kreirao
 */
export function getStudentNotesByMualimId(mualimId: number): StudentNote[] {
  return studentNotes.filter((n) => n.mualimId === mualimId);
}

/**
 * Kreira novu napomenu o učeniku
 */
export function createStudentNote(data: Omit<StudentNote, "id" | "createdAt">): StudentNote {
  const newId = studentNotes.length > 0 ? Math.max(...studentNotes.map((n) => n.id)) + 1 : 1;

  const newNote: StudentNote = {
    id: newId,
    ...data,
    createdAt: new Date().toISOString(),
  };

  studentNotes.push(newNote);
  return newNote;
}

/**
 * Ažurira postojeću napomenu o učeniku
 */
export function updateStudentNote(
  noteId: number,
  updates: Partial<Omit<StudentNote, "id" | "createdAt">>
): boolean {
  const note = studentNotes.find((n) => n.id === noteId);
  if (!note) return false;

  Object.assign(note, updates);
  return true;
}

/**
 * Briše napomenu o učeniku
 */
export function deleteStudentNote(noteId: number): boolean {
  const index = studentNotes.findIndex((n) => n.id === noteId);
  if (index === -1) return false;

  studentNotes.splice(index, 1);
  return true;
}

// ==================== ADMIN FUNKCIJE ZA UPRAVLJANJE RODITELJSTVOM ====================

/**
 * Dodjeljuje dijete postojećem roditelju
 * Automatski uklanja dijete od starog roditelja ako postoji
 * @param childId - ID djeteta
 * @param parentId - ID roditelja
 * @returns boolean - true ako je uspješno, false ako dijete ili roditelj ne postoje
 */
export function assignChildToParent(childId: number, parentId: number): boolean {
  const child = students.find(s => s.id === childId);
  const parent = parents.find(p => p.id === parentId);

  if (!child || !parent) return false;

  // Provjeri da li je dijete već dodijeljeno ovom roditelju
  if (child.parentId === parentId) return true; // Već je dodijeljen

  // Ukloni dijete od starog roditelja ako ima
  if (child.parentId > 0) {
    const oldParent = parents.find(p => p.id === child.parentId);
    if (oldParent) {
      oldParent.childrenIds = oldParent.childrenIds.filter(id => id !== childId);
    }
  }

  // Dodijeli novog roditelja djetetu
  child.parentId = parentId;

  // Dodaj dijete u listu djece novog roditelja ako već nije
  if (!parent.childrenIds.includes(childId)) {
    parent.childrenIds.push(childId);
  }

  return true;
}

/**
 * Uklanja dijete od trenutnog roditelja (postavlja parentId na 0)
 * @param childId - ID djeteta
 * @returns boolean - true ako je uspješno, false ako dijete ne postoji
 */
export function removeChildFromParent(childId: number): boolean {
  const child = students.find(s => s.id === childId);

  if (!child) return false;

  // Ako dijete već nema roditelja, vrati true
  if (child.parentId === 0) return true;

  // Ukloni dijete iz liste djece roditelja
  const parent = parents.find(p => p.id === child.parentId);
  if (parent) {
    parent.childrenIds = parent.childrenIds.filter(id => id !== childId);
  }

  // Postavi parentId na 0 (bez roditelja)
  child.parentId = 0;

  return true;
}

/**
 * Mijenja roditelja djetetu
 * Ista kao assignChildToParent, ali semantički jasnija za promjenu postojećeg roditelja
 * @param childId - ID djeteta
 * @param newParentId - ID novog roditelja
 * @returns boolean - true ako je uspješno
 */
export function changeChildParent(childId: number, newParentId: number): boolean {
  return assignChildToParent(childId, newParentId);
}

/**
 * Vraća sve roditelje sa njihovom djecom
 * @returns Array objekata sa roditeljem i njihovom djecom
 */
export function getAllParentsWithChildren(): Array<{parent: Parent, children: Student[]}> {
  return parents.map(parent => ({
    parent,
    children: students.filter(s => s.parentId === parent.id)
  }));
}

/**
 * Vraća svu djecu koja nemaju dodijeljenog roditelja (parentId === 0 ili nepostojeći roditelj)
 * @returns Student[] - Lista djece bez roditelja
 */
export function getStudentsWithoutParent(): Student[] {
  return students.filter(s => {
    // Dijete nema roditelja ako je parentId 0 ili ako roditelj ne postoji
    if (s.parentId === 0) return true;
    const parentExists = parents.some(p => p.id === s.parentId);
    return !parentExists;
  });
}

/**
 * Vraća sve roditelje (bez djece) - korisno za select dropdown
 * @returns Parent[] - Lista svih roditelja
 */
export function getAllParents(): Parent[] {
  return parents;
}

/**
 * Vraća sve roditelje koji nemaju dodijeljenu djecu (childrenIds.length === 0)
 * @returns Parent[] - Lista roditelja bez djece
 */
export function getParentsWithoutChildren(): Parent[] {
  return parents.filter(p => p.childrenIds.length === 0);
}

/**
 * Vraća ukupan broj djece po roditelju
 * @param parentId - ID roditelja
 * @returns number - Broj djece
 */
export function getChildrenCountByParent(parentId: number): number {
  const parent = parents.find(p => p.id === parentId);
  return parent ? parent.childrenIds.length : 0;
}

// ==================== FUNKCIJE ZA AŽURIRANJE PROFILA ====================

/**
 * Ažurira podatke roditelja
 * @param parentId - ID roditelja
 * @param updates - Parcijalni podaci za ažuriranje (firstName, lastName, email, phone)
 * @returns boolean - true ako je uspješno, false ako roditelj ne postoji
 */
export function updateParent(
  parentId: number,
  updates: Partial<Pick<Parent, "firstName" | "lastName" | "email" | "phone">>
): boolean {
  const parent = parents.find(p => p.id === parentId);
  if (!parent) return false;

  if (updates.firstName !== undefined) parent.firstName = updates.firstName;
  if (updates.lastName !== undefined) parent.lastName = updates.lastName;
  if (updates.email !== undefined) parent.email = updates.email;
  if (updates.phone !== undefined) parent.phone = updates.phone;

  return true;
}

/**
 * Ažurira podatke učenika/djeteta
 * @param studentId - ID učenika
 * @param updates - Parcijalni podaci za ažuriranje (firstName, lastName, parentName, dateOfBirth, city, phone)
 * @returns boolean - true ako je uspješno, false ako učenik ne postoji
 */
export function updateStudent(
  studentId: number,
  updates: Partial<Pick<Student, "firstName" | "lastName" | "parentName" | "dateOfBirth" | "city" | "phone">>
): boolean {
  const student = students.find(s => s.id === studentId);
  if (!student) return false;

  if (updates.firstName !== undefined) student.firstName = updates.firstName;
  if (updates.lastName !== undefined) student.lastName = updates.lastName;
  if (updates.parentName !== undefined) student.parentName = updates.parentName;
  if (updates.dateOfBirth !== undefined) student.dateOfBirth = updates.dateOfBirth;
  if (updates.city !== undefined) student.city = updates.city;
  if (updates.phone !== undefined) student.phone = updates.phone;

  return true;
}

/**
 * Ažurira profilnu sliku učenika
 * @param studentId - ID učenika
 * @param imageUrl - URL profilne slike
 * @returns boolean - true ako je uspješno, false ako učenik ne postoji
 */
export function updateStudentProfileImage(studentId: number, imageUrl: string): boolean {
  const student = students.find(s => s.id === studentId);
  if (!student) return false;

  student.profileImage = imageUrl;
  return true;
}

/**
 * Ažurira napredak učenika po stepenima
 * @param studentId - ID učenika
 * @param progress - Objekat sa napretkom (Stepen1Progress | Stepen2Progress | Stepen3Progress | Stepen4Progress)
 * @returns boolean - true ako je uspješno, false ako učenik ne postoji
 */
export function updateStudentProgress(
  studentId: number,
  progress: any
): boolean {
  const student = students.find(s => s.id === studentId);
  if (!student) return false;

  // Ažuriraj progress objekat
  student.progress = { ...student.progress, ...progress };

  return true;
}

/**
 * Ažurira profilnu sliku roditelja
 * @param parentId - ID roditelja
 * @param imageUrl - URL profilne slike
 * @returns boolean - true ako je uspješno, false ako roditelj ne postoji
 */
export function updateParentProfileImage(parentId: number, imageUrl: string): boolean {
  const parent = parents.find(p => p.id === parentId);
  if (!parent) return false;

  parent.profileImage = imageUrl;
  return true;
}

/**
 * Ažurira podatke mualima
 * @param mualimId - ID mualima
 * @param updates - Parcijalni podaci za ažuriranje (firstName, lastName, email, phone)
 * @returns boolean - true ako je uspješno, false ako mualim ne postoji
 */
export function updateMualim(
  mualimId: number,
  updates: Partial<Pick<Mualim, "firstName" | "lastName" | "email" | "phone">>
): boolean {
  const mualim = mualims.find(m => m.id === mualimId);
  if (!mualim) return false;

  if (updates.firstName !== undefined) mualim.firstName = updates.firstName;
  if (updates.lastName !== undefined) mualim.lastName = updates.lastName;
  if (updates.email !== undefined) mualim.email = updates.email;
  if (updates.phone !== undefined) mualim.phone = updates.phone;

  return true;
}

/**
 * Ažurira profilnu sliku mualima
 * @param mualimId - ID mualima
 * @param imageUrl - URL profilne slike
 * @returns boolean - true ako je uspješno, false ako mualim ne postoji
 */
export function updateMualimProfileImage(mualimId: number, imageUrl: string): boolean {
  const mualim = mualims.find(m => m.id === mualimId);
  if (!mualim) return false;

  mualim.profileImage = imageUrl;
  return true;
}

/**
 * Ažurira podatke admina
 * @param adminId - ID admina
 * @param updates - Parcijalni podaci za ažuriranje (firstName, lastName, email)
 * @returns boolean - true ako je uspješno, false ako admin ne postoji
 */
export function updateAdmin(
  adminId: number,
  updates: Partial<Pick<Admin, "firstName" | "lastName" | "email">>
): boolean {
  const admin = admins.find(a => a.id === adminId);
  if (!admin) return false;

  if (updates.firstName !== undefined) admin.firstName = updates.firstName;
  if (updates.lastName !== undefined) admin.lastName = updates.lastName;
  if (updates.email !== undefined) admin.email = updates.email;

  return true;
}

/**
 * Ažurira profilnu sliku admina
 * @param adminId - ID admina
 * @param imageUrl - URL profilne slike
 * @returns boolean - true ako je uspješno, false ako admin ne postoji
 */
export function updateAdminProfileImage(adminId: number, imageUrl: string): boolean {
  const admin = admins.find(a => a.id === adminId);
  if (!admin) return false;

  admin.profileImage = imageUrl;
  return true;
}

