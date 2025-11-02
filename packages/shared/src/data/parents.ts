import type { Parent } from '../types';

// ==================== RODITELJI ====================

export const parents: Parent[] = [
  {
    id: 1,

    organization_id: "org_1",
    firstName: "Mustafa",
    lastName: "Mahmutović",
    email: "mustafa.mahmutovic@email.ba",
    phone: "+387 61 111 222",
    childrenIds: [1, 2],
  },
  {
    id: 2,

    organization_id: "org_1",
    firstName: "Hasan",
    lastName: "Softić",
    email: "hasan.softic@email.ba",
    phone: "+387 62 222 333",
    childrenIds: [3, 4],
  },
  {
    id: 3,

    organization_id: "org_1",
    firstName: "Kemal",
    lastName: "Hodžić",
    email: "kemal.hodzic@email.ba",
    phone: "+387 63 333 444",
    childrenIds: [5],
  },
  {
    id: 4,

    organization_id: "org_1",
    firstName: "Adnan",
    lastName: "Begić",
    email: "adnan.begic@email.ba",
    phone: "+387 61 444 555",
    childrenIds: [6, 7],
  },
  {
    id: 5,

    organization_id: "org_1",
    firstName: "Faruk",
    lastName: "Hasić",
    email: "faruk.hasic@email.ba",
    phone: "+387 62 555 666",
    childrenIds: [8],
  },
  {
    id: 6,

    organization_id: "org_1",
    firstName: "Esad",
    lastName: "Kurtović",
    email: "esad.kurtovic@email.ba",
    phone: "+387 63 666 777",
    childrenIds: [9, 10],
  },
  {
    id: 7,

    organization_id: "org_1",
    firstName: "Nedžad",
    lastName: "Spahić",
    email: "nedzad.spahic@email.ba",
    phone: "+387 61 777 888",
    childrenIds: [11],
  },
  {
    id: 8,

    organization_id: "org_2",
    firstName: "Senad",
    lastName: "Hadžić",
    email: "senad.hadzic@email.ba",
    phone: "+387 62 888 999",
    childrenIds: [12, 13],
  },
  {
    id: 9,

    organization_id: "org_2",
    firstName: "Nihad",
    lastName: "Čolić",
    email: "nihad.colic@email.ba",
    phone: "+387 63 999 000",
    childrenIds: [14],
  },
  {
    id: 10,

    organization_id: "org_2",
    firstName: "Damir",
    lastName: "Mujić",
    email: "damir.mujic@email.ba",
    phone: "+387 61 000 111",
    childrenIds: [15, 16, 17],
  },
  // Roditelji nesvrstanih učenika
  {
    id: 19,

    organization_id: "org_3",
    firstName: "Fahrudin",
    lastName: "Jusić",
    email: "fahrudin.jusic@email.ba",
    phone: "+387 61 123 789",
    childrenIds: [26],
  },
  {
    id: 20,

    organization_id: "org_3",
    firstName: "Emin",
    lastName: "Halilović",
    email: "emin.halilovic@email.ba",
    phone: "+387 62 456 123",
    childrenIds: [27],
  },
  {
    id: 21,

    organization_id: "org_3",
    firstName: "Samir",
    lastName: "Kurtanić",
    email: "samir.kurtanic@email.ba",
    phone: "+387 63 789 456",
    childrenIds: [28],
  },
  // Roditelji bez djece
  {
    id: 22,

    organization_id: "org_3",
    firstName: "Almir",
    lastName: "Husić",
    email: "almir.husic@email.ba",
    phone: "+387 61 234 890",
    childrenIds: [29, 30],
  },
  {
    id: 23,

    organization_id: "org_3",
    firstName: "Sejad",
    lastName: "Omerović",
    email: "sejad.omerovic@email.ba",
    phone: "+387 62 345 901",
    childrenIds: [],
  },
  {
    id: 24,

    organization_id: "org_3",
    firstName: "Nedim",
    lastName: "Sinanović",
    email: "nedim.sinanovic@email.ba",
    phone: "+387 63 456 012",
    childrenIds: [],
  },
  {
    id: 25,

    organization_id: "org_3",
    firstName: "Sanela",
    lastName: "Halilović",
    email: "sanela.halilovic@email.ba",
    phone: "+387 61 567 123",
    childrenIds: [],
  },
  {
    id: 26,

    organization_id: "org_3",
    firstName: "Zehra",
    lastName: "Ahmetović",
    email: "zehra.ahmetovic@email.ba",
    phone: "+387 62 678 234",
    childrenIds: [],
  },
];

