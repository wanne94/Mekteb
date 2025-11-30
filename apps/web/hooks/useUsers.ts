'use client';

import { useState, useCallback } from 'react';
import { apiClient } from '@/lib/api/client';

export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  phone?: string | null;
  avatarUrl?: string | null;
  globalRole: string;
  status: string;
  createdAt: string;
  updatedAt: string;
}

export function useUsers() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const getUserById = useCallback(async (userId: string, includeMemberships = false) => {
    try {
      setLoading(true);
      setError(null);

      const params = includeMemberships ? '?include=memberships' : '';
      const data = await apiClient.get<User>(`/users/${userId}${params}`);
      return data;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch user');
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const updateUser = useCallback(async (userId: string, updates: Partial<User>) => {
    try {
      setLoading(true);
      setError(null);
      const updated = await apiClient.put<User>(`/users/${userId}`, updates);
      return updated;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update user');
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    loading,
    error,
    getUserById,
    updateUser,
  };
}
