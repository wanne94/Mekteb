'use client';

import { useState, useEffect, useCallback } from 'react';
import { apiClient } from '@/lib/api/client';

export type MaterialType = 'IMAGE' | 'PDF' | 'TEXT' | 'LINK';

export interface Material {
  id: string;
  organizationId: string;
  razredId?: string | null;
  subjectId: string;
  type: MaterialType;
  title: string;
  description?: string | null;
  content?: string | null;
  fileUrl?: string | null;
  thumbnailUrl?: string | null;
  uploadedBy: string;
  createdAt: string;
  updatedAt: string;
  subject?: { id: string; name: string; icon?: string | null };
}

interface UseMaterialsOptions {
  organizationId?: string;
  subjectId?: string;
  type?: MaterialType;
  autoFetch?: boolean;
}

export function useMaterials(options: UseMaterialsOptions = {}) {
  const { organizationId, subjectId, type, autoFetch = true } = options;
  const [materials, setMaterials] = useState<Material[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchMaterials = useCallback(async () => {
    if (!organizationId) return;

    try {
      setLoading(true);
      setError(null);

      const params = new URLSearchParams();
      params.append('organizationId', organizationId);
      if (subjectId) params.append('subjectId', subjectId);
      if (type) params.append('type', type);

      const data = await apiClient.get<Material[]>(`/materials?${params}`);
      setMaterials(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch materials');
    } finally {
      setLoading(false);
    }
  }, [organizationId, subjectId, type]);

  const getMaterialById = useCallback(async (materialId: string) => {
    try {
      setLoading(true);
      setError(null);
      const data = await apiClient.get<Material>(`/materials/${materialId}`);
      return data;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch material');
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const createMaterial = useCallback(async (materialData: Partial<Material>) => {
    try {
      setLoading(true);
      setError(null);
      const newMaterial = await apiClient.post<Material>('/materials', materialData);
      setMaterials(prev => [newMaterial, ...prev]);
      return newMaterial;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create material');
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const updateMaterial = useCallback(async (materialId: string, updates: Partial<Material>) => {
    try {
      setLoading(true);
      setError(null);
      const updated = await apiClient.put<Material>(`/materials/${materialId}`, updates);
      setMaterials(prev => prev.map(m => m.id === materialId ? updated : m));
      return updated;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update material');
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const deleteMaterial = useCallback(async (materialId: string) => {
    try {
      setLoading(true);
      setError(null);
      await apiClient.delete(`/materials/${materialId}`);
      setMaterials(prev => prev.filter(m => m.id !== materialId));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete material');
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (autoFetch && organizationId) {
      fetchMaterials();
    }
  }, [autoFetch, organizationId, subjectId, type, fetchMaterials]);

  return {
    materials,
    loading,
    error,
    fetchMaterials,
    getMaterialById,
    createMaterial,
    updateMaterial,
    deleteMaterial,
  };
}
