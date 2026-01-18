/**
 * TypeScript tipovi za mobile aplikaciju
 *
 * Re-exporta tipove iz @mekteb/shared paketa i
 * definise mobile-specific tipove
 */

// ============================================
// Re-export from @mekteb/shared
// ============================================

// User types
export type {
  Student,
  Mualim,
  Parent,
  Admin,
  StudentNote,
} from "@mekteb/shared";

// Lesson types
export type { Lesson, LessonCompletion } from "@mekteb/shared";

// Message types
export type { Message } from "@mekteb/shared";

// Progress types
export type {
  Stepen1Progress,
  Stepen2Progress,
  Stepen3Progress,
  Stepen4Progress,
  StudentProgressByStepen,
} from "@mekteb/shared";

// Organization types
export type { Organization, OrganizationMember } from "@mekteb/shared";

// ============================================
// Mobile-specific Types
// ============================================

/**
 * User role za mobile app
 */
export type UserRole = "DIJETE" | "RODITELJ";

/**
 * Login credentials
 */
export interface LoginCredentials {
  email: string;
  password: string;
  organizationId: string;
}

/**
 * Login response from API
 */
export interface LoginResponse {
  success: boolean;
  token: string;
  user: {
    id: number;
    email: string;
    firstName: string;
    lastName: string;
    role: UserRole;
    profileImage?: string;
  };
  organizationId: string;
}

/**
 * API Error response
 */
export interface ApiErrorResponse {
  error: string;
  message?: string;
  statusCode?: number;
}

/**
 * Dijete (Child) profile data
 */
export interface DijeteProfil {
  id: string;
  firstName: string;
  lastName: string;
  dateOfBirth?: string;
  city?: string;
  profileImage?: string;
  currentStepen: number;
  stepen?: 1 | 2 | 3 | 4 | 5;
  progress: {
    totalLessons: number;
    completedLessons: number;
    percentage: number;
  };
  badges: unknown[];
  completedLessons?: number;
  totalLessons?: number;
  lastActivity?: string;
  mualim?: {
    id: string;
    firstName: string;
    lastName: string;
  };
  parent?: {
    id: string;
    firstName: string;
    lastName: string;
  };
}

/**
 * Roditelj (Parent) profile data
 */
export interface RoditeljProfil {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  profileImage?: string;
  childrenCount: number;
}

/**
 * Child summary for parent view
 */
export interface ChildSummary {
  id: number;
  firstName: string;
  lastName: string;
  profileImage?: string;
  stepen: 1 | 2 | 3 | 4 | 5;
  progressPercentage: number;
  lastActivity?: string;
  mualimName: string;
  razredName?: string;
}

/**
 * Lesson for mobile display
 * Note: API returns 'completed' instead of 'isCompleted'
 */
export interface MobileLesson {
  id: string;
  title: string;
  stepen: number;
  orderIndex: number;
  completed: boolean;
  completedAt?: string;
}

/**
 * Quiz question
 */
export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation?: string;
}

/**
 * Quiz result
 */
export interface QuizResult {
  quizId: string;
  score: number;
  totalQuestions: number;
  correctAnswers: number;
  completedAt: string;
}

/**
 * Detailed question result from quiz submit
 */
export interface QuizQuestionResult {
  questionId: string;
  questionText: string;
  options: string[];
  selectedAnswer: number;
  correctAnswer: number;
  isCorrect: boolean;
  pointsEarned: number;
  maxPoints: number;
}

/**
 * Detailed quiz submit response
 */
export interface QuizSubmitResult {
  totalScore: number;
  maxScore: number;
  percentage: number;
  correctCount: number;
  totalQuestions: number;
  questions: QuizQuestionResult[];
}

/**
 * Notification for mobile
 */
export interface MobileNotification {
  id: string;
  type: "message" | "progress" | "attendance" | "announcement";
  title: string;
  body: string;
  read: boolean;
  createdAt: string;
  data?: Record<string, unknown>;
}

/**
 * Attendance record for parent view
 */
