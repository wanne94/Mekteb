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

interface SubmitQuizResponse {
  success: boolean;
  data: {
    score: number;
    totalQuestions: number;
    correctAnswers: number;
    passed: boolean;
  };
}

/**
 * Submit Answer Type
 */
export interface QuizAnswer {
  questionId: string;
  answer: string | number;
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
      const response = await api.get<QuizzesResponse>(
        "/mobile/dijete/quiz",
        params
      );
      return response.data;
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
        `/mobile/dijete/quiz/${id}`
      );
      return response.data;
    },
    enabled: !!id,
  });
};

/**
 * Hook to start a quiz (marks it as IN_PROGRESS)
 */
export const useStartQuiz = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (quizId: string) => {
      const response = await api.post<{ success: boolean }>(
        `/mobile/dijete/quiz/${quizId}/start`
      );
      return response;
    },
    onSuccess: (_, quizId) => {
      queryClient.invalidateQueries({ queryKey: ["quizzes"] });
      queryClient.invalidateQueries({ queryKey: ["quiz", quizId] });
    },
  });
};

/**
 * Hook to submit quiz answers
 */
export const useSubmitQuiz = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      quizId,
      answers,
    }: {
      quizId: string;
      answers: QuizAnswer[];
    }) => {
      const response = await api.post<SubmitQuizResponse>(
        `/mobile/dijete/quiz/${quizId}/submit`,
        { answers }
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
 */
export const useSaveQuizProgress = () => {
  return useMutation({
    mutationFn: async ({
      quizId,
      answers,
      currentQuestion,
    }: {
      quizId: string;
      answers: QuizAnswer[];
      currentQuestion: number;
    }) => {
      const response = await api.post<{ success: boolean }>(
        `/mobile/dijete/quiz/${quizId}/save`,
        { answers, currentQuestion }
      );
      return response;
    },
  });
};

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
