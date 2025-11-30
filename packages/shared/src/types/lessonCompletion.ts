// Lesson Completion types

export interface LessonCompletion {
  id: string;
  sessionId: string;
  studentId: number;
  subjectId: number;
  lessonId: number;
  passed: boolean;           // true = položio, false = nije položio
  completedAt: string;
  completedBy: string;       // user_id mualima
  notes?: string;
}
