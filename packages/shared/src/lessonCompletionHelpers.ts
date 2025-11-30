import type { LessonCompletion } from './types';
import { lessonCompletions } from './data/lessonCompletions';
import { students } from './data/students';

// ==================== LESSON COMPLETION HELPER FUNCTIONS ====================

/**
 * Dobavi sve lesson completions
 */
export function getAllLessonCompletions(): LessonCompletion[] {
  return lessonCompletions;
}

/**
 * Dobavi lesson completion po ID-u
 */
export function getLessonCompletionById(id: string): LessonCompletion | undefined {
  return lessonCompletions.find((c) => c.id === id);
}

/**
 * Dobavi lesson completions za čas
 */
export function getLessonCompletionsBySessionId(
  sessionId: string
): LessonCompletion[] {
  return lessonCompletions.filter((c) => c.sessionId === sessionId);
}

/**
 * Dobavi lesson completions za učenika
 */
export function getLessonCompletionsByStudentId(
  studentId: number
): LessonCompletion[] {
  return lessonCompletions.filter((c) => c.studentId === studentId);
}

/**
 * Dobavi lesson completion za učenika i lekciju
 */
export function getLessonCompletion(
  sessionId: string,
  studentId: number,
  lessonId: number
): LessonCompletion | undefined {
  return lessonCompletions.find(
    (c) =>
      c.sessionId === sessionId &&
      c.studentId === studentId &&
      c.lessonId === lessonId
  );
}

/**
 * Kreiraj ili ažuriraj lesson completion
 */
export interface CreateLessonCompletionData {
  sessionId: string;
  studentId: number;
  subjectId: number;
  lessonId: number;
  passed: boolean;
  completedBy: string; // user_id mualima
  notes?: string;
}

export function createOrUpdateLessonCompletion(
  data: CreateLessonCompletionData
): LessonCompletion {
  // Provjeri da li već postoji completion za ovu lekciju na ovom času
  const existing = lessonCompletions.find(
    (c) =>
      c.sessionId === data.sessionId &&
      c.studentId === data.studentId &&
      c.lessonId === data.lessonId
  );

  if (existing) {
    // Ažuriraj postojeći
    existing.passed = data.passed;
    existing.completedAt = new Date().toISOString();
    existing.completedBy = data.completedBy;
    if (data.notes !== undefined) {
      existing.notes = data.notes;
    }
    return existing;
  } else {
    // Kreiraj novi
    const newId = `completion_${lessonCompletions.length + 1}`;
    const newCompletion: LessonCompletion = {
      id: newId,
      sessionId: data.sessionId,
      studentId: data.studentId,
      subjectId: data.subjectId,
      lessonId: data.lessonId,
      passed: data.passed,
      completedAt: new Date().toISOString(),
      completedBy: data.completedBy,
      notes: data.notes,
    };
    lessonCompletions.push(newCompletion);
    return newCompletion;
  }
}

/**
 * Batch creation - kreiraj više completions odjednom
 */
export function createBatchLessonCompletions(
  completions: CreateLessonCompletionData[]
): LessonCompletion[] {
  return completions.map((completion) =>
    createOrUpdateLessonCompletion(completion)
  );
}

/**
 * Dobavi statistiku za učenika - koliko lekcija je položio
 */
export interface LessonStats {
  total: number;
  passed: number;
  failed: number;
  passRate: number;
}

export function getStudentLessonStats(studentId: number): LessonStats {
  const completions = getLessonCompletionsByStudentId(studentId);

  const passed = completions.filter((c) => c.passed).length;
  const failed = completions.filter((c) => !c.passed).length;
  const total = completions.length;

  return {
    total,
    passed,
    failed,
    passRate: total > 0 ? (passed / total) * 100 : 0,
  };
}

/**
 * Dobavi statistiku za čas - koliko učenika je položilo koliko lekcija
 */
export interface SessionLessonStats {
  totalCompletions: number;
  totalPassed: number;
  totalFailed: number;
  averagePassRate: number;
}

export function getSessionLessonStats(sessionId: string): SessionLessonStats {
  const completions = getLessonCompletionsBySessionId(sessionId);

  const passed = completions.filter((c) => c.passed).length;
  const failed = completions.filter((c) => !c.passed).length;
  const total = completions.length;

  return {
    totalCompletions: total,
    totalPassed: passed,
    totalFailed: failed,
    averagePassRate: total > 0 ? (passed / total) * 100 : 0,
  };
}

/**
 * Ažuriraj student progress nakon što položi lekciju
 * NAPOMENA: Ova funkcija direktno modifikuje student.progress
 */
export function updateStudentProgressFromCompletion(
  completion: LessonCompletion
): void {
  const student = students.find((s) => s.id === completion.studentId);
  if (!student || !completion.passed) return;

  // Mapiranje lesson ID-eva na progress fields (ovo zavisi od stepena i predmeta)
  // Ovo bi trebalo biti dinamičnije, ali za mock data radimo jednostavno mapiranje

  // Za sada samo postavimo da je lekcija položena u progress objektu
  // Ovo bi trebalo biti bolje mapirano sa subject/lesson strukturom

  // Primjer: ako je stepen 1 i subject 4 (Kur'an), update progress fields
  if (student.stepen === 1) {
    // Mapiranje lesson ID-eva na progress keys za stepen 1
    const lessonToProgressMap: Record<number, keyof typeof student.progress> = {
      1: 'fatiha',
      2: 'sura_ihlas',
      3: 'sura_felek',
      4: 'sura_nas',
      // ... itd
    };

    const progressKey = lessonToProgressMap[completion.lessonId];
    if (progressKey && progressKey in student.progress) {
      (student.progress as any)[progressKey] = true;
    }
  }

  // Za druge stepene bi bilo slično mapiranje
}

/**
 * Obriši lesson completion
 */
export function deleteLessonCompletion(id: string): boolean {
  const index = lessonCompletions.findIndex((c) => c.id === id);
  if (index === -1) return false;

  lessonCompletions.splice(index, 1);
  return true;
}
