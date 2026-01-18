import type { Message } from '../types';

// ==================== DEMO PORUKE ====================
// Realistične poruke između roditelja i mualima
// Mekteb Gazi Husrev-beg, Sarajevo

export const messages: Message[] = [
  // Poruka od Emira Kovačevića o Ahmedu
  {
    id: 1,
    senderId: 1, // Emir Kovačević (roditelj)
    senderType: "parent",
    receiverId: 1, // Muhamed Hadžić (mualim)
    receiverType: "mualim",
    studentId: 5, // Ahmed Kovačević
    subject: "Pitanje o napretku u sufari",
    content: "Selam alejkum, hafizu Muhamede. Primjećujem da Ahmed odlično napreduje u učenju harfova. Koliko mu je još ostalo do završetka sufure? Hvala vam na trudu!",
    createdAt: "2025-10-15T14:30:00",
    read: true,
  },
  // Odgovor od mualima
  {
    id: 2,
    senderId: 1, // Muhamed Hadžić (mualim)
    senderType: "mualim",
    receiverId: 1, // Emir Kovačević (roditelj)
    receiverType: "parent",
    studentId: 5, // Ahmed Kovačević
    subject: "Odgovor: Pitanje o napretku u sufari",
    content: "Alejkum selam, brate Emire. Ahmed zaista pokazuje odličan napredak. Ostalo mu je još 10 harfova, inšaAllah za mjesec-dva završava sufaru. Nastavite ga poticati kod kuće, to mu puno znači.",
    createdAt: "2025-10-15T16:45:00",
    read: true,
  },
  // Poruka od Fatime Hodžić o Selmi
  {
    id: 3,
    senderId: 2, // Fatima Hodžić (roditelj)
    senderType: "parent",
    receiverId: 1, // Muhamed Hadžić (mualim)
    receiverType: "mualim",
    studentId: 9, // Selma Hodžić
    subject: "Priprema za završni ispit",
    content: "Selam alejkum, hafizu. Selma se priprema za završni ispit III stepena. Možete li nam reći koji materijali su najvažniji i da li ima nešto posebno na što treba obratiti pažnju?",
    createdAt: "2025-10-17T15:20:00",
    read: true,
  },
  // Odgovor od mualima
  {
    id: 4,
    senderId: 1, // Muhamed Hadžić (mualim)
    senderType: "mualim",
    receiverId: 2, // Fatima Hodžić (roditelj)
    receiverType: "parent",
    studentId: 9, // Selma Hodžić
    subject: "Odgovor: Priprema za završni ispit",
    content: "Alejkum selam, sestro Fatima. Selma je odlično pripremljena, mashallah. Treba da ponovi stranice 35-50 i posebno obrati pažnju na tedžvid. Poslat ću vam spisak tema za ponavljanje. InšaAllah, sve će biti dobro!",
    createdAt: "2025-10-17T19:00:00",
    read: false,
  },
  // Poruka od Kemala Mujića o Lamiji
  {
    id: 5,
    senderId: 5, // Kemal Mujić (roditelj)
    senderType: "parent",
    receiverId: 1, // Muhamed Hadžić (mualim)
    receiverType: "mualim",
    studentId: 11, // Lamija Mujić
    subject: "Lamija i takmičenje u učenju Kur'ana",
    content: "Selam alejkum, hafizu Muhamede. Čuo sam da se organizuje takmičenje u recitaciji Kur'ana. Lamija bi voljela da učestvuje. Šta mislite, da li je spremna za to?",
    createdAt: "2025-10-17T18:45:00",
    read: false,
  },
  // Poruka od Hasana Softića o izostanku
  {
    id: 6,
    senderId: 3, // Hasan Softić (roditelj)
    senderType: "parent",
    receiverId: 2, // Amina Bašić (mualim)
    receiverType: "mualim",
    studentId: 6, // Emir Softić
    subject: "Izostanak sa časa",
    content: "Selam alejkum, hafiza Amina. Emir neće moći doći na čas u četvrtak zbog posjete ljekaru. Molim vas da mu date zadatak koji može raditi kod kuće. Hvala unaprijed!",
    createdAt: "2025-10-16T09:20:00",
    read: true,
  },
  // Odgovor od mualime
  {
    id: 7,
    senderId: 2, // Amina Bašić (mualim)
    senderType: "mualim",
    receiverId: 3, // Hasan Softić (roditelj)
    receiverType: "parent",
    studentId: 6, // Emir Softić
    subject: "Odgovor: Izostanak sa časa",
    content: "Alejkum selam, brate Hasane. Naravno, razumijem situaciju. Neka Emir ponovi harfove od Dal do Sin i vježba ih pisati. Hvala na obavještenju i želim brz oporavak!",
    createdAt: "2025-10-16T14:20:00",
    read: true,
  },
  // Poruka od Adnana Begića o Nejri
  {
    id: 8,
    senderId: 4, // Adnan Begić (roditelj)
    senderType: "parent",
    receiverId: 1, // Muhamed Hadžić (mualim)
    receiverType: "mualim",
    studentId: 10, // Nejra Begić
    subject: "Hvala na podršci",
    content: "Selam alejkum, hafizu. Želio sam da vam se zahvalim na tome što ste Nejri pomogli da savlada teške stranice. Vidim koliko je sretna i motivirana. Neka vas Allah nagradi za sav vaš trud!",
    createdAt: "2025-10-13T18:00:00",
    read: true,
  },
  // Poruka o napretku od mualime
  {
    id: 9,
    senderId: 2, // Amina Bašić (mualim)
    senderType: "mualim",
    receiverId: 1, // Emir Kovačević (roditelj)
    receiverType: "parent",
    studentId: 1, // Lejla Kovačević
    subject: "Napredak Lejle u učenju sura",
    content: "Selam alejkum, brate Emire. Želim vas obavijestiti da je Lejla pokazala ogroman napredak u učenju kratkih sura ovog mjeseca. Vrlo je revna i znatiželjna. Mashallah, nastavite je podsticati kod kuće!",
    createdAt: "2025-10-18T09:15:00",
    read: false,
  },
  // Poruka o rasporedu
  {
    id: 10,
    senderId: 3, // Hasan Softić (roditelj)
    senderType: "parent",
    receiverId: 2, // Amina Bašić (mualim)
    receiverType: "mualim",
    studentId: 2, // Sara Softić
    subject: "Raspored časova sljedeće sedmice",
    content: "Selam alejkum, hafiza Amina. Da li će biti promjena u rasporedu časova sljedeće sedmice? Sara ima ljekarski pregled u srijedu i ne može doći na čas. Može li nadoknaditi neki drugi dan?",
    createdAt: "2025-10-18T11:30:00",
    read: false,
  },
];
