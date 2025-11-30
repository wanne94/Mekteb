/**
 * useOdsustva Hook
 *
 * Custom hook za upravljanje odsustvi učenika
 */

'use client';

import { useState, useCallback, useEffect } from 'react';
import { apiClient, ApiError } from '../lib/api/client';
import type { Odsustvo, OdsustvoStatus } from '../lib/generated/prisma';

export interface UseOdsustvaOptions {
  organizationId: string;
  studentId?: string;
  parentId?: string;
  datum?: string;
  datumOd?: string;
  datumDo?: string;
  status?: OdsustvoStatus;
  autoFetch?: boolean;
}

export interface CreateOdsustvoInput {
  organizationId: string;
  studentId: string;
  parentId: string;
  datum: string;
  razlog?: string;
}

export interface UseOdsustvaReturn {
  odsustva: Odsustvo[];
  loading: boolean;
  error: string | null;
  fetchOdsustva: () => Promise<void>;
  createOdsustvo: (data: CreateOdsustvoInput) => Promise<Odsustvo | null>;
  deleteOdsustvo: (odsustvoId: string) => Promise<boolean>;
  refresh: () => Promise<void>;
}

/**
 * Hook za upravljanje odsustvi učenika
 */
export function useOdsustva(options: UseOdsustvaOptions): UseOdsustvaReturn {
  const [odsustva, setOdsustva] = useState<Odsustvo[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const {
    organizationId,
    studentId,
    parentId,
    datum,
    datumOd,
    datumDo,
    status,
    autoFetch = true,
  } = options;

  /**
   * Fetch odsustva from API
   */
  const fetchOdsustva = useCallback(async () => {
    if (!organizationId) {
      setError('organizationId is required');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const params: Record<string, string> = {
        organizationId,
      };

      if (studentId) params.studentId = studentId;
      if (parentId) params.parentId = parentId;
      if (datum) params.datum = datum;
      if (datumOd) params.datumOd = datumOd;
      if (datumDo) params.datumDo = datumDo;
      if (status) params.status = status;

      const data = await apiClient.get<Odsustvo[]>('/odsustva', params);
      setOdsustva(data);
    } catch (err) {
      const errorMessage = err instanceof ApiError ? err.message : 'Greška pri dohvatanju odsustva';
      setError(errorMessage);
      console.error('Error fetching odsustva:', err);
    } finally {
      setLoading(false);
    }
  }, [organizationId, studentId, parentId, datum, datumOd, datumDo, status]);

  /**
   * Create new odsustvo (najavi odsustvo)
   */
  const createOdsustvo = useCallback(
    async (data: CreateOdsustvoInput): Promise<Odsustvo | null> => {
      setLoading(true);
      setError(null);

      try {
        const newOdsustvo = await apiClient.post<Odsustvo>('/odsustva', data);

        // Dodaj novo odsustvo u listu
        setOdsustva((prev) => [...prev, newOdsustvo].sort(
          (a, b) => new Date(a.datum).getTime() - new Date(b.datum).getTime()
        ));

        return newOdsustvo;
      } catch (err) {
        const errorMessage = err instanceof ApiError ? err.message : 'Greška pri kreiranju odsustva';
        setError(errorMessage);
        console.error('Error creating odsustvo:', err);
        return null;
      } finally {
        setLoading(false);
      }
    },
    []
  );

  /**
   * Delete/cancel odsustvo
   */
  const deleteOdsustvo = useCallback(
    async (odsustvoId: string): Promise<boolean> => {
      setError(null);

      try {
        await apiClient.delete(`/odsustva/${odsustvoId}`, {
          organizationId,
        });

        // Ukloni odsustvo iz liste
        setOdsustva((prev) => prev.filter((o) => o.id !== odsustvoId));
        return true;
      } catch (err) {
        const errorMessage = err instanceof ApiError ? err.message : 'Greška pri brisanju odsustva';
        setError(errorMessage);
        console.error('Error deleting odsustvo:', err);
        return false;
      }
    },
    [organizationId]
  );

  /**
   * Refresh odsustva
   */
  const refresh = useCallback(async () => {
    await fetchOdsustva();
  }, [fetchOdsustva]);

  /**
   * Auto-fetch on mount if enabled
   */
  useEffect(() => {
    if (autoFetch) {
      fetchOdsustva();
    }
  }, [autoFetch, fetchOdsustva]);

  return {
    odsustva,
    loading,
    error,
    fetchOdsustva,
    createOdsustvo,
    deleteOdsustvo,
    refresh,
  };
}
