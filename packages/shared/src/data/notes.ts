import type { StudentNote } from '../types';

// ==================== STUDENT NOTES ====================

export const studentNotes: StudentNote[] = [
  {
    id: 1,
    studentId: 1,
    mualimId: 1,
    category: "progress",
    content: "Ahmed je pokazao odličan napredak u Akidi. Potrebno je dodatno raditi na tedžvidu.",
    isPrivate: false,
    createdAt: "2025-10-10T10:00:00",
  },
  {
    id: 2,
    studentId: 6,
    mualimId: 1,
    category: "general",
    content: "Amar je vrlo marljiv učenik. Pokazuje veliki interes za Fikh.",
    isPrivate: false,
    createdAt: "2025-10-12T14:30:00",
  },
];

