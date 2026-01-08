/**
 * React Query Hooks Index
 *
 * Exports all custom hooks for data fetching
 */

// Student hooks
export { useStudent, useStudentProgress, useRecentActivity } from "./useStudent";

// Lessons hooks
export {
  useLessons,
  useLesson,
  useMarkLessonComplete,
  useLessonsGroupedByStepen,
} from "./useLessons";

// Quizzes hooks
export {
  useQuizzes,
  useQuiz,
  useStartQuiz,
  useSubmitQuiz,
  useSaveQuizProgress,
} from "./useQuizzes";

// Messages hooks (DIJETE)
export {
  useMessages,
  useMessage,
  useUnreadMessagesCount,
  useMarkMessageRead,
  useMarkAllMessagesRead,
  useDeleteMessage,
} from "./useMessages";

// Parent hooks
export {
  useParent,
  useParentChildren,
  useChildDetails,
  useMualimi,
  useChildLessons,
  useChildQuizzes,
  useChildNotes,
} from "./useParent";

// Odsustva hooks
export {
  useOdsustva,
  useOdsustvo,
  useCreateOdsustvo,
  useDeleteOdsustvo,
  useOdsustvaStats,
} from "./useOdsustva";

// Parent Messages hooks
export {
  useParentMessages,
  useParentMessage,
  useMarkParentMessageRead,
  useSendMessage,
  useParentUnreadMessagesCount,
} from "./useParentMessages";

// Re-export types
export type { QuizStatus, QuizQuestion, Quiz, QuizDetail, QuizAnswer } from "./useQuizzes";
