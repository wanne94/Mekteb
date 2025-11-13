import type {
  Student,
  Mualim,
  Parent,
  Admin,
  StudentNote,
  Subject,
  Razred,
  OblastPredmet,
  Message,
  SubjectCompletion,
  ClassSession,
  CreateSessionInput,
  UpdateSessionInput,
  StudentAttendance,
  StudentGrade,
} from '../types';
import { students } from './students';
import { mualims } from './mualims';
import { parents } from './parents';
import { admins } from './admins';
import { subjects } from './subjects';
import { razredi } from './razredi';
import { messages } from './messages';
import { studentNotes } from './notes';
import { subjectCompletions } from './completions';
import { sessions } from './sessions';

// ==================== HELPER FUNKCIJE ====================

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

export function getAdminById(id: number): Admin | undefined {
  return admins.find((a) => a.id === id);
}

export function getStudentsByMualimId(mualimId: number): Student[] {
  return students.filter((s) => s.mualimId === mualimId);
}

export function getChildrenByParentId(parentId: number): Student[] {
  const parent = parents.find((p) => p.id === parentId);
  if (!parent) return [];
  // Sort by ID to ensure consistent order between server and client (fixes hydration error)
  return students
    .filter((s) => parent.childrenIds.includes(s.id))
    .sort((a, b) => a.id - b.id);
}

// Stepenski nazivi
export const stepenNames = {
  1: "I stepen - Osnove",
  2: "II stepen - Sufara",
  3: "III stepen - Hatma",
  4: "IV stepen - Ilmihal",
  5: "V stepen - Hifz",
};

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
    parentName: data.parentName, // Map parentName to fatherName (ime roditelja)
    dateOfBirth: data.dateOfBirth,
    city: data.city, // Grad
    phone: data.phone,
    stepen: 1, // Početni stepen - admin/mualim će kasnije dodijeliti pravi stepen
    mualimId: 1, // Default mualim - admin/mualim će kasnije dodijeliti pravog mualima
    parentId: parentId,
    progress: {
      sehadet: false,
      fatiha: false,
      sura_ihlas: false,
      sura_felek: false,
      sura_nas: false,
      sura_leheb: false,
      sura_ennasr: false,
      sura_kevser: false,
      sura_el_asr: false,
      sura_fil: false,
      sura_kurejs: false,
      sura_maun: false,
      islamski_ruknovi: false,
      imanski_ruknovi: false,
      abdest_farzovi: false,
      abdest_sunneti: false,
      ezan: false,
      ikamet: false,
      namaz_sabah: false,
      namaz_podne: false,
      namaz_ikindija: false,
      namaz_aksam: false,
      namaz_jacija: false,
    },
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
 * Dobij razred kojem pripada učenik
 * @param studentId - ID učenika
 * @returns Razred | undefined - Razred ili undefined ako učenik nije u razredu
 */
