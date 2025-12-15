import { useState, useCallback } from 'react';
import { apiClient } from '@/lib/api/client';

interface Student {
  id: string;
  firstName: string;
  lastName: string;
  stepen: number;
  createdAt: string;
  parent?: {
    id: string;
    firstName: string;
    lastName: string;
  } | null;
}

interface UnassignedResponse {
  students: Student[];
  byStepen: Record<number, Student[]>;
  total: number;
}

interface UseUnassignedStudentsOptions {
  organizationId?: string;
  stepen?: number;
}

export function useUnassignedStudents(options: UseUnassignedStudentsOptions = {}) {
  const { organizationId, stepen } = options;
  const [students, setStudents] = useState<Student[]>([]);
  const [byStepen, setByStepen] = useState<Record<number, Student[]>>({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchUnassigned = useCallback(async () => {
    if (!organizationId) return;

    setLoading(true);
    setError(null);

    try {
      const params: Record<string, string> = { organizationId };
      if (stepen) {
        params.stepen = stepen.toString();
      }

      const data = await apiClient.get<UnassignedResponse>('/api/students/unassigned', params);

      setStudents(data.students);
      setByStepen(data.byStepen);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Greska pri dohvatanju nesvrstanih ucenika');
      console.error('Error fetching unassigned students:', err);
    } finally {
      setLoading(false);
    }
  }, [organizationId, stepen]);

  const assignToRazred = useCallback(async (studentId: string, razredId: string) => {
    try {
      await apiClient.post(`/api/students/${studentId}/assign`, { razredId });
      // Refresh liste nakon dodjele
      await fetchUnassigned();
      return true;
    } catch (err) {
      console.error('Error assigning student:', err);
      throw err;
    }
  }, [fetchUnassigned]);

  return {
    students,
    byStepen,
    loading,
    error,
    fetchUnassigned,
    assignToRazred,
  };
}
