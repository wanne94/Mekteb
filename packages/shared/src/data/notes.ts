import type { StudentNote } from '../types';

// ==================== DEMO NAPOMENE ====================
// Realistične napomene za učenike
// Mekteb Gazi Husrev-beg, Sarajevo

let studentNotes: StudentNote[] = [
  // Napomene za Lejlu Kovačević (ID 1, I Stepen)
  {
    id: 1,
    studentId: 1,
    organization_id: "org_1",
    mualimId: 2, // Amina Bašić
    category: "progress",
    content: "Lejla odlično uči kratke sure. Posebno dobra recitacija Sure Ihlas!",
    isPrivate: false,
    read: false,
    createdAt: "2025-11-01T10:00:00",
  },
  {
    id: 2,
    studentId: 1,
    organization_id: "org_1",
    mualimId: 2,
    category: "behavior",
    content: "Pokazuje veliki interes za učenje. Marljiva učenica.",
    isPrivate: false,
    read: false,
    createdAt: "2025-11-01T14:30:00",
  },

  // Napomene za Ahmeda Kovačevića (ID 5, II Stepen)
  {
    id: 3,
    studentId: 5,
    organization_id: "org_1",
    mualimId: 1, // Muhamed Hadžić
    category: "progress",
    content: "Ahmed je pokazao odličan napredak u učenju harfova. Uskoro završava sufaru!",
    isPrivate: false,
    read: false,
    createdAt: "2025-10-27T10:30:00",
  },
  {
    id: 4,
    studentId: 5,
    organization_id: "org_1",
    mualimId: 1,
    category: "general",
    content: "Treba ponijeti bilježnicu za vježbanje pisanja harfova.",
    isPrivate: false,
    read: false,
    createdAt: "2025-10-24T14:20:00",
  },
  {
    id: 5,
    studentId: 5,
    organization_id: "org_1",
    mualimId: 1,
    category: "behavior",
    content: "Ponekad kasni na čas. Razgovarati sa roditeljima o redovnom dolasku.",
    isPrivate: true, // Privatna napomena
    read: false,
    createdAt: "2025-10-20T11:00:00",
  },

  // Napomene za Selmu Hodžić (ID 9, III Stepen)
  {
    id: 6,
    studentId: 9,
    organization_id: "org_1",
    mualimId: 1,
    category: "progress",
    content: "Selma je izvrsna učenica. Priprema se za završni ispit III stepena. MashAllah!",
    isPrivate: false,
    read: false,
    createdAt: "2025-10-26T09:15:00",
  },
  {
    id: 7,
    studentId: 9,
    organization_id: "org_1",
    mualimId: 1,
    category: "general",
    content: "Preporučeno: Dodatno vježbati stranice 35-50 za ispit.",
    isPrivate: false,
    read: false,
    createdAt: "2025-10-25T16:45:00",
  },

  // Napomene za Lamiju Mujić (ID 11, IV Stepen)
  {
    id: 8,
    studentId: 11,
    organization_id: "org_1",
    mualimId: 1,
    category: "progress",
    content: "Lamija pokazuje izvanredan talent za tedžvid. Kandidat za takmičenje!",
    isPrivate: false,
    read: false,
    createdAt: "2025-11-01T11:15:00",
  },
  {
    id: 9,
    studentId: 11,
    organization_id: "org_1",
    mualimId: 1,
    category: "behavior",
    content: "Razmisliti o prijavi na kantonalno takmičenje u učenju Kur'ana.",
    isPrivate: true,
    read: false,
    createdAt: "2025-10-29T09:30:00",
  },

  // Napomene za Emira Softića (ID 6, II Stepen)
  {
    id: 10,
    studentId: 6,
    organization_id: "org_1",
    mualimId: 2,
    category: "progress",
    content: "Emir solidno napreduje u učenju harfova. Treba dodatno vježbati izgovor.",
    isPrivate: false,
    read: false,
    createdAt: "2025-11-02T08:00:00",
  },

  // Napomene za Harisa Begića (ID 3, I Stepen)
  {
    id: 11,
    studentId: 3,
    organization_id: "org_1",
    mualimId: 2,
    category: "general",
    content: "Haris je najmlađi u razredu, ali pokazuje veliki potencijal. Potrebna dodatna pažnja.",
    isPrivate: false,
    read: false,
    createdAt: "2025-10-28T10:00:00",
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
