import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "@/lib/api/client";

/**
 * Quiz Status Type
 */
export type QuizStatus = "PENDING" | "IN_PROGRESS" | "COMPLETED";

/**
 * Quiz Question Type
 */
export interface QuizQuestion {
  id: string;
  question: string;
  type: "MULTIPLE_CHOICE" | "TEXT";
  options?: string[];
  correctAnswer?: number;
}

/**
 * Quiz Type for list view
 */
export interface Quiz {
  id: string;
  title: string;
  description?: string;
  questionsCount: number;
  status: QuizStatus;
  score?: number;
  deadline?: string;
  completedAt?: string;
  stepen: number;
}

/**
 * Quiz Detail Type
 */
export interface QuizDetail extends Quiz {
  questions: QuizQuestion[];
  timeLimit?: number; // in minutes
}

/**
 * API Response types
 */
interface QuizzesResponse {
  success: boolean;
  data: Quiz[];
}

interface QuizDetailResponse {
  success: boolean;
  data: QuizDetail;
}

/**
 * Question result from quiz submit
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

interface SubmitQuizResponse {
  success: boolean;
  message: string;
  attemptId: string;
  results: {
    totalScore: number;
    maxScore: number;
    percentage: number;
    correctCount: number;
    totalQuestions: number;
    questions: QuizQuestionResult[];
  };
  completedAt: string;
}

/**
 * Submit Answer Type
 */
export interface QuizAnswer {
  questionId: string;
  answer: string | number;
}

/**
 * API Response type for quizzes list - matches /mobile/quizzes endpoint
 */
interface QuizzesApiResponse {
  quizzes: Quiz[];
  meta: {
    total: number;
    completed: number;
    pending: number;
    inProgress: number;
  };
}

/**
 * Hook to fetch all quizzes
 * @param status - Optional status filter
 */
export const useQuizzes = (status?: QuizStatus) => {
  return useQuery({
    queryKey: ["quizzes", status],
    queryFn: async () => {
      const params = status ? { status } : undefined;
      const response = await api.get<QuizzesApiResponse>(
        "/mobile/quizzes",
        params
      );
      return response; // returns { quizzes, meta }
    },
  });
};

/**
 * Hook to fetch a single quiz by ID
 * @param id - Quiz ID
 */
export const useQuiz = (id: string) => {
  return useQuery({
    queryKey: ["quiz", id],
    queryFn: async () => {
      const response = await api.get<QuizDetailResponse>(
        `/mobile/quizzes/${id}`
      );
      return response;
    },
    enabled: !!id,
  });
};

/**
 * Hook to start a quiz (marks it as IN_PROGRESS)
 * NOTE: Temporarily disabled - endpoint /mobile/quizzes/:id/start does not exist
 */
// export const useStartQuiz = () => {
//   const queryClient = useQueryClient();
//
//   return useMutation({
//     mutationFn: async (quizId: string) => {
//       const response = await api.post<{ success: boolean }>(
//         `/mobile/quizzes/${quizId}/start`
//       );
//       return response;
//     },
//     onSuccess: (_, quizId) => {
//       queryClient.invalidateQueries({ queryKey: ["quizzes"] });
//       queryClient.invalidateQueries({ queryKey: ["quiz", quizId] });
//     },
//   });
// };

/**
 * Hook to submit quiz answers
 */
export const useSubmitQuiz = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      quizId,
      attemptId,
      answers,
    }: {
      quizId: string;
      attemptId: string;
      answers: QuizAnswer[];
    }) => {
      const response = await api.post<SubmitQuizResponse>(
        `/mobile/quizzes/${quizId}/submit`,
        { attemptId, answers }
      );
      return response;
    },
    onSuccess: (_, { quizId }) => {
      // Invalidate relevant queries
      queryClient.invalidateQueries({ queryKey: ["quizzes"] });
      queryClient.invalidateQueries({ queryKey: ["quiz", quizId] });
      queryClient.invalidateQueries({ queryKey: ["student", "activity"] });
    },
  });
};

/**
 * Hook to save quiz progress (for resuming later)
 * NOTE: Temporarily disabled - endpoint /mobile/quizzes/:id/save does not exist
 */
// export const useSaveQuizProgress = () => {
//   return useMutation({
//     mutationFn: async ({
//       quizId,
//       answers,
//       currentQuestion,
//     }: {
//       quizId: string;
//       answers: QuizAnswer[];
//       currentQuestion: number;
//     }) => {
//       const response = await api.post<{ success: boolean }>(
//         `/mobile/quizzes/${quizId}/save`,
//         { answers, currentQuestion }
//       );
//       return response;
//     },
//   });
// };

/**
 * Leaderboard entry type
 */
export interface LeaderboardEntry {
  rank: number;
  studentId: string;
  studentName: string;
  totalScore: number;
  maxScore: number;
  percentage: number;
  completedAt: string;
  isCurrentUser: boolean;
}

/**
 * Leaderboard response type
 */
export interface QuizLeaderboardResponse {
  quizId: string;
  quizTitle: string;
  maxPossibleScore: number;
  totalParticipants: number;
  currentUserRank: number | null;
  leaderboard: LeaderboardEntry[];
}

/**
 * Hook to fetch quiz leaderboard
 * @param quizId - Quiz ID
 */
export const useQuizLeaderboard = (quizId: string | undefined) => {
  return useQuery({
    queryKey: ["quiz", quizId, "leaderboard"],
    queryFn: async () => {
      const response = await api.get<QuizLeaderboardResponse>(
        `/mobile/quizzes/${quizId}/leaderboard`
      );
      return response;
    },
    enabled: !!quizId,
  });
};
