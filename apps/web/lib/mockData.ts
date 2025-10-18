// Mock Data za Mekteb Aplikaciju
// Kompletan set realističnih podataka za sve dashboarde

// ==================== TYPES ====================

export interface Student {
  id: number;
  firstName: string;
  lastName: string;
  fatherName: string; // Ime roditelja (bio ime oca)
  dateOfBirth: string;
  city?: string; // Grad (opcionalno za stare podatke)
  phone: string;
  stepen: 1 | 2 | 3 | 4 | 5;
  mualimId: number; // 0 = nesvrstani (nije dodijeljen nikom)
  parentId: number;
  progress: {
    akida: number;
    fikh: number;
    ahlak: number;
    sira: number;
    kuran: number;
  };
  attendance: AttendanceRecord[];
  badges: string[];
  notes?: string;
}

export interface Mualim {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  stepenIds: number[];
  studentIds: number[];
}

export interface Parent {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  childrenIds: number[];
}

export interface Subject {
  id: number;
  name: string;
  icon: string;
  description: string;
  lessons: Lesson[];
}

export interface Lesson {
  id: number;
  title: string;
  completed: boolean;
}

export interface AttendanceRecord {
  date: string;
  present: boolean;
}

export interface Message {
  id: number;
  senderId: number;
  senderType: "parent" | "mualim";
  receiverId: number;
  receiverType: "parent" | "mualim";
  studentId: number; // O kom djetetu se radi poruka
  subject: string; // Naslov poruke
  content: string; // Sadržaj poruke
  createdAt: string;
  read: boolean;
}

export interface LessonProgress {
  id: number;
  studentId: number;
  subjectId: number;
  lessonId: number;
  completed: boolean;
  completedAt: string;
  mualimId: number; // Ko je označio
}

export interface OblastPredmet {
  oblastNaziv: string; // Naziv oblasti (npr. "Teuhid")
  subjectId: number; // ID predmeta koji se predaje u toj oblasti
  opis?: string; // Opis oblasti (opcionalno)
}

export interface Razred {
  id: number;
  naziv: string;
  stepen: 1 | 2 | 3 | 4 | 5;
  mualimId: number;
  studentIds: number[];
  subjectIds: number[]; // Predmeti koji se predaju u ovom razredu
  oblastiPredmeti: OblastPredmet[]; // Oblasti sa predmetima
  createdAt: string;
}

export interface SubjectCompletion {
  id: number;
  studentId: number;
  subjectId: number; // 1=Akida, 2=Fikh, 3=Ahlak, 4=Sira, 5=Kur'an
  stepen: 1 | 2 | 3 | 4 | 5; // Na kom stepenu je položen predmet
  completedAt: string; // ISO format datum
  mualimId: number; // Ko je označio/odobrio
  grade: "odlican" | "vrlo-dobar" | "dobar" | "dovoljan";
  finalScore: number; // Konačan rezultat u procentima (0-100)
  certificateIssued: boolean; // Da li je izdat sertifikat
  notes?: string; // Napomene mualima
  classId?: number; // ID razreda u kom je položen predmet
  oblastNaziv?: string; // Naziv oblasti u kojoj je položen predmet
}

// ==================== PLANER ČASOVA ====================

// Zakazani čas (događaj u kalendaru)
export interface CalendarEvent {
  id: number;
  mualimId: number;
  razredId: number;
  oblastNaziv?: string; // Opciono - koja oblast
  subjectId?: number; // Opciono - koji predmet
  title: string; // Naslov časa
  description?: string; // Opis/plan za čas
  scheduledDate: string; // ISO format datum
  startTime: string; // Format "HH:MM"
  endTime: string; // Format "HH:MM"
  status: "scheduled" | "completed" | "cancelled";
  createdAt: string;
}

// Bilješka o održanom času
// Individualna bilješka o učeniku
export interface StudentNote {
  id: number;
  studentId: number;
  mualimId: number;
  category: "behavior" | "progress" | "attendance" | "general"; // Kategorija
  content: string; // Sadržaj napomene
  isPrivate: boolean; // Da li je privatna (samo mualim vidi)
  createdAt: string;
}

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
];

// ==================== UČENICI ====================

