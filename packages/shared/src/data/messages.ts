import type { Message } from '../types';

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

