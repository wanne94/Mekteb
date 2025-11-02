import type { StudentNote } from '../types';

// ==================== STUDENT NOTES ====================

let studentNotes: StudentNote[] = [
  {
    id: 1,
    studentId: 1,
    organization_id: "org_1",
    mualimId: 1,
    category: "progress",
    content: "Ahmed je pokazao odličan napredak u Akidi. Potrebno je dodatno raditi na tedžvidu.",
    isPrivate: false,
    read: false,
    createdAt: "2025-10-10T10:00:00",
  },
  {
    id: 2,
    studentId: 6,
    organization_id: "org_1",
    mualimId: 1,
    category: "general",
    content: "Amar je vrlo marljiv učenik. Pokazuje veliki interes za Fikh.",
    isPrivate: false,
    read: false,
    createdAt: "2025-10-12T14:30:00",
  },
  {
    id: 3,
    studentId: 1,
    organization_id: "org_1", // Ahmed Mahmutović
    mualimId: 1, // Haris Softić
    category: "progress",
    content: "Odličan rad na tedžvidu! Nastavi tako, Ahmed. Tvoja recitacija je sve bolja.",
    isPrivate: false,
    read: false,
    createdAt: "2025-10-27T10:30:00",
  },
  {
    id: 4,
    studentId: 1,
    organization_id: "org_1", // Ahmed Mahmutović
    mualimId: 1, // Haris Softić
    category: "behavior",
    content: "Nemoj zaboraviti da doneseš bilježnicu sljedeći put na čas.",
    isPrivate: false,
    read: false,
    createdAt: "2025-10-24T14:20:00",
  },
  {
    id: 5,
    studentId: 2,
    organization_id: "org_1", // Aisha Mahmutović
    mualimId: 1, // Haris Softić
    category: "progress",
    content: "Aisha je pokazala veliki napredak u Akidi ovog mjeseca. MashAllah!",
    isPrivate: false,
    read: false,
    createdAt: "2025-10-26T09:15:00",
  },
  {
    id: 6,
    studentId: 3,
    organization_id: "org_1", // Emir Softić
    mualimId: 1, // Haris Softić
    category: "general",
    content: "Pripremi lekciju 5 iz Fikha za sljedeći čas.",
    isPrivate: false,
    read: false,
    createdAt: "2025-10-25T16:45:00",
  },
  {
    id: 7,
    studentId: 1,
    organization_id: "org_1", // Ahmed Mahmutović - privatna napomena
    mualimId: 1, // Haris Softić
    category: "behavior",
    content: "Ahmed ponekad kasni na čas. Razgovarati sa roditeljima.",
    isPrivate: true, // Ovu napomenu ne vidi učenik
    read: false,
    createdAt: "2025-10-20T11:00:00",
  },
  // Napomene za Lejlu Husić (ID 29)
  {
    id: 8,
    studentId: 29,
    organization_id: "org_3", // Lejla Husić
    mualimId: 1, // Haris Softić
    category: "progress",
    content: "Lejla odlično uči kratke sure. Posebno dobra recitacija Sure Ihlas!",
    isPrivate: false,
    read: false,
    createdAt: "2025-11-01T10:00:00",
  },
  {
    id: 9,
    studentId: 29,
    organization_id: "org_3", // Lejla Husić
    mualimId: 1, // Haris Softić
    category: "behavior",
    content: "Pokazuje veliki interes za učenje abdesta. Marljiva učenica.",
    isPrivate: false,
    read: false,
    createdAt: "2025-11-01T14:30:00",
  },
  {
    id: 10,
    studentId: 29,
    organization_id: "org_3", // Lejla Husić - privatna napomena
    mualimId: 1, // Haris Softić
    category: "general",
    content: "Razgovarati sa roditeljima o dodatnim časovima - ima veliko interesovanje.",
    isPrivate: true, // Ovu napomenu ne vidi učenik
    read: false,
    createdAt: "2025-10-30T16:00:00",
  },
  // Napomene za Tarika Husića (ID 30)
  {
    id: 11,
    studentId: 30,
    organization_id: "org_3", // Tarik Husić
    mualimId: 1, // Haris Softić
    category: "progress",
    content: "Odličan napredak u učenju arapskih harfova. Naučio 17 od 28!",
    isPrivate: false,
    read: false,
    createdAt: "2025-11-01T11:15:00",
  },
  {
    id: 12,
    studentId: 30,
    organization_id: "org_3", // Tarik Husić - privatna napomena
    mualimId: 1, // Haris Softić
    category: "behavior",
    content: "Ponekad se distraktuje tokom časa. Potrebna dodatna pažnja.",
    isPrivate: true, // Ovu napomenu ne vidi učenik
    read: false,
    createdAt: "2025-10-29T09:30:00",
  },
  {
    id: 13,
    studentId: 30,
    organization_id: "org_3", // Tarik Husić
    mualimId: 1, // Haris Softić
    category: "general",
    content: "Treba donijeti bilježnicu za sljedeći čas.",
    isPrivate: false,
    read: false,
    createdAt: "2025-11-02T08:00:00",
  },
];

// Counter za generisanje novih ID-ova
let nextNoteId = studentNotes.length + 1;

/**
 * Vraća sve napomene za učenika
 */
export function getStudentNotes(studentId: number): StudentNote[] {
  return studentNotes.filter(note => note.studentId === studentId);
}

/**
 * Vraća nepročitane javne napomene za učenika (isPrivate=false, read=false)
 */
export function getUnreadStudentNotes(studentId: number): StudentNote[] {
  return studentNotes.filter(
    note => note.studentId === studentId && !note.isPrivate && !note.read
  );
}

/**
 * Vraća nepročitane napomene za učenika (bez filtriranja po isPrivate)
 * Korisno za mualime koji žele da vide sve nepročitane napomene
 */
export function getAllUnreadStudentNotes(studentId: number): StudentNote[] {
  return studentNotes.filter(
    note => note.studentId === studentId && !note.read
  );
}

/**
 * Dodaje novu napomenu učeniku
 */
export function addStudentNote(
  mualimId: number,
  studentId: number,
  category: "behavior" | "progress" | "general",
  content: string,
  isPrivate: boolean = false
): StudentNote {
  const newNote: StudentNote = {
    id: nextNoteId++,
    studentId,
    mualimId,
    category,
    content,
    isPrivate,
    read: false,
    createdAt: new Date().toISOString(),
  };

  studentNotes.push(newNote);
  return newNote;
}

/**
 * Označava napomenu kao pročitanu
 */
export function markNoteAsRead(noteId: number): boolean {
  const note = studentNotes.find(n => n.id === noteId);
  if (note) {
    note.read = true;
    return true;
  }
  return false;
}

/**
 * Vraća sve napomene koje je mualim poslao
 */
export function getNotesByMualim(mualimId: number): StudentNote[] {
  return studentNotes.filter(note => note.mualimId === mualimId);
}

// Export for backwards compatibility
export { studentNotes };

