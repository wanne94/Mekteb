// Lesson types - nova struktura bez predmeta

export interface Lesson {
  id: string;
  stepen: number; // 1, 2, 3, ili 4
  title: string;
  orderIndex: number;
  createdAt?: string;
}

export interface LessonCompletion {
  id: string;
  studentId: string;
  lessonId: string;
  completedAt: string;
  mualimId: string;
  razredId?: string;
  notes?: string;
  lesson?: Lesson;
}

// Nazivi stepena
export const STEPEN_NAMES: Record<number, string> = {
  1: 'I stepen - Osnove',
  2: 'II stepen - Sufara',
  3: 'III stepen - Kur\'an',
  4: 'IV stepen - Tedžvid',
};

// Broj lekcija po stepenu
export const LESSONS_COUNT_BY_STEPEN: Record<number, number> = {
  1: 23,
  2: 28,
  3: 50,
  4: 14,
};
