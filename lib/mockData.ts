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
  mualimId: number;
  parentId: number;
  progress: {
    akida: number;
    fikh: number;
    ahlak: number;
    sira: number;
    kuran: number;
  };
  attendance: AttendanceRecord[];
  points: number;
  level: number;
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

export interface Assignment {
  id: number;
  title: string;
  description: string;
  subjectId: number;
  mualimId: number;
  studentIds: number[];
  dueDate: string;
  status: "pending" | "completed";
  grade?: string;
}

export interface Achievement {
  id: string;
  name: string;
  icon: string;
  description: string;
}

export interface Notification {
  id: number;
  userId: number;
  userType: "student" | "parent" | "mualim" | "admin";
  title: string;
  message: string;
  type: "assignment" | "message" | "attendance" | "progress" | "general";
  read: boolean;
  createdAt: string;
}

export interface AttendanceRecord {
  date: string;
  present: boolean;
}

export interface Activity {
  id: number;
  type: "student_added" | "stepen_completed" | "attendance_marked" | "message_sent";
  message: string;
  timestamp: string;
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
    points: 1450,
    level: 10,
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
    points: 1320,
    level: 9,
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
    points: 1240,
    level: 8,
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
    points: 1180,
    level: 8,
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
    points: 1050,
    level: 7,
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
    points: 1680,
    level: 11,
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
    points: 1580,
    level: 10,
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
    points: 1480,
    level: 10,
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
    points: 1420,
    level: 9,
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
    points: 1360,
    level: 9,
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
    points: 1820,
    level: 12,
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
    points: 1750,
    level: 12,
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
    points: 1650,
    level: 11,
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
    points: 1580,
    level: 10,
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
    points: 1520,
    level: 10,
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
    points: 2050,
    level: 14,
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
    points: 1950,
    level: 13,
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
    points: 1850,
    level: 12,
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
    points: 1780,
    level: 12,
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
    points: 2350,
    level: 16,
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
    points: 2250,
    level: 15,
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
    points: 2180,
    level: 15,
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
    points: 2120,
    level: 14,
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
    points: 2080,
    level: 14,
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
    points: 2020,
    level: 14,
    badges: ["first-stepen-master", "second-stepen-master", "10-days-streak"],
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

// ==================== ZADACI ====================

export const assignments: Assignment[] = [
  {
    id: 1,
    title: "Nauči suru Al-Fatiha",
    description: "Nauči suru Al-Fatiha napamet sa pravilnim izgovorom i tedžvidom",
    subjectId: 5,
    mualimId: 1,
    studentIds: [1, 2, 3, 4],
    dueDate: "2025-10-20",
    status: "pending",
  },
  {
    id: 2,
    title: "Napiši 6 temelja imana",
    description: "Napiši sve šest temelja imana sa objašnjenjima",
    subjectId: 1,
    mualimId: 1,
    studentIds: [1, 2, 3],
    dueDate: "2025-10-18",
    status: "completed",
    grade: "⭐⭐⭐⭐⭐",
  },
  {
    id: 3,
    title: "Objasni korake abdesta",
    description: "Detaljno objasni sve korake pravilnog uzimanja abdesta",
    subjectId: 2,
    mualimId: 2,
    studentIds: [6, 7, 8, 9],
    dueDate: "2025-10-22",
    status: "pending",
  },
  {
    id: 4,
    title: "Istraži život Poslanika a.s.",
    description: "Napiši kratku biografiju o djetinjstvu Muhammeda alejhi selam",
    subjectId: 4,
    mualimId: 3,
    studentIds: [11, 12, 13],
    dueDate: "2025-10-25",
    status: "pending",
  },
  {
    id: 5,
    title: "Nauči kratke sure",
    description: "Nauči sure An-Nas, Al-Falaq i Al-Ihlas",
    subjectId: 5,
    mualimId: 4,
    studentIds: [16, 17, 18],
    dueDate: "2025-10-28",
    status: "pending",
  },
];

// ==================== ACHIEVEMENTS (BEDŽEVI) ====================

export const achievements: Achievement[] = [
  {
    id: "100-percent-attendance",
    name: "100% Prisustvo",
    icon: "🎯",
    description: "Prisutan si na svakom času ovaj mjesec",
  },
  {
    id: "first-stepen-master",
    name: "Prvi Stepen Majstor",
    icon: "⭐",
    description: "Završio si I stepen sa odličnim uspjehom",
  },
  {
    id: "second-stepen-master",
    name: "Drugi Stepen Majstor",
    icon: "⭐⭐",
    description: "Završio si II stepen sa odličnim uspjehom",
  },
  {
    id: "third-stepen-master",
    name: "Treći Stepen Majstor",
    icon: "⭐⭐⭐",
    description: "Završio si III stepen sa odličnim uspjehom",
  },
  {
    id: "fourth-stepen-master",
    name: "Četvrti Stepen Majstor",
    icon: "⭐⭐⭐⭐",
    description: "Završio si IV stepen sa odličnim uspjehom",
  },
  {
    id: "fifth-stepen-progress",
    name: "Hafiz U Razvoju",
    icon: "💎",
    description: "Odlično napreduješ u V stepenu - Hifz",
  },
  {
    id: "akida-expert",
    name: "Akida Ekspert",
    icon: "📖",
    description: "Završio si Akida predmet sa 100%",
  },
  {
    id: "10-days-streak",
    name: "10 Dana Zaredom",
    icon: "🔥",
    description: "Dolazio si na čas 10 dana zaredom",
  },
  {
    id: "top-3-group",
    name: "Top 3 U Grupi",
    icon: "🏆",
    description: "Među 3 najbolja učenika u tvom stepenu",
  },
];

// ==================== NOTIFIKACIJE/PORUKE ====================

export const notifications: Notification[] = [
  {
    id: 1,
    userId: 1,
    userType: "student",
    title: "Novi zadatak",
    message: "Mualim Haris ti je zadao novi zadatak: Nauči suru Al-Fatiha",
    type: "assignment",
    read: false,
    createdAt: "2025-10-13T10:30:00",
  },
  {
    id: 2,
    userId: 1,
    userType: "parent",
    title: "Ahmed bio odsutan",
    message: "Vaše dijete Ahmed nije prisustvovalo času danas",
    type: "attendance",
    read: false,
    createdAt: "2025-10-13T16:45:00",
  },
  {
    id: 3,
    userId: 1,
    userType: "mualim",
    title: "Nova poruka od roditelja",
    message: "Mustafa Mahmutović vam je poslao poruku u vezi Ahmeda",
    type: "message",
    read: true,
    createdAt: "2025-10-12T14:20:00",
  },
  {
    id: 4,
    userId: 6,
    userType: "student",
    title: "Čestitamo!",
    message: "Osvojio si bedž: 100% Prisustvo Ovaj Mjesec! 🎯",
    type: "progress",
    read: false,
    createdAt: "2025-10-13T09:00:00",
  },
  {
    id: 5,
    userId: 1,
    userType: "admin",
    title: "Nova obavijest",
    message: "Raspored časova je ažuriran za sljedeću sedmicu",
    type: "general",
    read: true,
    createdAt: "2025-10-11T08:00:00",
  },
];

// ==================== AKTIVNOSTI ====================

export const activities: Activity[] = [
  {
    id: 1,
    type: "stepen_completed",
    message: "Ahmed Mahmutović je završio I stepen",
    timestamp: "prije 2h",
  },
  {
    id: 2,
    type: "student_added",
    message: "Novi učenik dodat: Fatima Softić",
    timestamp: "prije 5h",
  },
  {
    id: 3,
    type: "attendance_marked",
    message: "Mualim Haris je označio prisustvo",
    timestamp: "prije 1d",
  },
  {
    id: 4,
    type: "message_sent",
    message: "Admin je poslao obavijest svim roditeljima",
    timestamp: "prije 2d",
  },
  {
    id: 5,
    type: "stepen_completed",
    message: "Amar Begić je završio II stepen",
    timestamp: "prije 3d",
  },
];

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

export function getAssignmentsByStudentId(studentId: number): Assignment[] {
  return assignments.filter((a) => a.studentIds.includes(studentId));
}

export function getNotificationsByUserId(userId: number, userType: Notification["userType"]): Notification[] {
  return notifications.filter((n) => n.userId === userId && n.userType === userType);
}

export function getBadgesByStudent(student: Student): Achievement[] {
  return achievements.filter((a) => student.badges.includes(a.id));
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
    points: 0,
    level: 1,
    badges: [],
    notes: data.notes || "",
  };

  students.push(newStudent);

  // Dodaj aktivnost
  activities.unshift({
    id: activities.length > 0 ? Math.max(...activities.map(a => a.id)) + 1 : 1,
    type: "student_added",
    message: `Novo dijete upisano: ${data.firstName} ${data.lastName}`,
    timestamp: "upravo sada",
  });

  return newStudent;
}
