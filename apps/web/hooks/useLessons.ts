/**
 * useLessons Hook
 *
 * Custom hook za upravljanje lekcijama
 */

'use client';

import { useState, useCallback, useEffect } from 'react';
import { apiClient, ApiError } from '../lib/api/client';
import type { Lesson, LessonCompletion } from '../lib/generated/prisma';

export interface UseLessonsOptions {
  autoFetch?: boolean;
  stepen?: number;
}

export interface UseLessonsReturn {
  lessons: Lesson[];
  loading: boolean;
  error: string | null;
  fetchLessons: (stepen?: number) => Promise<void>;
  getLessonById: (id: string) => Promise<Lesson | null>;
  getLessonsByStepen: (stepen: number) => Lesson[];
  refresh: () => Promise<void>;
}

/**
 * Hook za upravljanje lekcijama
 */
export function useLessons(options: UseLessonsOptions = {}): UseLessonsReturn {
  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const { autoFetch = true, stepen } = options;

  /**
   * Fetch lessons from API
   */
  const fetchLessons = useCallback(async (filterStepen?: number) => {
    setLoading(true);
    setError(null);

    try {
      const params = filterStepen ? `?stepen=${filterStepen}` : '';
      const data = await apiClient.get<Lesson[]>(`/lessons${params}`);
      setLessons(data);
    } catch (err) {
      const errorMessage = err instanceof ApiError ? err.message : 'Failed to fetch lessons';
      setError(errorMessage);
      console.error('Error fetching lessons:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  /**
   * Get lesson by ID
   */
  const getLessonById = useCallback(async (id: string): Promise<Lesson | null> => {
    setError(null);

    try {
      const lesson = await apiClient.get<Lesson>(`/lessons/${id}`);
      return lesson;
    } catch (err) {
      const errorMessage = err instanceof ApiError ? err.message : 'Failed to fetch lesson';
      setError(errorMessage);
      console.error('Error fetching lesson:', err);
      return null;
    }
  }, []);

  /**
   * Get lessons by stepen from cached data
   */
  const getLessonsByStepen = useCallback(
    (filterStepen: number): Lesson[] => {
      return lessons.filter((l) => l.stepen === filterStepen);
    },
    [lessons]
  );

  /**
   * Refresh lessons
   */
  const refresh = useCallback(async () => {
    await fetchLessons(stepen);
  }, [fetchLessons, stepen]);

  /**
   * Auto-fetch on mount if enabled
   */
  useEffect(() => {
    if (autoFetch) {
      fetchLessons(stepen);
    }
  }, [autoFetch, fetchLessons, stepen]);

  return {
    lessons,
    loading,
    error,
    fetchLessons,
    getLessonById,
    getLessonsByStepen,
    refresh,
  };
}

// =============================================================================
// Lesson Completions Hook
// =============================================================================

export interface UseLessonCompletionsOptions {
  autoFetch?: boolean;
  studentId?: string;
  organizationId?: string;
  stepen?: number;
}

export interface CreateLessonCompletionInput {
  studentId: string;
  lessonId: string;
  mualimId: string;
  razredId?: string;
  notes?: string;
}

export interface UseLessonCompletionsReturn {
  completions: LessonCompletion[];
  loading: boolean;
  error: string | null;
  fetchCompletions: () => Promise<void>;
  createCompletion: (data: CreateLessonCompletionInput) => Promise<LessonCompletion | null>;
  deleteCompletion: (studentId: string, lessonId: string) => Promise<boolean>;
  isLessonCompleted: (lessonId: string) => boolean;
  getCompletedLessonsCount: (stepen?: number) => number;
  refresh: () => Promise<void>;
}

/**
 * Hook za upravljanje završenim lekcijama
 */
export function useLessonCompletions(
  options: UseLessonCompletionsOptions = {}
): UseLessonCompletionsReturn {
  const [completions, setCompletions] = useState<LessonCompletion[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const { autoFetch = false, studentId, organizationId, stepen } = options;

  /**
   * Fetch completions from API
   */
  const fetchCompletions = useCallback(async () => {
    if (!studentId && !organizationId) {
      setError('Either studentId or organizationId is required');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      let params = studentId ? `studentId=${studentId}` : `organizationId=${organizationId}`;
      if (stepen) {
        params += `&stepen=${stepen}`;
      }

      const data = await apiClient.get<LessonCompletion[]>(`/completions?${params}`);
      setCompletions(data);
    } catch (err) {
      const errorMessage = err instanceof ApiError ? err.message : 'Failed to fetch completions';
      setError(errorMessage);
      console.error('Error fetching completions:', err);
    } finally {
      setLoading(false);
    }
  }, [studentId, organizationId, stepen]);

  /**
   * Create new completion
   */
  const createCompletion = useCallback(
    async (data: CreateLessonCompletionInput): Promise<LessonCompletion | null> => {
      setLoading(true);
      setError(null);

      try {
        const newCompletion = await apiClient.post<LessonCompletion>('/completions', data);
        setCompletions((prev) => [...prev, newCompletion]);
        return newCompletion;
      } catch (err) {
        const errorMessage = err instanceof ApiError ? err.message : 'Failed to create completion';
        setError(errorMessage);
        console.error('Error creating completion:', err);
        return null;
      } finally {
        setLoading(false);
      }
    },
    []
  );

  /**
   * Delete completion
   */
  const deleteCompletion = useCallback(
    async (studentId: string, lessonId: string): Promise<boolean> => {
      setLoading(true);
      setError(null);

      try {
        await apiClient.delete('/completions', { studentId, lessonId });
        setCompletions((prev) =>
          prev.filter((c) => !(c.studentId === studentId && c.lessonId === lessonId))
        );
        return true;
      } catch (err) {
        const errorMessage = err instanceof ApiError ? err.message : 'Failed to delete completion';
        setError(errorMessage);
        console.error('Error deleting completion:', err);
        return false;
      } finally {
        setLoading(false);
      }
    },
    []
  );

  /**
   * Check if lesson is completed (from cached data)
   */
  const isLessonCompleted = useCallback(
    (lessonId: string): boolean => {
      return completions.some((c) => c.lessonId === lessonId);
    },
    [completions]
  );

  /**
   * Get count of completed lessons
   */
  const getCompletedLessonsCount = useCallback(
    (filterStepen?: number): number => {
      if (filterStepen) {
        return completions.filter((c) => (c as any).lesson?.stepen === filterStepen).length;
      }
      return completions.length;
    },
    [completions]
  );

  /**
   * Refresh completions
   */
  const refresh = useCallback(async () => {
    await fetchCompletions();
  }, [fetchCompletions]);

  /**
   * Auto-fetch on mount if enabled
   */
  useEffect(() => {
    if (autoFetch && (studentId || organizationId)) {
      fetchCompletions();
    }
  }, [autoFetch, studentId, organizationId, fetchCompletions]);

  return {
    completions,
    loading,
    error,
    fetchCompletions,
    createCompletion,
    deleteCompletion,
    isLessonCompleted,
    getCompletedLessonsCount,
    refresh,
  };
}
