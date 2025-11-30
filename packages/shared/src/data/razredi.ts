import type { Razred } from '../types';

// ==================== RAZREDI ====================

export const razredi: Razred[] = [
  // ==================== ORG_1 RAZREDI ====================
  {
    id: 1,
    organization_id: "org_1",
    naziv: "Razred A - Početnici",
    stepen: 1,
    mualimId: 1,
    studentIds: [1, 2, 3, 4, 5],
    subjectIds: [1, 2, 3, 4], // Teuhid, Abdest, Namaz, Kur'an
    createdAt: "2025-09-01T08:00:00",
  },
  {
    id: 2,
    organization_id: "org_1",
    naziv: "Razred B - Sufara",
    stepen: 2,
    mualimId: 1,
    studentIds: [6, 7, 8, 9, 10],
    subjectIds: [5], // Sufara
    createdAt: "2025-09-01T09:00:00",
  },

  // ==================== ORG_2 RAZREDI ====================
  {
    id: 3,
    organization_id: "org_2",
    naziv: "Razred C - Hatma",
    stepen: 3,
    mualimId: 2,
    studentIds: [11, 12, 13, 14, 15],
    subjectIds: [6], // Hatma
    createdAt: "2025-09-02T08:00:00",
  },
  {
    id: 4,
    organization_id: "org_2",
    naziv: "Razred D - Tedžvid",
    stepen: 4,
    mualimId: 3,
    studentIds: [16, 17, 18, 19],
    subjectIds: [7], // Tedžvid
    createdAt: "2025-09-02T09:00:00",
  },
  {
    id: 5,
    organization_id: "org_2",
    naziv: "Razred E - Hifz",
    stepen: 5,
    mualimId: 4,
    studentIds: [20],
    subjectIds: [8], // Hifz
    createdAt: "2025-09-03T08:00:00",
  },

  // ==================== ORG_3 RAZREDI ====================
  {
    id: 6,
    organization_id: "org_3",
    naziv: "Razred F - Početnici",
    stepen: 1,
    mualimId: 1,
    studentIds: [29],
    subjectIds: [1, 2, 3, 4], // Teuhid, Abdest, Namaz, Kur'an
    createdAt: "2025-09-03T09:00:00",
  },
  {
    id: 7,
    organization_id: "org_3",
    naziv: "Razred G - Sufara",
    stepen: 2,
    mualimId: 1,
    studentIds: [30],
    subjectIds: [5], // Sufara
    createdAt: "2025-09-03T10:00:00",
  },
  {
    id: 8,
    organization_id: "org_3",
    naziv: "Razred H - Hifz",
    stepen: 5,
    mualimId: 5,
    studentIds: [21, 22, 23, 24, 25],
    subjectIds: [8], // Hifz
    createdAt: "2025-09-03T11:00:00",
  },
];

