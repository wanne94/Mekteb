'use client';

import { useState, useEffect, useCallback } from 'react';
import { apiClient } from '@/lib/api/client';

export interface MualimStudent {
  id: string;
  firstName: string;
  lastName: string;
  stepen: number;
}

export interface MualimRazred {
  id: string;
  name: string;
  stepen: number;
}

export interface Mualim {
  id: string;
  organizationId: string;
  userId: string;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string | null;
  profileImage?: string | null;
  createdAt: string;
  students?: MualimStudent[];
  razredi?: MualimRazred[];
}

interface UseMualimsOptions {
  organizationId?: string;
  autoFetch?: boolean;
}

export function useMualims(options: UseMualimsOptions = {}) {
  const { organizationId, autoFetch = true } = options;
  const [mualims, setMualims] = useState<Mualim[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchMualims = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const params = organizationId ? `?organizationId=${organizationId}` : '';
      const data = await apiClient.get<Mualim[]>(`/mualims${params}`);
      setMualims(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch mualims');
    } finally {
      setLoading(false);
    }
  }, [organizationId]);

  const getMualimById = useCallback(async (mualimId: string, orgId?: string) => {
    try {
      setLoading(true);
      setError(null);
      const orgParam = orgId || organizationId;
      const params = orgParam ? `?organizationId=${orgParam}` : '';
      const data = await apiClient.get<Mualim>(`/mualims/${mualimId}${params}`);
      return data;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch mualim');
      throw err;
    } finally {
      setLoading(false);
    }
  }, [organizationId]);

  const getMualimByUserId = useCallback(async (userId: string, orgId?: string) => {
    try {
      setLoading(true);
      setError(null);
      const orgParam = orgId || organizationId;
      const params = new URLSearchParams();
      if (orgParam) params.append('organizationId', orgParam);
      params.append('userId', userId);
      const data = await apiClient.get<Mualim>(`/mualims/by-user?${params.toString()}`);
      return data;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch mualim by user');
      throw err;
    } finally {
      setLoading(false);
    }
  }, [organizationId]);

  const updateMualim = useCallback(async (mualimId: string, updates: Partial<Mualim>, orgId?: string) => {
    try {
      setLoading(true);
      setError(null);
      const orgParam = orgId || organizationId;
      const params = orgParam ? `?organizationId=${orgParam}` : '';
      const updated = await apiClient.put<Mualim>(`/mualims/${mualimId}${params}`, updates);
      setMualims(prev => prev.map(m => m.id === mualimId ? updated : m));
      return updated;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update mualim');
      throw err;
    } finally {
      setLoading(false);
    }
  }, [organizationId]);

  const registerMualim = useCallback(async (data: {
    organizationId: string;
    email: string;
    password: string;
    firstName: string;
    lastName: string;
    phone?: string;
  }) => {
    try {
      setLoading(true);
      setError(null);
      const result = await apiClient.post<{ message: string; mualim: Mualim }>('/mualims/register', data);
      // Refresh list
      await fetchMualims();
      return result;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to register mualim';
      setError(errorMessage);
      throw err;
    } finally {
      setLoading(false);
    }
  }, [fetchMualims]);

  useEffect(() => {
    if (autoFetch && organizationId) {
      fetchMualims();
    }
  }, [autoFetch, organizationId, fetchMualims]);

  return {
    mualims,
    loading,
    error,
    fetchMualims,
    getMualimById,
    getMualimByUserId,
    updateMualim,
    registerMualim,
  };
}
