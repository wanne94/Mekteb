import type { Razred } from '../types';

// ==================== RAZREDI ====================

export const razredi: Razred[] = [
  {
    id: 1,

    organization_id: "org_1",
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

    organization_id: "org_1",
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

    organization_id: "org_2",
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

    organization_id: "org_2",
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
  {
    id: 5,

    organization_id: "org_1",
    naziv: "Razred E - Početni nivo",
    stepen: 1,
    mualimId: 3,
    studentIds: [8, 9, 10],
    subjectIds: [1, 2, 3, 4],
    oblastiPredmeti: [
      { oblastNaziv: "Teuhid", subjectId: 1, opis: "Osnove islamskog vjerovanja i šest temelja imana" },
      { oblastNaziv: "Abdest", subjectId: 2, opis: "Taharet i propisi uzimanja abdesta" },
      { oblastNaziv: "Namaz", subjectId: 3, opis: "Pet dnevnih namaza i njihovi propisi" },
      { oblastNaziv: "Kur'an", subjectId: 4, opis: "Učenje Fatihe i kratkih sura" },
    ],
    createdAt: "2025-11-06T10:00:00",
  },
];