export const students: Student[] = [
  // Stepen 1
  {
    id: 1,
    firstName: "Ahmed",
    lastName: "Mahmutović",
    fatherName: "Mustafa",
    dateOfBirth: "2010-03-15",
    phone: "+387 61 111 222",
    stepen: 1,
    mualimId: 1,
    parentId: 1,
    progress: { akida: 100, fikh: 100, ahlak: 80, sira: 60, kuran: 40 },
    attendance: generateAttendance(0.95),
    badges: ["100-percent-attendance", "first-stepen-master", "akida-expert"],
    notes: "Odličan učenik, marljiv i revan.",
  },
  {
    id: 2,
    firstName: "Aisha",
    lastName: "Mahmutović",
    fatherName: "Mustafa",
    dateOfBirth: "2012-07-22",
    phone: "+387 61 111 222",
    stepen: 1,
    mualimId: 1,
    parentId: 1,
    progress: { akida: 100, fikh: 90, ahlak: 70, sira: 50, kuran: 30 },
    attendance: generateAttendance(0.92),
    badges: ["first-stepen-master", "10-days-streak"],
  },
  {
    id: 3,
    firstName: "Emir",
    lastName: "Softić",
    fatherName: "Hasan",
    dateOfBirth: "2011-05-10",
    phone: "+387 62 222 333",
    stepen: 1,
    mualimId: 1,
    parentId: 2,
    progress: { akida: 100, fikh: 85, ahlak: 75, sira: 40, kuran: 25 },
    attendance: generateAttendance(0.88),
    badges: ["akida-expert"],
  },
  {
    id: 4,
    firstName: "Amina",
    lastName: "Softić",
    fatherName: "Hasan",
    dateOfBirth: "2013-09-18",
    phone: "+387 62 222 333",
    stepen: 1,
    mualimId: 1,
    parentId: 2,
    progress: { akida: 95, fikh: 80, ahlak: 65, sira: 30, kuran: 20 },
    attendance: generateAttendance(0.90),
    badges: ["10-days-streak"],
  },
  {
    id: 5,
    firstName: "Lejla",
    lastName: "Hodžić",
    fatherName: "Kemal",
    dateOfBirth: "2012-11-25",
    phone: "+387 63 333 444",
    stepen: 1,
    mualimId: 1,
    parentId: 3,
    progress: { akida: 90, fikh: 75, ahlak: 60, sira: 25, kuran: 15 },
    attendance: generateAttendance(0.85),
    badges: [],
  },

  // Stepen 2
  {
    id: 6,
    firstName: "Amar",
    lastName: "Begić",
    fatherName: "Adnan",
    dateOfBirth: "2010-04-14",
    phone: "+387 61 444 555",
    stepen: 2,
    mualimId: 1,
    parentId: 4,
    progress: { akida: 100, fikh: 100, ahlak: 90, sira: 70, kuran: 50 },
    attendance: generateAttendance(0.93),
    badges: ["100-percent-attendance", "first-stepen-master", "second-stepen-master"],
  },
  {
    id: 7,
    firstName: "Sara",
    lastName: "Begić",
    fatherName: "Adnan",
    dateOfBirth: "2012-08-30",
    phone: "+387 61 444 555",
    stepen: 2,
    mualimId: 1,
    parentId: 4,
    progress: { akida: 100, fikh: 95, ahlak: 85, sira: 60, kuran: 45 },
    attendance: generateAttendance(0.91),
    badges: ["first-stepen-master", "10-days-streak"],
  },
  {
    id: 8,
    firstName: "Tarik",
    lastName: "Hasić",
    fatherName: "Faruk",
    dateOfBirth: "2011-02-20",
    phone: "+387 62 555 666",
    stepen: 2,
    mualimId: 2,
    parentId: 5,
    progress: { akida: 100, fikh: 90, ahlak: 80, sira: 55, kuran: 40 },
    attendance: generateAttendance(0.89),
    badges: ["first-stepen-master"],
  },
  {
    id: 9,
    firstName: "Hana",
    lastName: "Kurtović",
    fatherName: "Esad",
    dateOfBirth: "2012-06-12",
    phone: "+387 63 666 777",
    stepen: 2,
    mualimId: 2,
    parentId: 6,
    progress: { akida: 100, fikh: 88, ahlak: 75, sira: 50, kuran: 35 },
    attendance: generateAttendance(0.87),
    badges: ["first-stepen-master", "10-days-streak"],
  },
  {
    id: 10,
    firstName: "Dina",
    lastName: "Kurtović",
    fatherName: "Esad",
    dateOfBirth: "2013-10-05",
    phone: "+387 63 666 777",
    stepen: 2,
    mualimId: 2,
    parentId: 6,
    progress: { akida: 95, fikh: 85, ahlak: 70, sira: 45, kuran: 30 },
    attendance: generateAttendance(0.90),
    badges: [],
  },

  // Stepen 3
  {
    id: 11,
    firstName: "Eldin",
    lastName: "Spahić",
    fatherName: "Nedžad",
    dateOfBirth: "2010-01-18",
    phone: "+387 61 777 888",
    stepen: 3,
    mualimId: 2,
    parentId: 7,
    progress: { akida: 100, fikh: 100, ahlak: 95, sira: 80, kuran: 60 },
    attendance: generateAttendance(0.94),
    badges: ["100-percent-attendance", "first-stepen-master", "second-stepen-master", "third-stepen-master"],
  },
  {
    id: 12,
    firstName: "Selma",
    lastName: "Hadžić",
    fatherName: "Senad",
    dateOfBirth: "2011-03-28",
    phone: "+387 62 888 999",
    stepen: 3,
    mualimId: 2,
    parentId: 8,
    progress: { akida: 100, fikh: 100, ahlak: 90, sira: 75, kuran: 55 },
    attendance: generateAttendance(0.92),
    badges: ["first-stepen-master", "second-stepen-master", "10-days-streak"],
  },
  {
    id: 13,
    firstName: "Nejra",
    lastName: "Hadžić",
    fatherName: "Senad",
    dateOfBirth: "2012-11-15",
    phone: "+387 62 888 999",
    stepen: 3,
    mualimId: 3,
    parentId: 8,
    progress: { akida: 100, fikh: 95, ahlak: 85, sira: 70, kuran: 50 },
    attendance: generateAttendance(0.90),
    badges: ["first-stepen-master", "second-stepen-master"],
  },
  {
    id: 14,
    firstName: "Ajla",
    lastName: "Čolić",
    fatherName: "Nihad",
    dateOfBirth: "2011-07-09",
    phone: "+387 63 999 000",
    stepen: 3,
    mualimId: 3,
    parentId: 9,
    progress: { akida: 100, fikh: 90, ahlak: 80, sira: 65, kuran: 45 },
    attendance: generateAttendance(0.88),
    badges: ["first-stepen-master"],
  },
  {
    id: 15,
    firstName: "Zerina",
    lastName: "Mujić",
    fatherName: "Damir",
    dateOfBirth: "2012-04-22",
    phone: "+387 61 000 111",
    stepen: 3,
    mualimId: 3,
    parentId: 10,
    progress: { akida: 100, fikh: 88, ahlak: 75, sira: 60, kuran: 40 },
    attendance: generateAttendance(0.91),
    badges: ["first-stepen-master", "10-days-streak"],
  },

  // Stepen 4
  {
    id: 16,
    firstName: "Ilhan",
    lastName: "Mujić",
    fatherName: "Damir",
    dateOfBirth: "2010-09-13",
    phone: "+387 61 000 111",
    stepen: 4,
    mualimId: 3,
    parentId: 10,
    progress: { akida: 100, fikh: 100, ahlak: 100, sira: 90, kuran: 70 },
    attendance: generateAttendance(0.96),
    badges: ["100-percent-attendance", "first-stepen-master", "second-stepen-master", "third-stepen-master", "fourth-stepen-master"],
  },
  {
    id: 17,
    firstName: "Lamija",
    lastName: "Mujić",
    fatherName: "Damir",
    dateOfBirth: "2011-12-07",
    phone: "+387 61 000 111",
    stepen: 4,
    mualimId: 3,
    parentId: 10,
    progress: { akida: 100, fikh: 100, ahlak: 95, sira: 85, kuran: 65 },
    attendance: generateAttendance(0.93),
    badges: ["first-stepen-master", "second-stepen-master", "third-stepen-master", "10-days-streak"],
  },
  {
    id: 18,
    firstName: "Suad",
    lastName: "Avdić",
    fatherName: "Samir",
    dateOfBirth: "2010-05-25",
    phone: "+387 62 111 333",
    stepen: 4,
    mualimId: 4,
    parentId: 11,
    progress: { akida: 100, fikh: 100, ahlak: 90, sira: 80, kuran: 60 },
    attendance: generateAttendance(0.91),
    badges: ["first-stepen-master", "second-stepen-master", "third-stepen-master"],
  },
  {
    id: 19,
    firstName: "Merjem",
    lastName: "Softić",
    fatherName: "Aldin",
    dateOfBirth: "2011-08-17",
    phone: "+387 63 222 444",
    stepen: 4,
    mualimId: 4,
    parentId: 12,
    progress: { akida: 100, fikh: 95, ahlak: 88, sira: 75, kuran: 58 },
    attendance: generateAttendance(0.89),
    badges: ["first-stepen-master", "second-stepen-master"],
  },

  // Stepen 5
  {
    id: 20,
    firstName: "Muhamed",
    lastName: "Begić",
    fatherName: "Mehmed",
    dateOfBirth: "2009-10-30",
    phone: "+387 61 333 555",
    stepen: 5,
    mualimId: 4,
    parentId: 13,
    progress: { akida: 100, fikh: 100, ahlak: 100, sira: 100, kuran: 85 },
    attendance: generateAttendance(0.97),
    badges: ["100-percent-attendance", "first-stepen-master", "second-stepen-master", "third-stepen-master", "fourth-stepen-master", "fifth-stepen-progress"],
  },
  {
    id: 21,
    firstName: "Sumeja",
    lastName: "Hodžić",
    fatherName: "Enes",
    dateOfBirth: "2010-02-14",
    phone: "+387 62 444 666",
    stepen: 5,
    mualimId: 4,
    parentId: 14,
    progress: { akida: 100, fikh: 100, ahlak: 100, sira: 95, kuran: 80 },
    attendance: generateAttendance(0.95),
    badges: ["first-stepen-master", "second-stepen-master", "third-stepen-master", "fourth-stepen-master", "10-days-streak"],
  },
  {
    id: 22,
    firstName: "Malik",
    lastName: "Čolić",
    fatherName: "Harun",
    dateOfBirth: "2009-06-08",
    phone: "+387 63 555 777",
    stepen: 5,
    mualimId: 5,
    parentId: 15,
    progress: { akida: 100, fikh: 100, ahlak: 100, sira: 92, kuran: 78 },
    attendance: generateAttendance(0.94),
    badges: ["first-stepen-master", "second-stepen-master", "third-stepen-master", "fourth-stepen-master"],
  },
  {
    id: 23,
    firstName: "Iman",
    lastName: "Hasić",
    fatherName: "Irfan",
    dateOfBirth: "2010-11-20",
    phone: "+387 61 666 888",
    stepen: 5,
    mualimId: 5,
    parentId: 16,
    progress: { akida: 100, fikh: 100, ahlak: 98, sira: 90, kuran: 75 },
    attendance: generateAttendance(0.93),
    badges: ["first-stepen-master", "second-stepen-master", "third-stepen-master", "10-days-streak"],
  },
  {
    id: 24,
    firstName: "Jasmina",
    lastName: "Mujić",
    fatherName: "Jasmin",
    dateOfBirth: "2010-03-03",
    phone: "+387 62 777 999",
    stepen: 5,
    mualimId: 5,
    parentId: 17,
    progress: { akida: 100, fikh: 100, ahlak: 95, sira: 88, kuran: 72 },
    attendance: generateAttendance(0.92),
    badges: ["first-stepen-master", "second-stepen-master", "third-stepen-master"],
  },
  {
    id: 25,
    firstName: "Dženan",
    lastName: "Avdić",
    fatherName: "Džemal",
    dateOfBirth: "2011-07-16",
    phone: "+387 63 888 000",
    stepen: 5,
    mualimId: 5,
    parentId: 18,
    progress: { akida: 100, fikh: 100, ahlak: 93, sira: 85, kuran: 70 },
    attendance: generateAttendance(0.90),
    badges: ["first-stepen-master", "second-stepen-master", "10-days-streak"],
  },

  // ==================== NESVRSTANI (mualimId: 0) ====================
  {
    id: 26,
    firstName: "Faruk",
    lastName: "Jusić",
    fatherName: "Fahrudin",
    dateOfBirth: "2013-04-12",
    city: "Sarajevo",
    phone: "+387 61 123 789",
    stepen: 1,
    mualimId: 0, // Nesvrstani
    parentId: 19,
    progress: { akida: 0, fikh: 0, ahlak: 0, sira: 0, kuran: 0 },
    attendance: [],
    badges: [],
    notes: "Novi učenik - tek upisan",
  },
  {
    id: 27,
    firstName: "Emina",
    lastName: "Halilović",
    fatherName: "Emin",
    dateOfBirth: "2012-08-25",
    city: "Zenica",
    phone: "+387 62 456 123",
    stepen: 1,
    mualimId: 0, // Nesvrstani
    parentId: 20,
    progress: { akida: 0, fikh: 0, ahlak: 0, sira: 0, kuran: 0 },
    attendance: [],
    badges: [],
    notes: "Čeka dodjelu mualima",
  },
  {
    id: 28,
    firstName: "Salih",
    lastName: "Kurtanić",
    fatherName: "Samir",
    dateOfBirth: "2011-11-30",
    city: "Tuzla",
    phone: "+387 63 789 456",
    stepen: 2,
    mualimId: 0, // Nesvrstani
    parentId: 21,
    progress: { akida: 0, fikh: 0, ahlak: 0, sira: 0, kuran: 0 },
    attendance: [],
    badges: [],
    notes: "Prebačen iz drugog mekteba - čeka dodjelu",
  },
];