export function getClassByStudentId(studentId: number): Razred | undefined {
  return razredi.find((razred) => razred.studentIds.includes(studentId));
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

// ==================== PROMOCIJA UČENIKA ====================

/**
 * Provjerava da li učenik treba biti promoviran na sljedeći stepen
 * @param studentId - ID učenika
 * @returns boolean - Da li je učenik promoviran
 */
export function checkAndPromoteToNextStepen(studentId: number): boolean {
  const student = students.find((s) => s.id === studentId);
  if (!student) return false;

  // TODO: Implementirati logiku za promociju učenika
  // Treba provjeriti da li je učenik završio sve potrebne predmete za trenutni stepen
  // i automatski ga promovirati na sljedeći stepen ako jeste

  // Za sada, funkcija ne radi ništa - ostavlja učenika na trenutnom stepenu
  return false;
}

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

// ==================== ADMIN FUNKCIJE ZA UPRAVLJANJE RODITELJSTVOM ====================

/**
 * Dodjeljuje dijete postojećem roditelju
 * Automatski uklanja dijete od starog roditelja ako postoji
 * @param childId - ID djeteta
 * @param parentId - ID roditelja
 * @returns boolean - true ako je uspješno, false ako dijete ili roditelj ne postoje
 */
export function assignChildToParent(childId: number, parentId: number): boolean {
  const child = students.find(s => s.id === childId);
  const parent = parents.find(p => p.id === parentId);

  if (!child || !parent) return false;

  // Provjeri da li je dijete već dodijeljeno ovom roditelju
  if (child.parentId === parentId) return true; // Već je dodijeljen

  // Ukloni dijete od starog roditelja ako ima
  if (child.parentId > 0) {
    const oldParent = parents.find(p => p.id === child.parentId);
    if (oldParent) {
      oldParent.childrenIds = oldParent.childrenIds.filter(id => id !== childId);
    }
  }

  // Dodijeli novog roditelja djetetu
  child.parentId = parentId;

  // Dodaj dijete u listu djece novog roditelja ako već nije
  if (!parent.childrenIds.includes(childId)) {
    parent.childrenIds.push(childId);
  }

  return true;
}

/**
 * Uklanja dijete od trenutnog roditelja (postavlja parentId na 0)
 * @param childId - ID djeteta
 * @returns boolean - true ako je uspješno, false ako dijete ne postoji
 */
export function removeChildFromParent(childId: number): boolean {
  const child = students.find(s => s.id === childId);

  if (!child) return false;

  // Ako dijete već nema roditelja, vrati true
  if (child.parentId === 0) return true;

  // Ukloni dijete iz liste djece roditelja
  const parent = parents.find(p => p.id === child.parentId);
  if (parent) {
    parent.childrenIds = parent.childrenIds.filter(id => id !== childId);
  }

  // Postavi parentId na 0 (bez roditelja)
  child.parentId = 0;

  return true;
}

/**
 * Mijenja roditelja djetetu
 * Ista kao assignChildToParent, ali semantički jasnija za promjenu postojećeg roditelja
 * @param childId - ID djeteta
 * @param newParentId - ID novog roditelja
 * @returns boolean - true ako je uspješno
 */
export function changeChildParent(childId: number, newParentId: number): boolean {
  return assignChildToParent(childId, newParentId);
}

/**
 * Vraća sve roditelje sa njihovom djecom
 * @returns Array objekata sa roditeljem i njihovom djecom
 */
export function getAllParentsWithChildren(): Array<{parent: Parent, children: Student[]}> {
  return parents.map(parent => ({
    parent,
    children: students.filter(s => s.parentId === parent.id)
  }));
}

/**
 * Vraća svu djecu koja nemaju dodijeljenog roditelja (parentId === 0 ili nepostojeći roditelj)
 * @returns Student[] - Lista djece bez roditelja
 */
export function getStudentsWithoutParent(): Student[] {
  return students.filter(s => {
    // Dijete nema roditelja ako je parentId 0 ili ako roditelj ne postoji
    if (s.parentId === 0) return true;
    const parentExists = parents.some(p => p.id === s.parentId);
    return !parentExists;
  });
}

/**
 * Vraća sve roditelje (bez djece) - korisno za select dropdown
 * @returns Parent[] - Lista svih roditelja
 */
export function getAllParents(): Parent[] {
  return parents;
}

/**
 * Vraća sve roditelje koji nemaju dodijeljenu djecu (childrenIds.length === 0)
 * @returns Parent[] - Lista roditelja bez djece
 */
export function getParentsWithoutChildren(): Parent[] {
  return parents.filter(p => p.childrenIds.length === 0);
}

/**
 * Vraća ukupan broj djece po roditelju
 * @param parentId - ID roditelja
 * @returns number - Broj djece
 */
export function getChildrenCountByParent(parentId: number): number {
  const parent = parents.find(p => p.id === parentId);
  return parent ? parent.childrenIds.length : 0;
}

// ==================== FUNKCIJE ZA AŽURIRANJE PROFILA ====================

/**
 * Ažurira podatke roditelja
 * @param parentId - ID roditelja
 * @param updates - Parcijalni podaci za ažuriranje (firstName, lastName, email, phone)
 * @returns boolean - true ako je uspješno, false ako roditelj ne postoji
 */
export function updateParent(
  parentId: number,
  updates: Partial<Pick<Parent, "firstName" | "lastName" | "email" | "phone">>
): boolean {
  const parent = parents.find(p => p.id === parentId);
  if (!parent) return false;

  if (updates.firstName !== undefined) parent.firstName = updates.firstName;
  if (updates.lastName !== undefined) parent.lastName = updates.lastName;
  if (updates.email !== undefined) parent.email = updates.email;
  if (updates.phone !== undefined) parent.phone = updates.phone;

  return true;
}

/**
 * Ažurira podatke učenika/djeteta
 * @param studentId - ID učenika
 * @param updates - Parcijalni podaci za ažuriranje (firstName, lastName, parentName, dateOfBirth, city, phone)
 * @returns boolean - true ako je uspješno, false ako učenik ne postoji
 */
export function updateStudent(
  studentId: number,
  updates: Partial<Pick<Student, "firstName" | "lastName" | "parentName" | "dateOfBirth" | "city" | "phone">>
): boolean {
  const student = students.find(s => s.id === studentId);
  if (!student) return false;

  if (updates.firstName !== undefined) student.firstName = updates.firstName;
  if (updates.lastName !== undefined) student.lastName = updates.lastName;
  if (updates.parentName !== undefined) student.parentName = updates.parentName;
  if (updates.dateOfBirth !== undefined) student.dateOfBirth = updates.dateOfBirth;
  if (updates.city !== undefined) student.city = updates.city;
  if (updates.phone !== undefined) student.phone = updates.phone;

  return true;
}

/**
 * Ažurira profilnu sliku učenika
 * @param studentId - ID učenika
 * @param imageUrl - URL profilne slike
 * @returns boolean - true ako je uspješno, false ako učenik ne postoji
 */
export function updateStudentProfileImage(studentId: number, imageUrl: string): boolean {
  const student = students.find(s => s.id === studentId);
  if (!student) return false;

  student.profileImage = imageUrl;
  return true;
}

/**
 * Ažurira napredak učenika po stepenima
 * @param studentId - ID učenika
 * @param progress - Objekat sa napretkom (Stepen1Progress | Stepen2Progress | Stepen3Progress | Stepen4Progress)
 * @returns boolean - true ako je uspješno, false ako učenik ne postoji
 */
export function updateStudentProgress(
  studentId: number,
  progress: any
): boolean {
  const student = students.find(s => s.id === studentId);
  if (!student) return false;

  // Ažuriraj progress objekat
  student.progress = { ...student.progress, ...progress };

  return true;
}

/**
 * Ažurira profilnu sliku roditelja
 * @param parentId - ID roditelja
 * @param imageUrl - URL profilne slike
 * @returns boolean - true ako je uspješno, false ako roditelj ne postoji
 */
export function updateParentProfileImage(parentId: number, imageUrl: string): boolean {
  const parent = parents.find(p => p.id === parentId);
  if (!parent) return false;

  parent.profileImage = imageUrl;
  return true;
}

/**
 * Ažurira podatke mualima
 * @param mualimId - ID mualima
 * @param updates - Parcijalni podaci za ažuriranje (firstName, lastName, email, phone)
 * @returns boolean - true ako je uspješno, false ako mualim ne postoji
 */
export function updateMualim(
  mualimId: number,
  updates: Partial<Pick<Mualim, "firstName" | "lastName" | "email" | "phone">>
): boolean {
  const mualim = mualims.find(m => m.id === mualimId);
  if (!mualim) return false;

  if (updates.firstName !== undefined) mualim.firstName = updates.firstName;
  if (updates.lastName !== undefined) mualim.lastName = updates.lastName;
  if (updates.email !== undefined) mualim.email = updates.email;
  if (updates.phone !== undefined) mualim.phone = updates.phone;

  return true;
}

/**
 * Ažurira profilnu sliku mualima
 * @param mualimId - ID mualima
 * @param imageUrl - URL profilne slike
 * @returns boolean - true ako je uspješno, false ako mualim ne postoji
 */
export function updateMualimProfileImage(mualimId: number, imageUrl: string): boolean {
  const mualim = mualims.find(m => m.id === mualimId);
  if (!mualim) return false;

  mualim.profileImage = imageUrl;
  return true;
}

/**
 * Ažurira podatke admina
 * @param adminId - ID admina
 * @param updates - Parcijalni podaci za ažuriranje (firstName, lastName, email)
 * @returns boolean - true ako je uspješno, false ako admin ne postoji
 */
export function updateAdmin(
  adminId: number,
  updates: Partial<Pick<Admin, "firstName" | "lastName" | "email">>
): boolean {
  const admin = admins.find(a => a.id === adminId);
  if (!admin) return false;

  if (updates.firstName !== undefined) admin.firstName = updates.firstName;
  if (updates.lastName !== undefined) admin.lastName = updates.lastName;
  if (updates.email !== undefined) admin.email = updates.email;

  return true;
}

/**
 * Ažurira profilnu sliku admina
 * @param adminId - ID admina
 * @param imageUrl - URL profilne slike
 * @returns boolean - true ako je uspješno, false ako admin ne postoji
 */
export function updateAdminProfileImage(adminId: number, imageUrl: string): boolean {
  const admin = admins.find(a => a.id === adminId);
  if (!admin) return false;

  admin.profileImage = imageUrl;
  return true;
}

// ==================== HELPER FUNKCIJE ZA SESIJE ČASOVA ====================

/**
 * Vraća aktivnu sesiju za određeni razred
 * @param razredId - ID razreda
 * @returns ClassSession | undefined - Aktivna sesija ili undefined ako nema aktivne
 */
export function getActiveSessionByRazredId(razredId: string): ClassSession | undefined {
  return sessions.find(s => s.razredId === razredId && s.status === 'active');
}

/**
 * Vraća sve sesije za određeni razred
 * @param razredId - ID razreda
 * @returns ClassSession[] - Lista svih sesija razreda
 */
export function getSessionsByRazredId(razredId: string): ClassSession[] {
  return sessions
    .filter(s => s.razredId === razredId)
    .sort((a, b) => b.startTime.getTime() - a.startTime.getTime()); // Najnovije prvo
}

/**
 * Vraća sve sesije za određenog mualima
 * @param mualimId - ID mualima
 * @returns ClassSession[] - Lista svih sesija mualima
 */
export function getSessionsByMualimId(mualimId: string): ClassSession[] {
  return sessions
    .filter(s => s.mualimId === mualimId)
    .sort((a, b) => b.startTime.getTime() - a.startTime.getTime()); // Najnovije prvo
}

/**
 * Vraća sesiju po ID-u
 * @param sessionId - ID sesije
 * @returns ClassSession | undefined - Sesija ili undefined ako ne postoji
 */
export function getSessionById(sessionId: string): ClassSession | undefined {
  return sessions.find(s => s.id === sessionId);
}

/**
 * Kreira novu sesiju časa
 * @param input - Podaci za kreiranje sesije
 * @returns ClassSession - Nova sesija
 */
export function createSession(input: CreateSessionInput): ClassSession {
  // Provjeri da li već postoji aktivna sesija za razred
  const activeSession = getActiveSessionByRazredId(input.razredId);
  if (activeSession) {
    throw new Error('Već postoji aktivna sesija za ovaj razred');
  }

  // Generiši novi ID
  const newId = sessions.length > 0
    ? `session_${Math.max(...sessions.map(s => parseInt(s.id.split('_')[1]))) + 1}`
    : 'session_1';

  // Inicijalizuj prisustvo sa svim učenicima razreda (svi prisutni po defaultu)
  const razred = razredi.find(r => r.id === input.razredId);
  const initialAttendance: StudentAttendance[] = razred
    ? students
        .filter(s => razred.studentIds.includes(s.id))
        .map(s => ({
          studentId: `ucenik_${s.id}`,
          present: true,
        }))
    : [];

  const now = new Date();
  const newSession: ClassSession = {
    id: newId,
    razredId: input.razredId,
    mualimId: input.mualimId,
    status: 'active',
    startTime: now,
    endTime: undefined,
    attendance: initialAttendance,
    topics: input.topics || [],
    notes: input.notes || '',
    grades: [],
    createdAt: now,
    updatedAt: now,
  };

  sessions.push(newSession);
  return newSession;
}

/**
 * Ažurira postojeću sesiju
 * @param sessionId - ID sesije
 * @param updates - Podaci za ažuriranje
 * @returns boolean - true ako je uspješno, false ako sesija ne postoji
 */
export function updateSession(sessionId: string, updates: UpdateSessionInput): boolean {
  const session = sessions.find(s => s.id === sessionId);
  if (!session) return false;

  if (updates.attendance !== undefined) session.attendance = updates.attendance;
  if (updates.topics !== undefined) session.topics = updates.topics;
  if (updates.notes !== undefined) session.notes = updates.notes;
  if (updates.grades !== undefined) session.grades = updates.grades;

  session.updatedAt = new Date();
  return true;
}

/**
 * Završava aktivnu sesiju
 * @param sessionId - ID sesije
 * @returns boolean - true ako je uspješno, false ako sesija ne postoji ili nije aktivna
 */
export function endSession(sessionId: string): boolean {
  const session = sessions.find(s => s.id === sessionId);
  if (!session || session.status !== 'active') return false;

  session.status = 'completed';
  session.endTime = new Date();
  session.updatedAt = new Date();
  return true;
}

/**
 * Ažurira prisustvo učenika u sesiji
 * @param sessionId - ID sesije
 * @param studentId - ID učenika
 * @param present - Da li je učenik prisutan
 * @returns boolean - true ako je uspješno
 */
export function updateAttendance(
  sessionId: string,
  studentId: string,
  present: boolean
): boolean {
  const session = sessions.find(s => s.id === sessionId);
  if (!session) return false;

  const attendanceRecord = session.attendance.find(a => a.studentId === studentId);
  if (attendanceRecord) {
    attendanceRecord.present = present;
  } else {
    session.attendance.push({ studentId, present });
  }

  session.updatedAt = new Date();
  return true;
}

/**
 * Dodaje ocjenu učeniku u sesiji
 * @param sessionId - ID sesije
 * @param studentId - ID učenika
 * @param grade - Ocjena
 * @param comment - Opcioni komentar
 * @returns boolean - true ako je uspješno
 */
export function addGradeToSession(
  sessionId: string,
  studentId: string,
  grade: number,
  comment?: string
): boolean {
  const session = sessions.find(s => s.id === sessionId);
  if (!session) return false;

  const existingGrade = session.grades.find(g => g.studentId === studentId);
  if (existingGrade) {
    existingGrade.grade = grade;
    existingGrade.comment = comment;
  } else {
    session.grades.push({ studentId, grade, comment });
  }

  session.updatedAt = new Date();
  return true;
}

/**
 * Dodaje temu u sesiju
 * @param sessionId - ID sesije
 * @param topic - Tema
 * @returns boolean - true ako je uspješno
 */
export function addTopicToSession(sessionId: string, topic: string): boolean {
  const session = sessions.find(s => s.id === sessionId);
  if (!session) return false;

  if (!session.topics.includes(topic)) {
    session.topics.push(topic);
    session.updatedAt = new Date();
  }

  return true;
}

/**
 * Uklanja temu iz sesije
 * @param sessionId - ID sesije
 * @param topic - Tema
 * @returns boolean - true ako je uspješno
 */
export function removeTopicFromSession(sessionId: string, topic: string): boolean {
  const session = sessions.find(s => s.id === sessionId);
  if (!session) return false;

  const index = session.topics.indexOf(topic);
  if (index > -1) {
    session.topics.splice(index, 1);
    session.updatedAt = new Date();
  }

  return true;
}
