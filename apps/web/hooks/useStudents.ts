'use client';

import { useState, useEffect, useCallback } from 'react';
import { apiClient } from '@/lib/api/client';

export interface Student {
  id: string;
  organizationId: string;
  userId: string;
  firstName: string;
  lastName: string;
  parentName?: string | null;
  dateOfBirth?: string | null;
  city?: string | null;
  phone?: string | null;
  profileImage?: string | null;
  stepen: number;
  mualimId?: string | null;
  parentId?: string | null;
  progress: Record<string, unknown>;
  badges: Array<{ id: string; name: string; earnedAt?: string }>;
  notes?: string | null;
  createdAt: string;
}

interface UseStudentsOptions {
  organizationId?: string;
  mualimId?: string;
  razredId?: string;
  autoFetch?: boolean;
}

export function useStudents(options: UseStudentsOptions = {}) {
  const { organizationId, mualimId, razredId, autoFetch = true } = options;
  const [students, setStudents] = useState<Student[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchStudents = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const params = new URLSearchParams();
      if (organizationId) params.append('organizationId', organizationId);
      if (mualimId) params.append('mualimId', mualimId);
      if (razredId) params.append('razredId', razredId);

      const data = await apiClient.get<Student[]>(`/students?${params}`);
      setStudents(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch students');
    } finally {
      setLoading(false);
    }
  }, [organizationId, mualimId, razredId]);

  const getStudentById = useCallback(async (studentId: string, orgId?: string) => {
    try {
      setLoading(true);
      setError(null);
      const orgParam = orgId || organizationId;
      const params = orgParam ? `?organizationId=${orgParam}` : '';
      const data = await apiClient.get<Student>(`/students/${studentId}${params}`);
      return data;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch student');
      throw err;
    } finally {
      setLoading(false);
    }
  }, [organizationId]);

  const createStudent = useCallback(async (studentData: Partial<Student>) => {
    try {
      setLoading(true);
      setError(null);
      const newStudent = await apiClient.post<Student>('/students', studentData);
      setStudents(prev => [newStudent, ...prev]);
      return newStudent;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create student');
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const updateStudent = useCallback(async (studentId: string, updates: Partial<Student>) => {
    try {
      setLoading(true);
      setError(null);
      const updated = await apiClient.put<Student>(`/students/${studentId}`, updates);
      setStudents(prev => prev.map(s => s.id === studentId ? updated : s));
      return updated;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update student');
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const deleteStudent = useCallback(async (studentId: string) => {
    try {
      setLoading(true);
      setError(null);
      await apiClient.delete(`/students/${studentId}`);
      setStudents(prev => prev.filter(s => s.id !== studentId));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete student');
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (autoFetch && (organizationId || mualimId || razredId)) {
      fetchStudents();
    }
  }, [autoFetch, organizationId, mualimId, razredId, fetchStudents]);

  return {
    students,
    loading,
    error,
    fetchStudents,
    getStudentById,
    createStudent,
    updateStudent,
    deleteStudent,
  };
}
