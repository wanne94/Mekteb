'use client';

import { useState, useEffect, useCallback } from 'react';
import { apiClient } from '@/lib/api/client';

export interface Parent {
  id: string;
  organizationId: string;
  userId: string;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string | null;
  profileImage?: string | null;
  createdAt: string;
}

interface UseParentsOptions {
  organizationId?: string;
  autoFetch?: boolean;
}

export function useParents(options: UseParentsOptions = {}) {
  const { organizationId, autoFetch = true } = options;
  const [parents, setParents] = useState<Parent[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchParents = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const params = organizationId ? `?organizationId=${organizationId}` : '';
      const data = await apiClient.get<Parent[]>(`/parents${params}`);
      setParents(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch parents');
    } finally {
      setLoading(false);
    }
  }, [organizationId]);

  const getParentById = useCallback(async (parentId: string, orgId?: string) => {
    try {
      setLoading(true);
      setError(null);
      const orgParam = orgId || organizationId;
      const params = orgParam ? `?organizationId=${orgParam}` : '';
      const data = await apiClient.get<Parent>(`/parents/${parentId}${params}`);
      return data;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch parent');
      throw err;
    } finally {
      setLoading(false);
    }
  }, [organizationId]);

  const getParentByUserId = useCallback(async (userId: string, orgId?: string) => {
    try {
      setLoading(true);
      setError(null);
      const orgParam = orgId || organizationId;
      const params = new URLSearchParams();
      if (orgParam) params.append('organizationId', orgParam);
      params.append('userId', userId);
      const data = await apiClient.get<Parent>(`/parents/by-user?${params.toString()}`);
      return data;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch parent by user');
      throw err;
    } finally {
      setLoading(false);
    }
  }, [organizationId]);

  const updateParent = useCallback(async (parentId: string, updates: Partial<Parent>, orgId?: string) => {
    try {
      setLoading(true);
      setError(null);
      const orgParam = orgId || organizationId;
      const params = orgParam ? `?organizationId=${orgParam}` : '';
      const updated = await apiClient.put<Parent>(`/parents/${parentId}${params}`, updates);
      setParents(prev => prev.map(p => p.id === parentId ? updated : p));
      return updated;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update parent');
      throw err;
    } finally {
      setLoading(false);
    }
  }, [organizationId]);

  useEffect(() => {
    if (autoFetch && organizationId) {
      fetchParents();
    }
  }, [autoFetch, organizationId, fetchParents]);

  return {
    parents,
    loading,
    error,
    fetchParents,
    getParentById,
    getParentByUserId,
    updateParent,
  };
}
