/**
 * Mock data za sesije časova
 */

import type { ClassSession } from '../types/session';

/**
 * Mock lista svih sesija časova
 * Ova lista se koristi za čuvanje podataka o časovima u memoriji
 */
export const sessions: ClassSession[] = [
  // Primjer jedne završene sesije za testiranje
  {
    id: 'session_1',
    razredId: 'razred_1',
    mualimId: 'mualim_1',
    status: 'completed',
    startTime: new Date('2025-01-08T09:00:00'),
    endTime: new Date('2025-01-08T10:30:00'),
    attendance: [
      { studentId: 'ucenik_1', present: true },
      { studentId: 'ucenik_2', present: true },
      { studentId: 'ucenik_3', present: false },
    ],
    topics: ['Uvod u teuhid', 'Šta znači La ilahe illallah'],
    notes: 'Učenici su bili aktivni i zainteresovani. Potrebno je ponoviti lekciju sa učenikom koji nije bio prisutan.',
    grades: [
      { studentId: 'ucenik_1', grade: 5, comment: 'Odličan odgovor na pitanja' },
      { studentId: 'ucenik_2', grade: 4, comment: 'Dobro učestvovanje' },
    ],
    createdAt: new Date('2025-01-08T09:00:00'),
    updatedAt: new Date('2025-01-08T10:30:00'),
  },
];
