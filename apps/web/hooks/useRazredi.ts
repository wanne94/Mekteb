'use client';

import { useState, useEffect, useCallback } from 'react';
import { apiClient } from '@/lib/api/client';

export interface RazredStudent {
  razredId: string;
  studentId: string;
  enrolledAt: string;
  student: {
    id: string;
    firstName: string;
    lastName: string;
    stepen: number;
    progress: Record<string, unknown>;
  };
}

export interface Razred {
  id: string;
  organizationId: string;
  naziv: string;
  stepen: number;
  mualimId: string;
  createdAt: string;
  razredStudents?: RazredStudent[];
}

interface UseRazrediOptions {
  organizationId?: string;
  mualimId?: string;
  autoFetch?: boolean;
}

export function useRazredi(options: UseRazrediOptions = {}) {
  const { organizationId, mualimId, autoFetch = true } = options;
  const [razredi, setRazredi] = useState<Razred[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchRazredi = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const params = new URLSearchParams();
      if (organizationId) params.append('organizationId', organizationId);
      if (mualimId) params.append('mualimId', mualimId);

      const data = await apiClient.get<Razred[]>(`/razredi?${params}`);
      setRazredi(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch razredi');
    } finally {
      setLoading(false);
    }
  }, [organizationId, mualimId]);

  const getRazredById = useCallback(async (razredId: string, orgId?: string) => {
    try {
      setLoading(true);
      setError(null);
      const params = new URLSearchParams();
      if (orgId || organizationId) params.append('organizationId', orgId || organizationId!);
      const data = await apiClient.get<Razred>(`/razredi/${razredId}?${params}`);
      return data;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch razred');
      throw err;
    } finally {
      setLoading(false);
    }
  }, [organizationId]);

  const createRazred = useCallback(async (razredData: Partial<Razred>) => {
    try {
      setLoading(true);
      setError(null);
      const newRazred = await apiClient.post<Razred>('/razredi', razredData);
      setRazredi(prev => [newRazred, ...prev]);
      return newRazred;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create razred');
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const updateRazred = useCallback(async (razredId: string, razredData: Partial<Razred>) => {
    try {
      setLoading(true);
      setError(null);
      const updatedRazred = await apiClient.put<Razred>(`/razredi/${razredId}`, razredData);
      setRazredi(prev => prev.map(r => r.id === razredId ? updatedRazred : r));
      return updatedRazred;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update razred');
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const deleteRazred = useCallback(async (razredId: string) => {
    try {
      setLoading(true);
      setError(null);
      await apiClient.delete(`/razredi/${razredId}`);
      setRazredi(prev => prev.filter(r => r.id !== razredId));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete razred');
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (autoFetch && (organizationId || mualimId)) {
      fetchRazredi();
    }
  }, [autoFetch, organizationId, mualimId, fetchRazredi]);

  return {
    razredi,
    loading,
    error,
    fetchRazredi,
    getRazredById,
    createRazred,
    updateRazred,
    deleteRazred,
  };
}
