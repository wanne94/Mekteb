import type { SubjectCompletion } from '../types';

// ==================== SUBJECT COMPLETIONS ====================

export const subjectCompletions: SubjectCompletion[] = [
  // Ahmed Mahmutović - završio Akidu i Fikh u Razredu A
  {
    id: 1,
    studentId: 1,
    subjectId: 1, // Akida
    stepen: 1,
    completedAt: "2025-09-15T10:00:00",
    mualimId: 1,
    grade: "odlican",
    finalScore: 95,
    certificateIssued: true,
    classId: 1,
    oblastNaziv: "Teuhid",
  },
  {
    id: 2,
    studentId: 1,
    subjectId: 2, // Fikh
    stepen: 1,
    completedAt: "2025-09-20T10:00:00",
    mualimId: 1,
    grade: "odlican",
    finalScore: 92,
    certificateIssued: true,
    classId: 1,
    oblastNaziv: "Abdest i namaz",
  },
  // Aisha Mahmutović - završila Akidu
  {
    id: 3,
    studentId: 2,
    subjectId: 1, // Akida
    stepen: 1,
    completedAt: "2025-09-18T10:00:00",
    mualimId: 1,
    grade: "odlican",
    finalScore: 90,
    certificateIssued: true,
    classId: 1,
    oblastNaziv: "Teuhid",
  },
  // Emir Softić - završio Akidu
  {
    id: 4,
    studentId: 3,
    subjectId: 1, // Akida
    stepen: 1,
    completedAt: "2025-09-22T10:00:00",
    mualimId: 1,
    grade: "vrlo-dobar",
    finalScore: 88,
    certificateIssued: true,
    classId: 1,
    oblastNaziv: "Teuhid",
  },
  // Amar Begić - završio više predmeta u Razredu B
  {
    id: 5,
    studentId: 6,
    subjectId: 1, // Akida
    stepen: 2,
    completedAt: "2025-09-25T10:00:00",
    mualimId: 1,
    grade: "odlican",
    finalScore: 96,
    certificateIssued: true,
    classId: 2,
    oblastNaziv: "Šest temelja imana",
  },
  {
    id: 6,
    studentId: 6,
    subjectId: 2, // Fikh
    stepen: 2,
    completedAt: "2025-09-28T10:00:00",
    mualimId: 1,
    grade: "odlican",
    finalScore: 94,
    certificateIssued: true,
    classId: 2,
    oblastNaziv: "Ibadet",
  },
  // Sara Begić - završila Akidu
  {
    id: 7,
    studentId: 7,
    subjectId: 1, // Akida
    stepen: 2,
    completedAt: "2025-09-30T10:00:00",
    mualimId: 1,
    grade: "odlican",
    finalScore: 93,
    certificateIssued: true,
    classId: 2,
    oblastNaziv: "Šest temelja imana",
  },
  // Tarik Hasić - Razred C
  {
    id: 8,
    studentId: 8,
    subjectId: 1, // Akida
    stepen: 2,
    completedAt: "2025-10-02T10:00:00",
    mualimId: 2,
    grade: "vrlo-dobar",
    finalScore: 87,
    certificateIssued: true,
    classId: 3,
    oblastNaziv: "Akida",
  },
  // Eldin Spahić - Razred D
  {
    id: 9,
    studentId: 11,
    subjectId: 1, // Akida
    stepen: 3,
    completedAt: "2025-10-05T10:00:00",
    mualimId: 2,
    grade: "odlican",
    finalScore: 98,
    certificateIssued: true,
    classId: 4,
    oblastNaziv: "Akida",
  },
  {
    id: 10,
    studentId: 11,
    subjectId: 2, // Fikh
    stepen: 3,
    completedAt: "2025-10-08T10:00:00",
    mualimId: 2,
    grade: "odlican",
    finalScore: 97,
    certificateIssued: true,
    classId: 4,
    oblastNaziv: "Fikh",
  },
];

