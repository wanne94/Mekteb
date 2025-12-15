/**
 * Central export for all custom hooks
 */

// Auth hooks
export { useAuth } from './useAuth';

// Tenant hooks
export {
  useTenant,
  useOrganizationSwitcher,
  useUserOrganizations,
  useTenantAccess,
  useOrganizationSlugFromPath,
  useSyncTenantWithUrl,
  useRoleCheck,
} from './useTenant';

// Utility hooks
export { useLocalStorage } from './useLocalStorage';

// Data hooks - Messages
export { useMessages } from './useMessages';
export type {
  UseMessagesOptions,
  UseMessagesReturn,
  CreateMessageInput,
} from './useMessages';

// Data hooks - Notes
export { useNotes } from './useNotes';
export type {
  UseNotesOptions,
  UseNotesReturn,
  CreateNoteInput,
} from './useNotes';

// Data hooks - Lessons
export { useLessons, useLessonCompletions } from './useLessons';
export type {
  UseLessonsOptions,
  UseLessonsReturn,
  UseLessonCompletionsOptions,
  UseLessonCompletionsReturn,
  CreateLessonCompletionInput,
} from './useLessons';

// Data hooks - Students
export { useStudents } from './useStudents';
export type { Student } from './useStudents';

// Data hooks - Mualims
export { useMualims } from './useMualims';
export type { Mualim } from './useMualims';

// Data hooks - Parents
export { useParents } from './useParents';
export type { Parent } from './useParents';

// Data hooks - Razredi
export { useRazredi } from './useRazredi';
export type { Razred } from './useRazredi';

// Data hooks - Organizations
export { useOrganizations } from './useOrganizations';
export type { Organization } from './useOrganizations';

// Data hooks - Users
export { useUsers } from './useUsers';
export type { User } from './useUsers';

// Data hooks - Materials
export { useMaterials } from './useMaterials';
export type { Material, MaterialType } from './useMaterials';

// Data hooks - Statistics
export { useStatistics } from './useStatistics';
export type { OrganizationStats, MualimStats, StudentStats } from './useStatistics';

// Data hooks - Odsustva
export { useOdsustva } from './useOdsustva';
export type {
  UseOdsustvaOptions,
  UseOdsustvaReturn,
  CreateOdsustvoInput,
} from './useOdsustva';

// Data hooks - Quizzes
export { useQuizzes } from './useQuizzes';
export type {
  UseQuizzesOptions,
  UseQuizzesReturn,
  CreateQuizInput,
  CreateQuestionInput,
  QuizWithDetails,
  LeaderboardEntry,
  AttemptWithDetails,
} from './useQuizzes';

// Data hooks - Holidays
export { useHolidays } from './useHolidays';
export type {
  UseHolidaysOptions,
  UseHolidaysReturn,
  CreateHolidayInput,
  UpdateHolidayInput,
} from './useHolidays';