// ==================== PREDMETI ====================

export const subjects: Subject[] = [
  {
    id: 1,
    name: "Akida",
    icon: "📖",
    description: "Osnove islamske vjere",
    lessons: [
      { id: 1, title: "Šest temelja imana", completed: true },
      { id: 2, title: "Allah i Njegova svojstva", completed: true },
      { id: 3, title: "Meleki i njihove dužnosti", completed: true },
      { id: 4, title: "Ahiret i Dan sudnji", completed: true },
    ],
  },
  {
    id: 2,
    name: "Fikh",
    icon: "🕌",
    description: "Pravila ibadeta i svakodnevnog života",
    lessons: [
      { id: 1, title: "Abdest i namaz", completed: true },
      { id: 2, title: "Post i njegovi propisi", completed: true },
      { id: 3, title: "Zekat i sadaka", completed: false },
      { id: 4, title: "Hadž i umra", completed: false },
    ],
  },
  {
    id: 3,
    name: "Ahlak",
    icon: "🤝",
    description: "Lijepo ponašanje i vrijednosti",
    lessons: [
      { id: 1, title: "Iskrenost i poštenje", completed: true },
      { id: 2, title: "Ljubav prema roditeljima", completed: true },
      { id: 3, title: "Dobročinstvo prema komšijama", completed: false },
      { id: 4, title: "Skromnost i poniznost", completed: false },
    ],
  },
  {
    id: 4,
    name: "Sira",
    icon: "📚",
    description: "Život Muhammeda alejhi selam",
    lessons: [
      { id: 1, title: "Rođenje Muhammeda a.s.", completed: false },
      { id: 2, title: "Objava i poslanstvo", completed: false },
      { id: 3, title: "Medinski period", completed: false },
      { id: 4, title: "Posljednja hutba", completed: false },
    ],
  },
  {
    id: 5,
    name: "Kur'an i Tedžvid",
    icon: "📿",
    description: "Pravila lijepog učenja Kur'ana",
    lessons: [
      { id: 1, title: "Pravila učenja Kur'ana", completed: false },
      { id: 2, title: "Hareke i pokretanje slova", completed: false },
      { id: 3, title: "Med i nun sa šeddom", completed: false },
      { id: 4, title: "Tanvin i druge pojedinosti", completed: false },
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

// ==================== LESSON PROGRESS ====================

export const lessonProgress: LessonProgress[] = [
  // Ahmed Mahmutović (student 1) - Akida kompletna, Fikh kompletna
  {
    id: 1,
    studentId: 1,
    subjectId: 1, // Akida
    lessonId: 1,
    completed: true,
    completedAt: "2025-09-15T10:00:00",
    mualimId: 1,
  },
  {
    id: 2,
    studentId: 1,
    subjectId: 1, // Akida
    lessonId: 2,
    completed: true,
    completedAt: "2025-09-22T10:00:00",
    mualimId: 1,
  },
  {
    id: 3,
    studentId: 1,
    subjectId: 1, // Akida
    lessonId: 3,
    completed: true,
    completedAt: "2025-09-29T10:00:00",
    mualimId: 1,
  },
  {
    id: 4,
    studentId: 1,
    subjectId: 1, // Akida
    lessonId: 4,
    completed: true,
    completedAt: "2025-10-06T10:00:00",
    mualimId: 1,
  },
  {
    id: 5,
    studentId: 1,
    subjectId: 2, // Fikh
    lessonId: 1,
    completed: true,
    completedAt: "2025-10-08T10:00:00",
    mualimId: 1,
  },
  {
    id: 6,
    studentId: 1,
    subjectId: 2, // Fikh
    lessonId: 2,
    completed: true,
    completedAt: "2025-10-12T10:00:00",
    mualimId: 1,
  },
  // Aisha Mahmutović (student 2) - Akida kompletna
  {
    id: 7,
    studentId: 2,
    subjectId: 1, // Akida
    lessonId: 1,
    completed: true,
    completedAt: "2025-09-16T10:00:00",
    mualimId: 1,
  },
  {
    id: 8,
    studentId: 2,
    subjectId: 1, // Akida
    lessonId: 2,
    completed: true,
    completedAt: "2025-09-23T10:00:00",
    mualimId: 1,
  },
  {
    id: 9,
    studentId: 2,
    subjectId: 1, // Akida
    lessonId: 3,
    completed: true,
    completedAt: "2025-09-30T10:00:00",
    mualimId: 1,
  },
  {
    id: 10,
    studentId: 2,
    subjectId: 1, // Akida
    lessonId: 4,
    completed: true,
    completedAt: "2025-10-07T10:00:00",
    mualimId: 1,
  },
  // Emir Softić (student 3) - Akida kompletna, Fikh parcijalno
  {
    id: 11,
    studentId: 3,
    subjectId: 1, // Akida
    lessonId: 1,
    completed: true,
    completedAt: "2025-09-14T10:00:00",
    mualimId: 1,
  },
  {
    id: 12,
    studentId: 3,
    subjectId: 1, // Akida
    lessonId: 2,
    completed: true,
    completedAt: "2025-09-21T10:00:00",
    mualimId: 1,
  },
  {
    id: 13,
    studentId: 3,
    subjectId: 1, // Akida
    lessonId: 3,
    completed: true,
    completedAt: "2025-09-28T10:00:00",
    mualimId: 1,
  },
  {
    id: 14,
    studentId: 3,
    subjectId: 1, // Akida
    lessonId: 4,
    completed: true,
    completedAt: "2025-10-05T10:00:00",
    mualimId: 1,
  },
  {
    id: 15,
    studentId: 3,
    subjectId: 2, // Fikh
    lessonId: 1,
    completed: true,
    completedAt: "2025-10-09T10:00:00",
    mualimId: 1,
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
    subjectIds: [1, 2, 3, 4, 5], // Akida, Fikh, Ahlak, Sira, Kur'an
    oblastiPredmeti: [
      { oblastNaziv: "Teuhid", subjectId: 1, opis: "Osnove islamskog vjerovanja i šest temelja imana" },
      { oblastNaziv: "Abdest i namaz", subjectId: 2, opis: "Praktično učenje ibadetskih radnji" },
      { oblastNaziv: "Lijepo ponašanje", subjectId: 3, opis: "Islamski moral i ponašanje" },
      { oblastNaziv: "Život Poslanika ﷺ", subjectId: 4, opis: "Upoznavanje sa životom Muhammeda a.s." },
      { oblastNaziv: "Elif-Ba", subjectId: 5, opis: "Učenje arapskog pisma i osnovnog čitanja Kur'ana" },
    ],
    createdAt: "2025-09-01T08:00:00",
  },
  {
    id: 2,
    naziv: "Razred B - Napredni",
    stepen: 2,
    mualimId: 1,
    studentIds: [4, 5, 6, 7],
    subjectIds: [1, 2, 3, 4, 5],
    oblastiPredmeti: [
      { oblastNaziv: "Šest temelja imana", subjectId: 1, opis: "Produbljavanje znanja o akidi" },
      { oblastNaziv: "Ibadet", subjectId: 2, opis: "Propisi o namazu, postu i drugim ibadets" },
      { oblastNaziv: "Ahlak", subjectId: 3, opis: "Islamski moral u praksi" },
      { oblastNaziv: "Sira", subjectId: 4, opis: "Detaljno proučavanje života Poslanika ﷺ" },
      { oblastNaziv: "Kur'an sa tedzvidom", subjectId: 5, opis: "Pravilno izgovaranje i pravila tedžvida" },
    ],
    createdAt: "2025-09-01T09:00:00",
  },
  {
    id: 3,
    naziv: "Razred C - Stepen 2",
    stepen: 2,
    mualimId: 2,
    studentIds: [8, 9, 10],
    subjectIds: [1, 2, 3, 4, 5],
    oblastiPredmeti: [
      { oblastNaziv: "Akida", subjectId: 1, opis: "Vjerovanje i osnove islama" },
      { oblastNaziv: "Fikh", subjectId: 2, opis: "Islamsko pravo i propisi" },
      { oblastNaziv: "Ahlak", subjectId: 3, opis: "Islamski moral" },
      { oblastNaziv: "Sira", subjectId: 4, opis: "Poslanikov život" },
      { oblastNaziv: "Kur'an", subjectId: 5, opis: "Učenje i razumijevanje Kur'ana" },
    ],
    createdAt: "2025-09-02T08:00:00",
  },
  {
    id: 4,
    naziv: "Razred D - Stepen 3",
    stepen: 3,
    mualimId: 2,
    studentIds: [11, 12, 13, 14],
    subjectIds: [1, 2, 3, 4, 5],
    oblastiPredmeti: [
      { oblastNaziv: "Akida", subjectId: 1, opis: "Napredni nivo akide" },
      { oblastNaziv: "Fikh", subjectId: 2, opis: "Napredni nivo fikha" },
      { oblastNaziv: "Ahlak", subjectId: 3, opis: "Napredni nivo ahlaka" },
      { oblastNaziv: "Sira", subjectId: 4, opis: "Napredni nivo sire" },
      { oblastNaziv: "Kur'an", subjectId: 5, opis: "Napredni nivo Kur'ana i tedžvida" },
    ],
    createdAt: "2025-09-02T09:00:00",
  },
];

// ==================== POLOŽENI PREDMETI ====================

export const subjectCompletions: SubjectCompletion[] = [
  // Ahmed Mahmutović (student 1) - položio Akidu i Fikh u Razredu A
  {
    id: 1,
    studentId: 1,
    subjectId: 1, // Akida
    stepen: 1,
    completedAt: "2025-09-15T14:30:00",
    mualimId: 1,
    grade: "odlican",
    finalScore: 100,
    certificateIssued: true,
    notes: "Odličan učenik, sve lekcije savladao u potpunosti.",
    classId: 1,
    oblastNaziv: "Teuhid",
  },
  {
    id: 2,
    studentId: 1,
    subjectId: 2, // Fikh
    stepen: 1,
    completedAt: "2025-10-05T15:00:00",
    mualimId: 1,
    grade: "odlican",
    finalScore: 100,
    certificateIssued: true,
    notes: "Pokazao duboko razumijevanje Fikha.",
    classId: 1,
    oblastNaziv: "Abdest i namaz",
  },
  // Aisha Mahmutović (student 2) - položila Akidu
  {
    id: 3,
    studentId: 2,
    subjectId: 1, // Akida
    stepen: 1,
    completedAt: "2025-09-20T14:00:00",
    mualimId: 1,
    grade: "odlican",
    finalScore: 100,
    certificateIssued: true,
  },
  // Emir Softić (student 3) - položio Akidu
  {
    id: 4,
    studentId: 3,
    subjectId: 1, // Akida
    stepen: 1,
    completedAt: "2025-09-18T14:30:00",
    mualimId: 1,
    grade: "odlican",
    finalScore: 100,
    certificateIssued: false,
    notes: "Vrlo dobar rad, sertifikat će biti izdat uskoro.",
  },
  // Amar Begić (student 6) - položio Akidu, Fikh, Ahlak
  {
    id: 5,
    studentId: 6,
    subjectId: 1, // Akida
    stepen: 2,
    completedAt: "2025-08-10T15:00:00",
    mualimId: 1,
    grade: "odlican",
    finalScore: 100,
    certificateIssued: true,
  },
  {
    id: 6,
    studentId: 6,
    subjectId: 2, // Fikh
    stepen: 2,
    completedAt: "2025-09-05T14:30:00",
    mualimId: 1,
    grade: "odlican",
    finalScore: 100,
    certificateIssued: true,
  },
  {
    id: 7,
    studentId: 6,
    subjectId: 3, // Ahlak
    stepen: 2,
    completedAt: "2025-10-01T15:00:00",
    mualimId: 1,
    grade: "vrlo-dobar",
    finalScore: 90,
    certificateIssued: true,
  },
  // Sara Begić (student 7) - položila Akidu
  {
    id: 8,
    studentId: 7,
    subjectId: 1, // Akida
    stepen: 2,
    completedAt: "2025-08-15T14:00:00",
    mualimId: 1,
    grade: "odlican",
    finalScore: 100,
    certificateIssued: true,
  },
  // Eldin Spahić (student 11) - položio sve predmete
  {
    id: 9,
    studentId: 11,
    subjectId: 1, // Akida
    stepen: 3,
    completedAt: "2025-07-10T15:00:00",
    mualimId: 2,
    grade: "odlican",
    finalScore: 100,
    certificateIssued: true,
  },
  {
    id: 10,
    studentId: 11,
    subjectId: 2, // Fikh
    stepen: 3,
    completedAt: "2025-08-05T14:30:00",
    mualimId: 2,
    grade: "odlican",
    finalScore: 100,
    certificateIssued: true,
  },
  {
    id: 11,
    studentId: 11,
    subjectId: 3, // Ahlak
    stepen: 3,
    completedAt: "2025-09-01T15:00:00",
    mualimId: 2,
    grade: "vrlo-dobar",
    finalScore: 95,
    certificateIssued: true,
  },
  // Selma Hadžić (student 12) - položila Akidu i Fikh
  {
    id: 12,
    studentId: 12,
    subjectId: 1, // Akida
    stepen: 3,
    completedAt: "2025-07-20T14:00:00",
    mualimId: 2,
    grade: "odlican",
    finalScore: 100,
    certificateIssued: true,
  },
  {
    id: 13,
    studentId: 12,
    subjectId: 2, // Fikh
    stepen: 3,
    completedAt: "2025-08-25T15:00:00",
    mualimId: 2,
    grade: "odlican",
    finalScore: 100,
    certificateIssued: false,
    notes: "Sertifikat će biti izdat nakon ceremonije.",
  },
  // Ilhan Mujić (student 16) - položio sve predmete
  {
    id: 14,
    studentId: 16,
    subjectId: 1, // Akida
    stepen: 4,
    completedAt: "2025-06-15T15:00:00",
    mualimId: 3,
    grade: "odlican",
    finalScore: 100,
    certificateIssued: true,
  },
  {
    id: 15,
    studentId: 16,
    subjectId: 2, // Fikh
    stepen: 4,
    completedAt: "2025-07-10T14:30:00",
    mualimId: 3,
    grade: "odlican",
    finalScore: 100,
    certificateIssued: true,
  },
];

// ==================== PLANER PODATAKA ====================

// Zakazani časovi
export const calendarEvents: CalendarEvent[] = [
  {
    id: 1,
    mualimId: 1,
    razredId: 1,
    oblastNaziv: "Teuhid",
    subjectId: 1,
    title: "Akida - Lekcija o Imanu",
    description: "Planiram da obradim prvu lekciju iz Akide - osnove Imana",
    scheduledDate: "2025-10-20",
    startTime: "10:00",
    endTime: "11:30",
    status: "scheduled",
    createdAt: "2025-10-15T09:00:00",
  },
  {
    id: 2,
    mualimId: 1,
    razredId: 1,
    oblastNaziv: "Fikh",
    subjectId: 2,
    title: "Fikh - Abdest i Namaz",
    description: "Ponavljanje lekcija o abdestu i namazu",
    scheduledDate: "2025-10-22",
    startTime: "14:00",
    endTime: "15:30",
    status: "scheduled",
    createdAt: "2025-10-15T10:00:00",
  },
  {
    id: 3,
    mualimId: 1,
    razredId: 2,
    title: "Ahlak - Lijepo ponašanje",
    description: "Diskusija o lijepom ponašanju prema roditeljima",
    scheduledDate: "2025-10-18",
    startTime: "10:00",
    endTime: "11:00",
    status: "completed",
    createdAt: "2025-10-12T09:00:00",
  },
  {
    id: 4,
    mualimId: 2,
    razredId: 3,
    subjectId: 4,
    title: "Sira - Život Poslanika",
    description: "Priče iz života Poslanika Muhammeda, sallallahu alejhi ve sellem",
    scheduledDate: "2025-10-25",
    startTime: "15:00",
    endTime: "16:30",
    status: "scheduled",
    createdAt: "2025-10-16T11:00:00",
  },
  {
    id: 5,
    mualimId: 1,
    razredId: 1,
    title: "Priprema za ispit",
    description: "Ponavljanje svih lekcija prije ispita",
    scheduledDate: "2025-10-30",
    startTime: "09:00",
    endTime: "12:00",
    status: "scheduled",
    createdAt: "2025-10-17T08:00:00",
  },
];

// Bilješke o časovima
// Bilješke o učenicima
export const studentNotes: StudentNote[] = [
  {
    id: 1,
    studentId: 1,
    mualimId: 1,
    category: "progress",
    content: "Ahmed pokazuje odličan napredak u Akidi. Preporučujem da nastavi ovim tempom.",
    isPrivate: true,
    createdAt: "2025-10-15T12:30:00",
  },
  {
    id: 2,
    studentId: 2,
    mualimId: 1,
    category: "behavior",
    content: "Aisha je bila vrlo tiha na času. Potrebno je da je više ohrabrim da učestvuje.",
    isPrivate: true,
    createdAt: "2025-10-15T12:35:00",
  },
  {
    id: 3,
    studentId: 8,
    mualimId: 2,
    category: "attendance",
    content: "Mejra je bila odsutna 3 puta u posljednjih 10 dana. Razgovarati sa roditeljima.",
    isPrivate: false,
    createdAt: "2025-10-12T10:00:00",
  },
  {
    id: 4,
    studentId: 9,
    mualimId: 2,
    category: "progress",
    content: "Muhamed ima problema sa pamćenjem lekcija. Predložio sam mu da vježba kod kuće.",
    isPrivate: true,
    createdAt: "2025-10-18T11:45:00",
  },
  {
    id: 5,
    studentId: 1,
    mualimId: 1,
    category: "general",
    content: "Ahmed je pokazao inicijativu da pomogne drugoj djeci. Odličan primjer!",
    isPrivate: false,
    createdAt: "2025-10-17T14:00:00",
  },
];

// Ciljevi
// ==================== HELPER FUNKCIJE ====================

// Generiše realistične podatke o prisustvu
function generateAttendance(attendanceRate: number): AttendanceRecord[] {
  const records: AttendanceRecord[] = [];
  const daysToGenerate = 30; // Posljednjih 30 dana

  for (let i = 0; i < daysToGenerate; i++) {
    const date = new Date();
    date.setDate(date.getDate() - i);

    // Preskači vikende
    const dayOfWeek = date.getDay();
    if (dayOfWeek === 0 || dayOfWeek === 6) continue;

    // Realistično prisustvo na osnovu rate
    const present = Math.random() < attendanceRate;

    records.push({
      date: date.toISOString().split("T")[0],
      present,
    });
  }

  return records;
}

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

// Statistika za admin dashboard
export function getTotalStats() {
  const totalStudents = students.length;
  const totalMualims = mualims.length;

  // Izračunaj današnje prisustvo
  const today = new Date().toISOString().split("T")[0];
  const presentToday = students.filter(s => {
    const todayRecord = s.attendance.find(a => a.date === today);
    return todayRecord?.present === true;
  }).length;

  // Prosječan napredak
  const avgProgress = Math.round(
    students.reduce((sum, s) => {
      const studentAvg = (s.progress.akida + s.progress.fikh + s.progress.ahlak + s.progress.sira + s.progress.kuran) / 5;
      return sum + studentAvg;
    }, 0) / students.length
  );

  return {
    totalStudents,
    totalMualims,
    presentToday,
    totalToday: totalStudents,
    avgProgress,
  };
}

// Statistika za mualima dashboard
export function getMualimStats(mualimId: number) {
  const myStudents = getStudentsByMualimId(mualimId);
  const totalStudents = myStudents.length;

  const today = new Date().toISOString().split("T")[0];
  const presentToday = myStudents.filter(s => {
    const todayRecord = s.attendance.find(a => a.date === today);
    return todayRecord?.present === true;
  }).length;

  const avgProgress = Math.round(
    myStudents.reduce((sum, s) => {
      const studentAvg = (s.progress.akida + s.progress.fikh + s.progress.ahlak + s.progress.sira + s.progress.kuran) / 5;
      return sum + studentAvg;
    }, 0) / myStudents.length
  );

  return {
    totalStudents,
    presentToday,
    avgProgress,
    classesToday: 3, // Mock data
  };
}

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
    fatherName: data.parentName, // Map parentName to fatherName (ime roditelja)
    dateOfBirth: data.dateOfBirth,
    city: data.city, // Grad
    phone: data.phone,
    stepen: 1, // Početni stepen - admin/mualim će kasnije dodijeliti pravi stepen
    mualimId: 1, // Default mualim - admin/mualim će kasnije dodijeliti pravog mualima
    parentId: parentId,
    progress: {
      akida: 0,
      fikh: 0,
      ahlak: 0,
      sira: 0,
      kuran: 0,
    },
    attendance: [],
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

// ==================== HELPER FUNKCIJE ZA LESSON PROGRESS ====================

/**
 * Označi lekciju kao položenu
 * @param studentId - ID učenika
 * @param subjectId - ID predmeta
 * @param lessonId - ID lekcije
 * @param mualimId - ID mualima koji označava
 * @returns LessonProgress - Novi lesson progress objekat
 */
export function markLessonAsCompleted(
  studentId: number,
  subjectId: number,
  lessonId: number,
  mualimId: number
): LessonProgress {
  // Provjeri da li već postoji progress za ovu lekciju
  const existing = lessonProgress.find(
    (lp) => lp.studentId === studentId && lp.subjectId === subjectId && lp.lessonId === lessonId
  );

  if (existing) {
    // Ako već postoji, samo ažuriraj
    existing.completed = true;
    existing.completedAt = new Date().toISOString();
    existing.mualimId = mualimId;

    // Ažuriraj ukupan progress učenika za ovaj predmet
    updateStudentProgress(studentId, subjectId);

    // Automatski provjeri da li učenik može položiti predmet
    autoCheckSubjectCompletion(studentId, subjectId, mualimId);

    return existing;
  }

  // Kreiraj novi progress
  const newId = lessonProgress.length > 0 ? Math.max(...lessonProgress.map((lp) => lp.id)) + 1 : 1;

  const newProgress: LessonProgress = {
    id: newId,
    studentId,
    subjectId,
    lessonId,
    completed: true,
    completedAt: new Date().toISOString(),
    mualimId,
  };

  lessonProgress.push(newProgress);

  // Ažuriraj ukupan progress učenika za ovaj predmet
  updateStudentProgress(studentId, subjectId);

  // Automatski provjeri da li učenik može položiti predmet
  autoCheckSubjectCompletion(studentId, subjectId, mualimId);

  return newProgress;
}

/**
 * Dobij sve položene lekcije učenika
 * @param studentId - ID učenika
 * @returns Array<LessonProgress> - Lista položenih lekcija
 */
export function getLessonProgressByStudent(studentId: number): LessonProgress[] {
  return lessonProgress.filter((lp) => lp.studentId === studentId && lp.completed);
}

/**
 * Dobij učenike koji su položili određenu lekciju
 * @param subjectId - ID predmeta
 * @param lessonId - ID lekcije
 * @returns Array<Student> - Lista učenika koji su položili lekciju
 */
export function getStudentsWhoCompletedLesson(subjectId: number, lessonId: number): Student[] {
  const completedStudentIds = lessonProgress
    .filter((lp) => lp.subjectId === subjectId && lp.lessonId === lessonId && lp.completed)
    .map((lp) => lp.studentId);

  return students.filter((s) => completedStudentIds.includes(s.id));
}

/**
 * Ažuriraj ukupan progress učenika za predmet
 * @param studentId - ID učenika
 * @param subjectId - ID predmeta
 * @returns void
 */
export function updateStudentProgress(studentId: number, subjectId: number): void {
  const student = students.find((s) => s.id === studentId);
  const subject = subjects.find((sub) => sub.id === subjectId);

  if (!student || !subject) return;

  // Izračunaj koliko lekcija je završeno
  const completedLessons = lessonProgress.filter(
    (lp) => lp.studentId === studentId && lp.subjectId === subjectId && lp.completed
  ).length;

  const totalLessons = subject.lessons.length;
  const progressPercentage = totalLessons > 0 ? Math.round((completedLessons / totalLessons) * 100) : 0;

  // Ažuriraj progress učenika
  const subjectKey = subject.name.toLowerCase() as keyof typeof student.progress;
  if (subjectKey === "akida" || subjectKey === "fikh" || subjectKey === "ahlak" || subjectKey === "sira") {
    student.progress[subjectKey] = progressPercentage;
  } else if (subject.name.toLowerCase().includes("kur'an") || subject.name.toLowerCase().includes("kuran")) {
    student.progress.kuran = progressPercentage;
  }
}

/**
 * Dobij subject ID na osnovu imena predmeta
 * @param subjectName - Ime predmeta (akida, fikh, ahlak, sira, kuran)
 * @returns number | undefined - ID predmeta
 */
export function getSubjectIdByName(subjectName: string): number | undefined {
  const normalizedName = subjectName.toLowerCase();
  const subject = subjects.find((s) => {
    const subjectNameLower = s.name.toLowerCase();
    if (normalizedName === "kuran" || normalizedName === "kur'an") {
      return subjectNameLower.includes("kur'an") || subjectNameLower.includes("kuran");
    }
    return subjectNameLower === normalizedName;
  });
  return subject?.id;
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

// ==================== HELPER FUNKCIJE ZA POLOŽENE PREDMETE ====================

/**
 * Dobij sve položene predmete učenika
 * @param studentId - ID učenika
 * @returns SubjectCompletion[] - Lista položenih predmeta
 */
export function getCompletedSubjectsByStudent(studentId: number): SubjectCompletion[] {
  return subjectCompletions.filter((sc) => sc.studentId === studentId);
}

/**
 * Dobij sve učenike koji su položili određeni predmet
 * @param subjectId - ID predmeta
 * @returns SubjectCompletion[] - Lista učenika koji su položili predmet
 */
export function getStudentsWhoCompletedSubject(subjectId: number): SubjectCompletion[] {
  return subjectCompletions.filter((sc) => sc.subjectId === subjectId);
}

/**
 * Dobij detalje položenog predmeta za učenika
 * @param studentId - ID učenika
 * @param subjectId - ID predmeta
 * @returns SubjectCompletion | undefined - Detalji položenog predmeta
 */
export function getSubjectCompletionDetails(
  studentId: number,
  subjectId: number
): SubjectCompletion | undefined {
  return subjectCompletions.find(
    (sc) => sc.studentId === studentId && sc.subjectId === subjectId
  );
}

/**
 * Provjerava da li učenik može položiti predmet
 * @param studentId - ID učenika
 * @param subjectId - ID predmeta
 * @returns boolean - Da li učenik može položiti predmet
 */
export function canCompleteSubject(studentId: number, subjectId: number): boolean {
  const student = students.find((s) => s.id === studentId);
  if (!student) return false;

  // Provjeri da li je predmet već položen
  const alreadyCompleted = getSubjectCompletionDetails(studentId, subjectId);
  if (alreadyCompleted) return false;

  // Provjeri da li učenik ima sve lekcije završene za taj predmet
  const subject = subjects.find((s) => s.id === subjectId);
  if (!subject) return false;

  const completedLessons = lessonProgress.filter(
    (lp) => lp.studentId === studentId && lp.subjectId === subjectId && lp.completed
  );

  const allLessonsCompleted = completedLessons.length === subject.lessons.length;

  // Provjeri progress
  const subjectKey = subject.name.toLowerCase() as keyof typeof student.progress;
  let progress = 0;
  if (subjectKey === "akida" || subjectKey === "fikh" || subjectKey === "ahlak" || subjectKey === "sira") {
    progress = student.progress[subjectKey];
  } else if (subject.name.toLowerCase().includes("kur'an") || subject.name.toLowerCase().includes("kuran")) {
    progress = student.progress.kuran;
  }

  return allLessonsCompleted && progress >= 100;
}

/**
 * Kalkulira ocjenu na osnovu progress-a
 * @param finalScore - Konačan rezultat u procentima
 * @returns string - Ocjena
 */
export function calculateSubjectGrade(finalScore: number): "odlican" | "vrlo-dobar" | "dobar" | "dovoljan" {
  if (finalScore >= 95) return "odlican";
  if (finalScore >= 85) return "vrlo-dobar";
  if (finalScore >= 70) return "dobar";
  return "dovoljan";
}

/**
 * Označava predmet kao položen
 * @param studentId - ID učenika
 * @param subjectId - ID predmeta
 * @param mualimId - ID mualima
 * @param grade - Ocjena
 * @param finalScore - Konačan rezultat
 * @param notes - Napomene
 * @returns SubjectCompletion - Novi zapis o položenom predmetu
 */
export function markSubjectAsCompleted(
  studentId: number,
  subjectId: number,
  mualimId: number,
  grade: "odlican" | "vrlo-dobar" | "dobar" | "dovoljan",
  finalScore: number,
  notes?: string
): SubjectCompletion {
  const student = students.find((s) => s.id === studentId);
  if (!student) {
    throw new Error("Student not found");
  }

  const newId = subjectCompletions.length > 0 ? Math.max(...subjectCompletions.map((sc) => sc.id)) + 1 : 1;

  const newCompletion: SubjectCompletion = {
    id: newId,
    studentId,
    subjectId,
    stepen: student.stepen,
    completedAt: new Date().toISOString(),
    mualimId,
    grade,
    finalScore,
    certificateIssued: false,
    notes,
  };

  subjectCompletions.push(newCompletion);


  // Provjeri da li je učenik završio sve predmete stepena
  checkAndPromoteToNextStepen(studentId);

  return newCompletion;
}

/**
 * Automatski provjerava i označava predmet kao položen
 * @param studentId - ID učenika
 * @param subjectId - ID predmeta
 * @param mualimId - ID mualima
 * @returns SubjectCompletion | null - Novi zapis ili null ako nije moguće
 */
export function autoCheckSubjectCompletion(
  studentId: number,
  subjectId: number,
  mualimId: number
): SubjectCompletion | null {
  if (!canCompleteSubject(studentId, subjectId)) {
    return null;
  }

  const student = students.find((s) => s.id === studentId);
  if (!student) return null;

  const subject = subjects.find((s) => s.id === subjectId);
  if (!subject) return null;

  // Dobij progress za taj predmet
  const subjectKey = subject.name.toLowerCase() as keyof typeof student.progress;
  let progress = 0;
  if (subjectKey === "akida" || subjectKey === "fikh" || subjectKey === "ahlak" || subjectKey === "sira") {
    progress = student.progress[subjectKey];
  } else if (subject.name.toLowerCase().includes("kur'an") || subject.name.toLowerCase().includes("kuran")) {
    progress = student.progress.kuran;
  }

  const grade = calculateSubjectGrade(progress);

  return markSubjectAsCompleted(studentId, subjectId, mualimId, grade, progress, "Automatski označeno nakon završetka svih lekcija.");
}

/**
 * Izdaj sertifikat za položeni predmet
 * @param studentId - ID učenika
 * @param subjectId - ID predmeta
 * @returns boolean - Da li je uspješno izdat sertifikat
 */
export function issueCertificate(studentId: number, subjectId: number): boolean {
  const completion = subjectCompletions.find(
    (sc) => sc.studentId === studentId && sc.subjectId === subjectId
  );

  if (!completion) return false;

  completion.certificateIssued = true;
  return true;
}

/**
 * Dobij statistiku za određeni predmet
 * @param subjectId - ID predmeta
 * @returns Object - Statistika
 */
export function getSubjectCompletionStats(subjectId: number): {
  total: number;
  byGrade: { odlican: number; "vrlo-dobar": number; dobar: number; dovoljan: number };
  avgScore: number;
} {
  const completions = subjectCompletions.filter((sc) => sc.subjectId === subjectId);

  const byGrade = {
    odlican: completions.filter((sc) => sc.grade === "odlican").length,
    "vrlo-dobar": completions.filter((sc) => sc.grade === "vrlo-dobar").length,
    dobar: completions.filter((sc) => sc.grade === "dobar").length,
    dovoljan: completions.filter((sc) => sc.grade === "dovoljan").length,
  };

  const avgScore = completions.length > 0
    ? Math.round(completions.reduce((sum, sc) => sum + sc.finalScore, 0) / completions.length)
    : 0;

  return {
    total: completions.length,
    byGrade,
    avgScore,
  };
}

/**
 * Dobij obavezne predmete za određeni stepen
 * @param stepen - Stepen (1-5)
 * @returns number[] - ID-ovi obaveznih predmeta
 */
export function getRequiredSubjectsForStepen(stepen: 1 | 2 | 3 | 4 | 5): number[] {
  if (stepen === 1) {
    return [1, 2, 3]; // Akida, Fikh, Ahlak
  } else if (stepen === 2) {
    return [1, 2, 3, 4]; // Akida, Fikh, Ahlak, Sira
  } else {
    return [1, 2, 3, 4, 5]; // Svi predmeti
  }
}

/**
 * Provjerava da li je učenik završio stepen
 * @param studentId - ID učenika
 * @param stepen - Stepen
 * @returns boolean - Da li je završio stepen
 */
export function hasCompletedStepen(studentId: number, stepen: 1 | 2 | 3 | 4 | 5): boolean {
  const requiredSubjects = getRequiredSubjectsForStepen(stepen);
  const completedSubjects = getCompletedSubjectsByStudent(studentId)
    .filter((sc) => sc.stepen === stepen)
    .map((sc) => sc.subjectId);

  return requiredSubjects.every((subjectId) => completedSubjects.includes(subjectId));
}

/**
 * Provjerava i promoviše učenika na sljedeći stepen ako je završio sve predmete
 * @param studentId - ID učenika
 * @returns boolean - Da li je promovisan
 */
export function checkAndPromoteToNextStepen(studentId: number): boolean {
  const student = students.find((s) => s.id === studentId);
  if (!student) return false;

  // Provjeri da li je učenik završio sve predmete trenutnog stepena
  const completedCurrentStepen = hasCompletedStepen(studentId, student.stepen);

  if (completedCurrentStepen && student.stepen < 5) {
    // Promoviši na sljedeći stepen
    student.stepen = (student.stepen + 1) as 1 | 2 | 3 | 4 | 5;

    return true;
  }

  return false;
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

// ==================== PLANER - CALENDAR EVENTS FUNKCIJE ====================

/**
 * Vraća sve zakazane časove za mualima
 */
export function getEventsByMualimId(mualimId: number): CalendarEvent[] {
  return calendarEvents.filter((e) => e.mualimId === mualimId);
}

/**
 * Vraća sve zakazane časove za razred
 */
export function getEventsByRazredId(razredId: number): CalendarEvent[] {
  return calendarEvents.filter((e) => e.razredId === razredId);
}

/**
 * Vraća zakazane časove za mualima u određenom vremenskom periodu
 */
export function getEventsForDateRange(
  mualimId: number,
  startDate: string,
  endDate: string
): CalendarEvent[] {
  return calendarEvents.filter(
    (e) =>
      e.mualimId === mualimId &&
      e.scheduledDate >= startDate &&
      e.scheduledDate <= endDate
  );
}

/**
 * Kreira novi zakazani čas
 */
export function createCalendarEvent(data: Omit<CalendarEvent, "id" | "createdAt">): CalendarEvent {
  const newId = calendarEvents.length > 0 ? Math.max(...calendarEvents.map((e) => e.id)) + 1 : 1;

  const newEvent: CalendarEvent = {
    id: newId,
    ...data,
    createdAt: new Date().toISOString(),
  };

  calendarEvents.push(newEvent);
  return newEvent;
}

/**
 * Ažurira postojeći zakazani čas
 */
export function updateCalendarEvent(
  eventId: number,
  updates: Partial<Omit<CalendarEvent, "id" | "createdAt">>
): boolean {
  const event = calendarEvents.find((e) => e.id === eventId);
  if (!event) return false;

  Object.assign(event, updates);
  return true;
}

/**
 * Briše zakazani čas
 */
export function deleteCalendarEvent(eventId: number): boolean {
  const index = calendarEvents.findIndex((e) => e.id === eventId);
  if (index === -1) return false;

  calendarEvents.splice(index, 1);
  return true;
}

/**
 * Označava čas kao održan
 */
export function markEventAsCompleted(eventId: number): boolean {
  const event = calendarEvents.find((e) => e.id === eventId);
  if (!event) return false;

  event.status = "completed";
  return true;
}

// ==================== PLANER - LESSON NOTES FUNKCIJE ====================

/**
 * Vraća sve bilješke o časovima za mualima
 */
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

