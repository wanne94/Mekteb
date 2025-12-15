/**
 * useQuizzes Hook
 *
 * Custom hook za upravljanje kvizovima
 */

'use client';

import { useState, useCallback, useEffect } from 'react';
import { apiClient, ApiError } from '../lib/api/client';
import type {
  Quiz,
  QuizQuestion,
  QuizAttempt,
  QuizAnswer,
  QuestionType,
} from '../lib/generated/prisma';

// =============================================================================
// TIPOVI
// =============================================================================

export interface QuizWithDetails extends Quiz {
  questions: QuizQuestion[];
  mualim: {
    id: string;
    firstName: string;
    lastName: string;
  };
  razred: {
    id: string;
    naziv: string;
    stepen: number;
  };
  _count: {
    attempts: number;
  };
  attempts?: Array<{
    id: string;
    status: string;
    totalScore: number;
    maxScore: number;
  }>;
}

export interface CreateQuizInput {
  organizationId: string;
  mualimId: string;
  razredId: string;
  title: string;
  description?: string;
  timePerQuestion?: number;
  maxAttempts?: number;
  questions: CreateQuestionInput[];
}

export interface CreateQuestionInput {
  questionText: string;
  type?: QuestionType;
  options: string[];
  correctAnswer: number;
  points?: number;
}

export interface LeaderboardEntry {
  studentId: string;
  studentName: string;
  totalScore: number;
  maxScore: number;
  percentage: number;
  rank: number;
  completedAt: string;
}

export interface AttemptWithDetails extends QuizAttempt {
  quiz: QuizWithDetails;
  answers: Array<
    QuizAnswer & {
      question: QuizQuestion;
    }
  >;
  student?: {
    id: string;
    firstName: string;
    lastName: string;
  };
}

export interface UseQuizzesOptions {
  organizationId?: string;
  razredId?: string;
  mualimId?: string;
  studentId?: string;
  autoFetch?: boolean;
}

export interface UseQuizzesReturn {
  quizzes: QuizWithDetails[];
  loading: boolean;
  error: string | null;

  // CRUD
  fetchQuizzes: () => Promise<void>;
  createQuiz: (data: CreateQuizInput) => Promise<Quiz | null>;
  updateQuiz: (
    id: string,
    data: Partial<Quiz>
  ) => Promise<Quiz | null>;
  deleteQuiz: (id: string) => Promise<boolean>;

  // Attempts
  startAttempt: (quizId: string) => Promise<AttemptWithDetails | null>;
  submitAnswer: (
    attemptId: string,
    questionId: string,
    selectedAnswer: number
  ) => Promise<QuizAnswer | null>;
  completeAttempt: (attemptId: string) => Promise<AttemptWithDetails | null>;
  getAttempt: (attemptId: string) => Promise<AttemptWithDetails | null>;

  // Leaderboard
  getLeaderboard: (quizId: string) => Promise<LeaderboardEntry[]>;

  refresh: () => Promise<void>;
}

// =============================================================================
// HOOK IMPLEMENTACIJA
// =============================================================================

