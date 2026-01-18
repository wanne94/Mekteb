/**
 * React Query Hooks Index
 *
 * Exports all custom hooks for data fetching
 */

// Student hooks
export {
  useStudent,
  // useStudentProgress, // Temporarily disabled - endpoint doesn't exist
  // useRecentActivity, // Temporarily disabled - endpoint doesn't exist
  useUpdateStudentProfile,
} from "./useStudent";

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
  // useStartQuiz, // Temporarily disabled - endpoint doesn't exist
  useSubmitQuiz,
  // useSaveQuizProgress, // Temporarily disabled - endpoint doesn't exist
  useQuizLeaderboard,
} from "./useQuizzes";

// Messages hooks (DIJETE)
export {
  useMessages,
  useMessage,
  useUnreadMessagesCount,
  useMarkMessageRead,
  // useMarkAllMessagesRead, // Temporarily disabled - endpoint doesn't exist
  // useDeleteMessage, // Temporarily disabled - endpoint doesn't exist
  useSendStudentMessage,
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
  useUpdateParentProfile,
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

// Mualim hooks
export { useMualim, useMyMualim } from "./useMualim";

// Razred hooks
export { useRazred, useDrugoviCount } from "./useRazred";
export type {
  RazredInfo,
  RazredMualim,
  Drug,
  RazredResponse,
} from "./useRazred";

// Student Notes hooks
export {
  useStudentNotes,
  useUnreadNotesCount,
  useMarkNoteAsRead,
  getNoteIcon,
  getNoteIconColor,
  getNoteCategoryLabel,
} from "./useStudentNotes";
export type { NoteCategory, StudentNoteItem } from "./useStudentNotes";

// Re-export types
export type {
  QuizStatus,
  QuizQuestion,
  Quiz,
  QuizDetail,
  QuizAnswer,
  QuizQuestionResult,
  LeaderboardEntry,
  QuizLeaderboardResponse,
} from "./useQuizzes";
export type { MualimProfile } from "./useMualim";
