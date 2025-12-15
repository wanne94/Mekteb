'use client';

import { useState, useEffect, useCallback } from 'react';
import { apiClient } from '@/lib/api/client';

export interface Organization {
  id: string;
  name: string;
  slug: string;
  city?: string | null;
  country?: string | null;
  address?: string | null;
  phone?: string | null;
  email?: string | null;
  logo?: string | null;
  website?: string | null;
  status: string;
  settings: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
}

interface UseOrganizationsOptions {
  autoFetch?: boolean;
}

export function useOrganizations(options: UseOrganizationsOptions = {}) {
  const { autoFetch = true } = options;
  const [organizations, setOrganizations] = useState<Organization[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchOrganizations = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await apiClient.get<{ success: boolean; data: Organization[] }>('/organizations');
      // API vraća { success: true, data: [...] } format
      setOrganizations(response.data || []);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch organizations');
    } finally {
      setLoading(false);
    }
  }, []);

  const getOrganizationById = useCallback(async (orgId: string) => {
    try {
      setLoading(true);
      setError(null);
      const data = await apiClient.get<Organization>(`/organizations/${orgId}`);
      return data;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch organization');
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const getOrganizationBySlug = useCallback(async (slug: string) => {
    try {
      setLoading(true);
      setError(null);
      const data = await apiClient.get<Organization>(`/organizations/slug/${slug}`);
      return data;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch organization');
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (autoFetch) {
      fetchOrganizations();
    }
  }, [autoFetch, fetchOrganizations]);

  return {
    organizations,
    loading,
    error,
    fetchOrganizations,
    getOrganizationById,
    getOrganizationBySlug,
  };
}