export function useQuizzes(options: UseQuizzesOptions): UseQuizzesReturn {
  const [quizzes, setQuizzes] = useState<QuizWithDetails[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const { organizationId, razredId, mualimId, studentId, autoFetch = true } = options;

  /**
   * Fetch quizzes from API
   */
  const fetchQuizzes = useCallback(async () => {
    if (!organizationId) {
      setError('organizationId is required');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const params: Record<string, string> = { organizationId };
      if (razredId) params.razredId = razredId;
      if (mualimId) params.mualimId = mualimId;
      if (studentId) params.studentId = studentId;

      const data = await apiClient.get<QuizWithDetails[]>('/quizzes', params);
      setQuizzes(data);
    } catch (err) {
      const errorMessage =
        err instanceof ApiError ? err.message : 'Failed to fetch quizzes';
      setError(errorMessage);
      console.error('Error fetching quizzes:', err);
    } finally {
      setLoading(false);
    }
  }, [organizationId, razredId, mualimId, studentId]);

  /**
   * Create new quiz
   */
  const createQuiz = useCallback(
    async (data: CreateQuizInput): Promise<Quiz | null> => {
      setLoading(true);
      setError(null);

      try {
        const newQuiz = await apiClient.post<QuizWithDetails>('/quizzes', data);
        setQuizzes((prev) => [newQuiz, ...prev]);
        return newQuiz;
      } catch (err) {
        const errorMessage =
          err instanceof ApiError ? err.message : 'Failed to create quiz';
        setError(errorMessage);
        console.error('Error creating quiz:', err);
        return null;
      } finally {
        setLoading(false);
      }
    },
    []
  );

  /**
   * Update quiz
   */
  const updateQuiz = useCallback(
    async (
      id: string,
      data: Partial<Quiz>
    ): Promise<Quiz | null> => {
      if (!organizationId) return null;

      setLoading(true);
      setError(null);

      try {
        const updated = await apiClient.put<Quiz>(`/quizzes/${id}`, {
          ...data,
          organizationId,
        });
        setQuizzes((prev) =>
          prev.map((q) => (q.id === id ? { ...q, ...updated } : q))
        );
        return updated;
      } catch (err) {
        const errorMessage =
          err instanceof ApiError ? err.message : 'Failed to update quiz';
        setError(errorMessage);
        console.error('Error updating quiz:', err);
        return null;
      } finally {
        setLoading(false);
      }
    },
    [organizationId]
  );

  /**
   * Delete quiz
   */
  const deleteQuiz = useCallback(
    async (id: string): Promise<boolean> => {
      if (!organizationId) return false;

      setLoading(true);
      setError(null);

      try {
        await apiClient.delete(`/quizzes/${id}?organizationId=${organizationId}`);
        setQuizzes((prev) => prev.filter((q) => q.id !== id));
        return true;
      } catch (err) {
        const errorMessage =
          err instanceof ApiError ? err.message : 'Failed to delete quiz';
        setError(errorMessage);
        console.error('Error deleting quiz:', err);
        return false;
      } finally {
        setLoading(false);
      }
    },
    [organizationId]
  );

  /**
   * Start a new attempt
   */
  const startAttempt = useCallback(
    async (quizId: string): Promise<AttemptWithDetails | null> => {
      if (!organizationId || !studentId) return null;

      setLoading(true);
      setError(null);

      try {
        const attempt = await apiClient.post<AttemptWithDetails>(
          `/quizzes/${quizId}/attempts`,
          { studentId, organizationId }
        );
        return attempt;
      } catch (err) {
        const errorMessage =
          err instanceof ApiError ? err.message : 'Failed to start attempt';
        setError(errorMessage);
        console.error('Error starting attempt:', err);
        return null;
      } finally {
        setLoading(false);
      }
    },
    [organizationId, studentId]
  );

  /**
   * Submit answer
   */
  const submitAnswer = useCallback(
    async (
      attemptId: string,
      questionId: string,
      selectedAnswer: number
    ): Promise<QuizAnswer | null> => {
      try {
        const answer = await apiClient.post<QuizAnswer>(
          `/quiz-attempts/${attemptId}/answer`,
          { questionId, selectedAnswer }
        );
        return answer;
      } catch (err) {
        const errorMessage =
          err instanceof ApiError ? err.message : 'Failed to submit answer';
        setError(errorMessage);
        console.error('Error submitting answer:', err);
        return null;
      }
    },
    []
  );

  /**
   * Complete attempt
   */
  const completeAttempt = useCallback(
    async (attemptId: string): Promise<AttemptWithDetails | null> => {
      setLoading(true);
      setError(null);

      try {
        const attempt = await apiClient.put<AttemptWithDetails>(
          `/quiz-attempts/${attemptId}`,
          {}
        );
        return attempt;
      } catch (err) {
        const errorMessage =
          err instanceof ApiError ? err.message : 'Failed to complete attempt';
        setError(errorMessage);
        console.error('Error completing attempt:', err);
        return null;
      } finally {
        setLoading(false);
      }
    },
    []
  );

  /**
   * Get attempt details
   */
  const getAttempt = useCallback(
    async (attemptId: string): Promise<AttemptWithDetails | null> => {
      try {
        const attempt = await apiClient.get<AttemptWithDetails>(
          `/quiz-attempts/${attemptId}`
        );
        return attempt;
      } catch (err) {
        const errorMessage =
          err instanceof ApiError ? err.message : 'Failed to fetch attempt';
        setError(errorMessage);
        console.error('Error fetching attempt:', err);
        return null;
      }
    },
    []
  );

  /**
   * Get leaderboard
   */
  const getLeaderboard = useCallback(
    async (quizId: string): Promise<LeaderboardEntry[]> => {
      try {
        const leaderboard = await apiClient.get<LeaderboardEntry[]>(
          `/quizzes/${quizId}/leaderboard`
        );
        return leaderboard;
      } catch (err) {
        const errorMessage =
          err instanceof ApiError ? err.message : 'Failed to fetch leaderboard';
        setError(errorMessage);
        console.error('Error fetching leaderboard:', err);
        return [];
      }
    },
    []
  );

  /**
   * Refresh quizzes
   */
  const refresh = useCallback(async () => {
    await fetchQuizzes();
  }, [fetchQuizzes]);

  /**
   * Auto-fetch on mount if enabled
   */
  useEffect(() => {
    if (autoFetch && organizationId) {
      fetchQuizzes();
    }
  }, [autoFetch, organizationId, fetchQuizzes]);

  return {
    quizzes,
    loading,
    error,
    fetchQuizzes,
    createQuiz,
    updateQuiz,
    deleteQuiz,
    startAttempt,
    submitAnswer,
    completeAttempt,
    getAttempt,
    getLeaderboard,
    refresh,
  };
}
