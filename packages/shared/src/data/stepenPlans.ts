// Mock podaci za plan i program po stepenima
// Struktura: Za svaki stepen, lista planova i programa

export interface StepenPlan {
  id: number;
  stepenId: number;
  title: string;
  description: string;
  notes?: string;
  createdAt: string;
  updatedAt?: string;
}

// Mock podaci - planovi i programi za sve stepene
export const stepenPlansData: StepenPlan[] = [
  // ========== STEPEN 1 - Osnove ==========
  {
    id: 1,
    stepenId: 1,
    title: "Osnove teuhida - Šehadet i ruknovi imana",
    description:
      "Učenici će naučiti Šehadet i njegovo značenje, Islamske ruknove (5 stubova islama) i Imanske ruknove (6 temelja imana).",
    notes: "Fokus na memorisanje i razumijevanje. Koristiti ilustracije i primjere.",
    createdAt: "2025-09-01T10:00:00",
    updatedAt: "2025-09-15T14:30:00",
  },
  {
    id: 2,
    stepenId: 1,
    title: "Abdest - Farzovi i sunneti",
    description:
      "Praktična nastava o tome kako pravilno uzeti abdest, Farzovi abdesta, Sunneti abdesta i osnove taharet (čistoće).",
    notes: "Praktične demonstracije su ključne. Ponavljanje je neophodno.",
    createdAt: "2025-09-05T11:00:00",
  },
  {
    id: 3,
    stepenId: 1,
    title: "Ahlak - Lijepo ponašanje prema roditeljima",
    description:
      "Učenje o važnosti poštovanja roditelja, hadisi i ajeti vezani za ovu temu.",
    notes: "Povezati sa praktičnim primjerima iz života učenika.",
    createdAt: "2025-09-10T09:00:00",
  },

  // ========== STEPEN 2 - Sufara ==========
  {
    id: 4,
    stepenId: 2,
    title: "Učenje kratkih sura iz Kur'ana",
    description:
      "Memorisanje kratkih sura: An-Nas, Al-Falaq, Al-Ihlas, Al-Kafiroon, An-Nasr, Al-Masad.",
    notes: "Svaka sura sa prevodom i kratkim tumačenjem. Tedžvid pravila postepeno.",
    createdAt: "2025-09-01T10:00:00",
    updatedAt: "2025-10-01T15:00:00",
  },
  {
    id: 5,
    stepenId: 2,
    title: "Namaz - Pet dnevnih namaza",
    description:
      "Detaljno učenje svih pet dnevnih namaza: Sabah, Podne, Ikindija, Akšam, Jacija - vakti, rekati, duai i sunneti. Također Ezan i Ikamet.",
    notes: "Koristiti praktične vježbe. Učenici trebaju moći samostalno klanjati.",
    createdAt: "2025-09-08T11:30:00",
  },
  {
    id: 6,
    stepenId: 2,
    title: "Sira - Život Poslanika a.s. - Djetinjstvo",
    description:
      "Učenje o rođenju, djetinjstvu i mladosti Muhammeda alejhi selam.",
    notes: "Pričati priče na način koji će zainteresovati djecu.",
    createdAt: "2025-09-15T10:00:00",
  },

  // ========== STEPEN 3 - Kur'an (Hatma) ==========
  {
    id: 7,
    stepenId: 3,
    title: "Učenje džuzeva Kur'ana - Džuz 30 (Amma džuz)",
    description:
      "Sistematsko učenje i memorisanje sura iz 30. džuza sa pravilnim tedžvidom.",
    notes: "Podjela na manje grupe prema sposobnostima. Redovno ponavljanje.",
    createdAt: "2025-09-01T09:00:00",
    updatedAt: "2025-10-05T16:00:00",
  },
  {
    id: 8,
    stepenId: 3,
    title: "Tedžvid - Osnovna pravila",
    description:
      "Učenje osnovnih pravila tedžvida: noon sakinah, tanvin, med, izhar, ikhfa, idgham, ikhlab.",
    notes: "Praktične vježbe na svakodnevnim lekcijama. Snimati učenike i davati feedback.",
    createdAt: "2025-09-10T10:30:00",
  },

  // ========== STEPEN 4 - Tedžvid ==========
  {
    id: 9,
    stepenId: 4,
    title: "Napredni tedžvid - Ahkamul med",
    description:
      "Detaljno proučavanje pravila meda: med tabii, med munfasil, med muttasil, med lazim.",
    notes: "Fokus na praktičnu primjenu u učenju Kur'ana. Audio primjeri su korisni.",
    createdAt: "2025-09-01T11:00:00",
  },
  {
    id: 10,
    stepenId: 4,
    title: "Ibadeti - Namaz, post, zekat, hadž",
    description:
      "Dubinsko proučavanje svih pet stubova islama sa praktičnim primjerima i propisima.",
    notes: "Koristiti priručnike. Razgovarati o savremenim pitanjima.",
    createdAt: "2025-09-08T14:00:00",
  },
  {
    id: 11,
    stepenId: 4,
    title: "Sira - Medinsko razdoblje",
    description:
      "Proučavanje života Poslanika a.s. u Medini: bitke, sporazumi, društveni sistem.",
    notes: "Izvući lekcije za savremeni život. Diskusije su dobrodošle.",
    createdAt: "2025-09-15T13:00:00",
  },

  // ========== STEPEN 5 - Hifz ==========
  {
    id: 12,
    stepenId: 5,
    title: "Hifz - Memorisanje Kur'ana (Džuz po džuz)",
    description:
      "Sistematsko memorisanje Kur'ana uz striktno ponavljanje i testiranje. Plan: 1 džuz svaka 2 mjeseca.",
    notes:
      "Individualni pristup svakom učeniku. Dnevno ponavljanje je obavezno. Motivacija i podrška su ključni.",
    createdAt: "2025-09-01T08:00:00",
    updatedAt: "2025-10-10T18:00:00",
  },
  {
    id: 13,
    stepenId: 5,
    title: "Tedžvid majstorstvo - Ahkamul Laam",
    description:
      "Napredna pravila tedžvida: lam šemsijje, lam kamerije, pravila ra, tafkhim i tarqiq.",
    notes: "Povezati sa hifz programom. Praktične vježbe svakodnevno.",
    createdAt: "2025-09-05T09:30:00",
  },
  {
    id: 14,
    stepenId: 5,
    title: "Tefsir - Razumijevanje značenja Kur'ana",
    description:
      "Osnove tefsira odabranih ajeta i sura. Učenje o kontekstu objave (esbabun nuzul).",
    notes: "Koristiti klasične tefsire prilagođene uzrastu. Podsticati pitanja.",
    createdAt: "2025-09-12T10:00:00",
  },
];

// Helper funkcije

/**
 * Dobija sve planove za određeni stepen
 */
export function getPlansForStepen(stepenId: number): StepenPlan[] {
  return stepenPlansData.filter((plan) => plan.stepenId === stepenId);
}

/**
 * Dobija plan po ID-u
 */
export function getPlanById(id: number): StepenPlan | undefined {
  return stepenPlansData.find((plan) => plan.id === id);
}

/**
 * Dobija broj planova za određeni stepen
 */
export function getPlansCountForStepen(stepenId: number): number {
  return stepenPlansData.filter((plan) => plan.stepenId === stepenId).length;
}
