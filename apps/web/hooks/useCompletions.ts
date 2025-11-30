/**
 * useCompletions Hook
 *
 * Custom hook za upravljanje završenim predmetima (subject completions)
 */

'use client';

import { useState, useCallback, useEffect } from 'react';
import { apiClient, ApiError } from '../lib/api/client';
import type { SubjectCompletion, Grade } from '../lib/generated/prisma';

export interface UseCompletionsOptions {
  organizationId?: string;
  studentId?: string;
  autoFetch?: boolean;
}

export interface CreateCompletionInput {
  studentId: string;
  subjectId: string;
  stepen: number;
  completedAt?: Date;
  mualimId: string;
  grade: Grade;
  finalScore: number;
  certificateIssued?: boolean;
  notes?: string;
  classId: string;
}

export interface UseCompletionsReturn {
  completions: SubjectCompletion[];
  loading: boolean;
  error: string | null;
  fetchCompletions: () => Promise<void>;
  createCompletion: (data: CreateCompletionInput) => Promise<SubjectCompletion | null>;
  refresh: () => Promise<void>;
}

/**
 * Hook za upravljanje završenim predmetima
 */
export function useCompletions(options: UseCompletionsOptions): UseCompletionsReturn {
  const [completions, setCompletions] = useState<SubjectCompletion[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const { organizationId, studentId, autoFetch = true } = options;

  /**
   * Fetch completions from API
   */
  const fetchCompletions = useCallback(async () => {
    if (!organizationId && !studentId) {
      setError('Either organizationId or studentId is required');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const params: Record<string, string> = {};

      if (studentId) {
        params.studentId = studentId;
      } else if (organizationId) {
        params.organizationId = organizationId;
      }

      const data = await apiClient.get<SubjectCompletion[]>('/completions', params);
      setCompletions(data);
    } catch (err) {
      const errorMessage = err instanceof ApiError ? err.message : 'Failed to fetch completions';
      setError(errorMessage);
      console.error('Error fetching completions:', err);
    } finally {
      setLoading(false);
    }
  }, [organizationId, studentId]);

  /**
   * Create new completion
   */
  const createCompletion = useCallback(
    async (data: CreateCompletionInput): Promise<SubjectCompletion | null> => {
      setLoading(true);
      setError(null);

      try {
        const newCompletion = await apiClient.post<SubjectCompletion>('/completions', data);

        // Dodaj novi completion u listu
        setCompletions((prev) => [newCompletion, ...prev]);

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
   * Refresh completions
   */
  const refresh = useCallback(async () => {
    await fetchCompletions();
  }, [fetchCompletions]);

  /**
   * Auto-fetch on mount if enabled
   */
  useEffect(() => {
    if (autoFetch) {
      fetchCompletions();
    }
  }, [autoFetch, fetchCompletions]);

  return {
    completions,
    loading,
    error,
    fetchCompletions,
    createCompletion,
    refresh,
  };
}
