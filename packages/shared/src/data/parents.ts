import type { Parent } from '../types';

// ==================== DEMO RODITELJI ====================
// Realistični demo podaci za prezentaciju sistema
// Mekteb Gazi Husrev-beg, Sarajevo

export const parents: Parent[] = [
  // Emir Kovačević - otac Ahmeda i Lejle
  {
    id: 1,
    organization_id: "org_1",
    firstName: "Emir",
    lastName: "Kovačević",
    email: "emir@demo.ba",
    phone: "+387 61 111 222",
    childrenIds: [1, 5], // Lejla (I stepen), Ahmed (II stepen)
  },
  // Fatima Hodžić - majka Selme
  {
    id: 2,
    organization_id: "org_1",
    firstName: "Fatima",
    lastName: "Hodžić",
    email: "fatima@demo.ba",
    phone: "+387 61 222 333",
    childrenIds: [9], // Selma (III stepen)
  },
  // Hasan Softić - otac Emira i Sare
  {
    id: 3,
    organization_id: "org_1",
    firstName: "Hasan",
    lastName: "Softić",
    email: "hasan@demo.ba",
    phone: "+387 61 333 444",
    childrenIds: [2, 6], // Sara (I stepen), Emir (II stepen)
  },
  // Adnan Begić - otac Nejre i Harisa
  {
    id: 4,
    organization_id: "org_1",
    firstName: "Adnan",
    lastName: "Begić",
    email: "adnan@demo.ba",
    phone: "+387 61 444 555",
    childrenIds: [3, 10], // Haris (I stepen), Nejra (III stepen)
  },
  // Kemal Mujić - otac Lamije i Faruka
  {
    id: 5,
    organization_id: "org_1",
    firstName: "Kemal",
    lastName: "Mujić",
    email: "kemal@demo.ba",
    phone: "+387 61 555 666",
    childrenIds: [7, 11], // Faruk (II stepen), Lamija (IV stepen)
  },
];
