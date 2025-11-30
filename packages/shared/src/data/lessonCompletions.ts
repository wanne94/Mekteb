import type { LessonCompletion } from '../types';

// ==================== LESSON COMPLETIONS ====================

export const lessonCompletions: LessonCompletion[] = [
  // Session 1 - Ahmed (student 1) - Subject 4 (Kur'an) lekcije
  {
    id: 'completion_1',
    sessionId: 'session_1',
    studentId: 1,
    subjectId: 4,
    lessonId: 1, // Fatiha
    passed: true,
    completedAt: '2025-10-26T10:30:00',
    completedBy: 'user_1',
    notes: 'Savršeno naučio Fatihu',
  },
  {
    id: 'completion_2',
    sessionId: 'session_1',
    studentId: 1,
    subjectId: 4,
    lessonId: 2, // Sura Ihlas
    passed: true,
    completedAt: '2025-10-26T11:00:00',
    completedBy: 'user_1',
  },

  // Session 1 - Tarik (student 2)
  {
    id: 'completion_3',
    sessionId: 'session_1',
    studentId: 2,
    subjectId: 4,
    lessonId: 1,
    passed: false,
    completedAt: '2025-10-26T10:45:00',
    completedBy: 'user_1',
    notes: 'Treba još vježbe',
  },

  // Session 1 - Emir (student 3)
  {
    id: 'completion_4',
    sessionId: 'session_1',
    studentId: 3,
    subjectId: 1, // Teuhid
    lessonId: 1,
    passed: true,
    completedAt: '2025-10-26T11:30:00',
    completedBy: 'user_1',
  },

  // Session 2 - Subject 5 (Sufara)
  {
    id: 'completion_5',
    sessionId: 'session_2',
    studentId: 4,
    subjectId: 5,
    lessonId: 1, // Harf Elif
    passed: true,
    completedAt: '2025-10-26T14:00:00',
    completedBy: 'user_1',
  },
  {
    id: 'completion_6',
    sessionId: 'session_2',
    studentId: 6,
    subjectId: 5,
    lessonId: 2, // Harf Ba
    passed: true,
    completedAt: '2025-10-26T14:30:00',
    completedBy: 'user_1',
  },
  {
    id: 'completion_7',
    sessionId: 'session_2',
    studentId: 7,
    subjectId: 5,
    lessonId: 1,
    passed: false,
    completedAt: '2025-10-26T14:15:00',
    completedBy: 'user_1',
    notes: 'Potrebno ponavljanje',
  },
];