export interface AttendanceRecord {
  id: string;
  childId: number;
  date: string;
  status: "present" | "absent" | "excused" | "late";
  note?: string;
}

/**
 * Absence report
 * Usklađeno sa Prisma schema - koristi NAJAVLJENO/EVIDENTIRANO
 */
export interface AbsenceReport {
  id: string;
  childId: number;
  startDate: string;
  endDate: string;
  reason: string;
  status: OdsustvoStatus;
  createdAt: string;
}

/**
 * Message for mobile display
 */
export interface MobileMessage {
  id: number;
  subject: string;
  content: string;
  senderName: string;
  senderImage?: string;
  read: boolean;
  createdAt: string;
  childName?: string;
}

/**
 * Navigation params
 */
export interface LessonDetailParams {
  lessonId: string;
}

export interface ChildDetailParams {
  childId: number;
}

export interface MessageDetailParams {
  messageId: number;
}

/**
 * Form states
 */
export interface LoginFormState {
  email: string;
  password: string;
  organizationId: string;
  isLoading: boolean;
  error: string | null;
}

export interface AbsenceFormState {
  childId: number;
  startDate: Date;
  endDate: Date;
  reason: string;
  isLoading: boolean;
  error: string | null;
}

/**
 * Cache wrapper type
 */
export interface CachedData<T> {
  data: T;
  timestamp: number;
  expiresAt: number;
}

/**
 * Pagination params
 */
export interface PaginationParams {
  page: number;
  limit: number;
}

/**
 * Paginated response
 */
export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  hasMore: boolean;
}

// ============================================
// RODITELJ (Parent) Types
// ============================================

/**
 * Odsustvo (Absence) status
 * Usklađeno sa Prisma schema i web aplikacijom
 */
export type OdsustvoStatus = "NAJAVLJENO" | "EVIDENTIRANO";

/**
 * Odsustvo record for parent view
 */
export interface Odsustvo {
  id: number;
  childId: number;
  childName: string;
  startDate: string;
  endDate: string;
  reason: string;
  status: OdsustvoStatus;
  createdAt: string;
  reviewedBy?: string;
  reviewedAt?: string;
  reviewNote?: string;
}

/**
 * Create odsustvo input
 */
export interface CreateOdsustvoInput {
  childId: number;
  startDate: string;
  endDate: string;
  reason: string;
}

/**
 * Child details for parent view
 */
export interface ChildDetails extends ChildSummary {
  dateOfBirth?: string;
  city?: string;
  progress: Record<string, boolean>;
  badges: string[];
  completedLessons: number;
  totalLessons: number;
  quizResults: QuizResult[];
  notes: ChildNote[];
}

/**
 * Child note from mualim
 */
export interface ChildNote {
  id: number;
  content: string;
  mualimName: string;
  createdAt: string;
}

/**
 * Mualim info for messaging
 */
export interface MualimInfo {
  id: number;
  firstName: string;
  lastName: string;
  email?: string;
  profileImage?: string;
}

/**
 * Create message input
 */
export interface CreateMessageInput {
  recipientId: number;
  subject: string;
  body: string;
  childId?: number;
}

/**
 * Parent profile response
 */
export interface ParentProfileResponse {
  success: boolean;
  data: RoditeljProfil;
}

/**
 * Parent children response
 */
export interface ParentChildrenResponse {
  success: boolean;
  data: ChildSummary[];
}

/**
 * Child details response
 */
export interface ChildDetailsResponse {
  success: boolean;
  data: ChildDetails;
}

/**
 * Odsustva response
 * Usklađeno sa Prisma schema - koristi NAJAVLJENO/EVIDENTIRANO
 */
export interface OdsustvaResponse {
  success: boolean;
  data: Odsustvo[];
  najavljeno: number;
  evidentirano: number;
}

/**
 * Create odsustvo response
 */
export interface CreateOdsustvoResponse {
  success: boolean;
  data: Odsustvo;
}

/**
 * Mualimi response
 */
export interface MualimiResponse {
  success: boolean;
  data: MualimInfo[];
}
