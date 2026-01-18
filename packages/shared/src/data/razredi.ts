import type { Razred } from '../types';

// ==================== DEMO RAZREDI ====================
// Realistični demo podaci za prezentaciju sistema
// Mekteb Gazi Husrev-beg, Sarajevo

export const razredi: Razred[] = [
  // I Razred - Početnici (Hfz. Amina Bašić)
  {
    id: 1,
    organization_id: "org_1",
    naziv: "I Razred - Početnici",
    stepen: 1,
    mualimId: 2, // Amina Bašić
    studentIds: [1, 2, 3, 4], // Lejla, Sara, Haris, Amina
    createdAt: "2024-09-01T08:00:00",
  },
  // II Razred - Sufara (Hfz. Amina Bašić + Hfz. Muhamed Hadžić)
  {
    id: 2,
    organization_id: "org_1",
    naziv: "II Razred - Sufara",
    stepen: 2,
    mualimId: 1, // Muhamed Hadžić
    studentIds: [5, 6, 7, 8], // Ahmed, Emir, Faruk, Dino
    createdAt: "2024-09-01T09:00:00",
  },
  // III Razred - Hatma (Hfz. Muhamed Hadžić)
  {
    id: 3,
    organization_id: "org_1",
    naziv: "III Razred - Hatma",
    stepen: 3,
    mualimId: 1, // Muhamed Hadžić
    studentIds: [9, 10], // Selma, Nejra
    createdAt: "2024-09-02T08:00:00",
  },
  // IV Razred - Tedžvid (Hfz. Muhamed Hadžić)
  {
    id: 4,
    organization_id: "org_1",
    naziv: "IV Razred - Tedžvid",
    stepen: 4,
    mualimId: 1, // Muhamed Hadžić
    studentIds: [11], // Lamija
    createdAt: "2024-09-02T09:00:00",
  },
];
