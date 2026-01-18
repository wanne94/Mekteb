import type { Mualim } from '../types';

// ==================== DEMO MUALIMI ====================
// Realistični demo podaci za prezentaciju sistema
// Mekteb Gazi Husrev-beg, Sarajevo

export const mualims: Mualim[] = [
  // Hfz. Muhamed Hadžić - glavni mualim
  {
    id: 1,
    organization_id: "org_1",
    firstName: "Muhamed",
    lastName: "Hadžić",
    email: "mualim@demo.ba",
    phone: "+387 61 234 567",
    stepenIds: [2, 3, 4],
    studentIds: [5, 8, 9, 10, 11], // Ahmed, Dino, Selma, Nejra, Lamija
  },
  // Hfz. Amina Bašić - mualima za početne razrede
  {
    id: 2,
    organization_id: "org_1",
    firstName: "Amina",
    lastName: "Bašić",
    email: "amina@demo.ba",
    phone: "+387 61 345 678",
    stepenIds: [1, 2],
    studentIds: [1, 2, 3, 4, 6, 7], // Lejla, Sara, Haris, Amina, Emir, Faruk
  },
];
