import type {
  Student,
  Mualim,
  Parent,
  Admin,
  StudentNote,
  Razred,
  Message,
} from '../types';
import { students } from './students';
import { mualims } from './mualims';
import { parents } from './parents';
import { admins } from './admins';
import { razredi } from './razredi';
import { messages } from './messages';
import { studentNotes } from './notes';

// ==================== HELPER FUNKCIJE ====================

// ==================== HELPER FUNKCIJE ZA DOBIJANJE PODATAKA ====================

export function getStudentsByStepen(stepen: 1 | 2 | 3 | 4): Student[] {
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
  return students
    .filter((s) => parent.childrenIds.includes(s.id))
    .sort((a, b) => a.id - b.id);
}

export function getRazredById(id: number): Razred | undefined {
  return razredi.find((r) => r.id === id);
}

export function getAllRazredi(): Razred[] {
  return razredi;
}

// Stepenski nazivi
export const stepenNames = {
  1: "I stepen - Osnove",
  2: "II stepen - Sufara",
  3: "III stepen - Kur'an",
  4: "IV stepen - Tedžvid",
};

// ==================== FUNKCIJE ZA DODAVANJE NOVIH PODATAKA ====================

export interface NewStudentData {
  firstName: string;
  lastName: string;
  parentName: string;
  dateOfBirth: string;
  city: string;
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

export function addNewParent(data: NewParentData): number {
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

export function findParentByEmail(email: string): Parent | undefined {
  return parents.find(p => p.email.toLowerCase() === email.toLowerCase());
}

export function addNewStudent(
  data: NewStudentData,
  parentData?: NewParentData
): Student {
  const newStudentId = students.length > 0 ? Math.max(...students.map(s => s.id)) + 1 : 1;

  let parentId = data.parentId;

  if (parentData) {
    const existingParent = findParentByEmail(parentData.email);
    if (existingParent) {
      parentId = existingParent.id;
      if (!existingParent.childrenIds.includes(newStudentId)) {
        existingParent.childrenIds.push(newStudentId);
      }
    } else {
      parentId = addNewParent(parentData);
      const parent = getParentById(parentId);
      if (parent) {
        parent.childrenIds.push(newStudentId);
      }
    }
  }

  const newStudent: Student = {
    id: newStudentId,
    firstName: data.firstName,
    lastName: data.lastName,
    parentName: data.parentName,
    dateOfBirth: data.dateOfBirth,
    city: data.city,
    phone: data.phone,
    stepen: 1,
    mualimId: 1,
    parentId: parentId,
    progress: {},
    badges: [],
    notes: data.notes || "",
  };

  students.push(newStudent);
  return newStudent;
}

// ==================== HELPER FUNKCIJE ZA NESVRSTANE UČENIKE ====================

export function getUnassignedStudents(): Student[] {
  return students.filter((s) => s.mualimId === 0);
}

export function assignStudentToMualim(studentId: number, mualimId: number): boolean {
  const student = students.find((s) => s.id === studentId);
  const mualim = mualims.find((m) => m.id === mualimId);

  if (!student || !mualim) return false;

  student.mualimId = mualimId;

  if (!mualim.studentIds.includes(studentId)) {
    mualim.studentIds.push(studentId);
  }

  return true;
}

export function unassignStudentFromMualim(studentId: number): boolean {
  const student = students.find((s) => s.id === studentId);

  if (!student || student.mualimId === 0) return false;

  const oldMualimId = student.mualimId;
  const oldMualim = mualims.find((m) => m.id === oldMualimId);

  student.mualimId = 0;

  if (oldMualim) {
    const index = oldMualim.studentIds.indexOf(studentId);
    if (index > -1) {
      oldMualim.studentIds.splice(index, 1);
    }
  }

  return true;
}

// ==================== HELPER FUNKCIJE ZA PORUKE ====================

export function getMessagesByUserId(userId: number, userType: "parent" | "mualim"): Message[] {
  return messages.filter(
    (m) =>
      (m.senderId === userId && m.senderType === userType) ||
      (m.receiverId === userId && m.receiverType === userType)
  );
}

export function getMessagesForMualim(mualimId: number): Message[] {
  return messages.filter(
    (m) => m.receiverId === mualimId && m.receiverType === "mualim"
  );
}

export function getMessagesForParent(parentId: number): Message[] {
  return messages.filter(
    (m) => m.receiverId === parentId && m.receiverType === "parent"
  );
}

export function getSentMessagesByParent(parentId: number): Message[] {
  return messages.filter(
    (m) => m.senderId === parentId && m.senderType === "parent"
  );
}

export function getSentMessagesByMualim(mualimId: number): Message[] {
  return messages.filter(
    (m) => m.senderId === mualimId && m.senderType === "mualim"
  );
}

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

export function markMessageAsRead(messageId: number): boolean {
  const message = messages.find((m) => m.id === messageId);
  if (!message) return false;

  message.read = true;
  return true;
}

export function getUnreadMessagesCount(userId: number, userType: "parent" | "mualim"): number {
  return messages.filter(
    (m) => m.receiverId === userId && m.receiverType === userType && !m.read
  ).length;
}

// ==================== HELPER FUNKCIJE ZA RAZREDE ====================

export function getClassesByMualimId(mualimId: number): Razred[] {
  return razredi.filter((razred) => razred.mualimId === mualimId);
}

export function getClassByStudentId(studentId: number): Razred | undefined {
  return razredi.find((razred) => razred.studentIds.includes(studentId));
}

export function addStudentToClass(studentId: number, classId: number): boolean {
  const student = students.find((s) => s.id === studentId);
  const razred = razredi.find((r) => r.id === classId);

  if (!student || !razred) return false;
  if (razred.studentIds.includes(studentId)) return false;

  razred.studentIds.push(studentId);
  student.mualimId = razred.mualimId;

  return true;
}

export function removeStudentFromClass(studentId: number, classId: number): boolean {
  const student = students.find((s) => s.id === studentId);
  const razred = razredi.find((r) => r.id === classId);

  if (!student || !razred) return false;

  razred.studentIds = razred.studentIds.filter((id) => id !== studentId);
  student.mualimId = 0;

  return true;
}

export function updateClass(classId: number, updates: Partial<Razred>): boolean {
  const razred = razredi.find((r) => r.id === classId);
  if (!razred) return false;

  Object.assign(razred, updates);
  return true;
}

export function createClass(
  mualimId: number,
  naziv: string,
  stepen: 1 | 2 | 3 | 4
): Razred {
  const newRazred: Razred = {
    id: Math.max(...razredi.map((r) => r.id), 0) + 1,
    naziv,
    stepen,
    mualimId,
    studentIds: [],
    createdAt: new Date().toISOString(),
  };

  razredi.push(newRazred);
  return newRazred;
}

export function getClassById(classId: number): Razred | undefined {
  return razredi.find((r) => r.id === classId);
}

// ==================== ADMIN FUNKCIJE ZA RAZREDE ====================

export function getAllRazredi(): Razred[] {
  return razredi;
}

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

export function addStudentToRazred(studentId: number, razredId: number): boolean {
  const razred = razredi.find((r) => r.id === razredId);
  if (!razred) return false;

  const student = students.find((s) => s.id === studentId);
  if (!student) return false;

  if (razred.studentIds.includes(studentId)) return false;

  razred.studentIds.push(studentId);
  return true;
}

export function removeStudentFromRazred(studentId: number, razredId: number): boolean {
  const razred = razredi.find((r) => r.id === razredId);
  if (!razred) return false;

  const index = razred.studentIds.indexOf(studentId);
  if (index === -1) return false;

  razred.studentIds.splice(index, 1);
  return true;
}

// ==================== PLANER - STUDENT NOTES FUNKCIJE ====================

export function getStudentNotesByStudentId(studentId: number): StudentNote[] {
  return studentNotes.filter((n) => n.studentId === studentId);
}

export function getStudentNotesByMualimId(mualimId: number): StudentNote[] {
  return studentNotes.filter((n) => n.mualimId === mualimId);
}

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

export function updateStudentNote(
  noteId: number,
  updates: Partial<Omit<StudentNote, "id" | "createdAt">>
): boolean {
  const note = studentNotes.find((n) => n.id === noteId);
  if (!note) return false;

  Object.assign(note, updates);
  return true;
}

export function deleteStudentNote(noteId: number): boolean {
  const index = studentNotes.findIndex((n) => n.id === noteId);
  if (index === -1) return false;

  studentNotes.splice(index, 1);
  return true;
}

// ==================== ADMIN FUNKCIJE ZA UPRAVLJANJE RODITELJSTVOM ====================

export function assignChildToParent(childId: number, parentId: number): boolean {
  const child = students.find(s => s.id === childId);
  const parent = parents.find(p => p.id === parentId);

  if (!child || !parent) return false;
  if (child.parentId === parentId) return true;

  if (child.parentId > 0) {
    const oldParent = parents.find(p => p.id === child.parentId);
    if (oldParent) {
      oldParent.childrenIds = oldParent.childrenIds.filter(id => id !== childId);
    }
  }

  child.parentId = parentId;

  if (!parent.childrenIds.includes(childId)) {
    parent.childrenIds.push(childId);
  }

  return true;
}

export function removeChildFromParent(childId: number): boolean {
  const child = students.find(s => s.id === childId);

  if (!child) return false;
  if (child.parentId === 0) return true;

  const parent = parents.find(p => p.id === child.parentId);
  if (parent) {
    parent.childrenIds = parent.childrenIds.filter(id => id !== childId);
  }

  child.parentId = 0;
  return true;
}

export function changeChildParent(childId: number, newParentId: number): boolean {
  return assignChildToParent(childId, newParentId);
}

export function getAllParentsWithChildren(): Array<{parent: Parent, children: Student[]}> {
  return parents.map(parent => ({
    parent,
    children: students.filter(s => s.parentId === parent.id)
  }));
}

export function getStudentsWithoutParent(): Student[] {
  return students.filter(s => {
    if (s.parentId === 0) return true;
    const parentExists = parents.some(p => p.id === s.parentId);
    return !parentExists;
  });
}

export function getAllParents(): Parent[] {
  return parents;
}

export function getParentsWithoutChildren(): Parent[] {
  return parents.filter(p => p.childrenIds.length === 0);
}

export function getChildrenCountByParent(parentId: number): number {
  const parent = parents.find(p => p.id === parentId);
  return parent ? parent.childrenIds.length : 0;
}

// ==================== FUNKCIJE ZA AŽURIRANJE PROFILA ====================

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

export function updateStudentProfileImage(studentId: number, imageUrl: string): boolean {
  const student = students.find(s => s.id === studentId);
  if (!student) return false;

  student.profileImage = imageUrl;
  return true;
}

export function updateStudentProgress(
  studentId: number,
  progress: Record<string, boolean>
): boolean {
  const student = students.find(s => s.id === studentId);
  if (!student) return false;

  student.progress = { ...student.progress, ...progress };
  return true;
}

export function updateParentProfileImage(parentId: number, imageUrl: string): boolean {
  const parent = parents.find(p => p.id === parentId);
  if (!parent) return false;

  parent.profileImage = imageUrl;
  return true;
}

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

export function updateMualimProfileImage(mualimId: number, imageUrl: string): boolean {
  const mualim = mualims.find(m => m.id === mualimId);
  if (!mualim) return false;

  mualim.profileImage = imageUrl;
  return true;
}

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

export function updateAdminProfileImage(adminId: number, imageUrl: string): boolean {
  const admin = admins.find(a => a.id === adminId);
  if (!admin) return false;

  admin.profileImage = imageUrl;
  return true;
}
