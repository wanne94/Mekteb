'use client';

import { useState, useCallback } from 'react';
import { apiClient } from '@/lib/api/client';

export interface OrganizationStats {
  totalStudents: number;
  totalMualims: number;
  totalParents: number;
  totalRazredi: number;
  totalCompletions: number;
  studentsByStepen: { stepen: number; count: number }[];
  completionsByGrade: { grade: string; count: number }[];
}

export interface MualimStats {
  totalStudents: number;
  totalRazredi: number;
  totalCompletions: number;
  studentsByStepen: { stepen: number; count: number }[];
  recentCompletions: Array<{
    id: string;
    studentId: string;
    subjectId: string;
    completedAt: string;
    grade: string;
    finalScore: number;
    student?: { firstName: string; lastName: string };
    subject?: { name: string };
  }>;
  completionsByGrade: { grade: string; count: number }[];
  razrediWithCounts: Array<{
    id: string;
    naziv: string;
    stepen: number;
    studentCount: number;
  }>;
}

export interface OdsustvoInfo {
  studentId: string;
  studentName: string;
  razlog?: string | null;
}

export interface RazredOdsustvaStats {
  razredId: string;
  razredNaziv: string;
  ukupnoUcenika: number;
  odsutnih: number;
  dolazi: number;
  odsustva: OdsustvoInfo[];
}

export interface OdsustvaStats {
  nextClassDate: string;
  total: {
    ukupnoUcenika: number;
    odsutnih: number;
    dolazi: number;
  };
  poRazredima: RazredOdsustvaStats[];
}

export interface StudentStats {
  student: {
    id: string;
    firstName: string;
    lastName: string;
    stepen: number;
  };
  totalCompletions: number;
  averageScore: number;
  gradeDistribution: Record<string, number>;
  recentCompletions: Array<{
    id: string;
    subjectId: string;
    completedAt: string;
    grade: string;
    finalScore: number;
    subject?: { name: string };
  }>;
  currentRazredi: Array<{
    id: string;
    naziv: string;
    stepen: number;
  }>;
  recentNotes: Array<{
    id: string;
    content: string;
    category: string;
    createdAt: string;
  }>;
}

export function useStatistics() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const getOrganizationStats = useCallback(async (orgId: string) => {
    try {
      setLoading(true);
      setError(null);
      const data = await apiClient.get<OrganizationStats>(`/stats/organization/${orgId}`);
      return data;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch organization stats');
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const getMualimStats = useCallback(async (mualimId: string) => {
    try {
      setLoading(true);
      setError(null);
      const data = await apiClient.get<MualimStats>(`/stats/mualim/${mualimId}`);
      return data;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch mualim stats');
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const getStudentStats = useCallback(async (studentId: string) => {
    try {
      setLoading(true);
      setError(null);
      const data = await apiClient.get<StudentStats>(`/stats/student/${studentId}`);
      return data;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch student stats');
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const getOdsustvaStats = useCallback(async (organizationId: string, mualimId?: string) => {
    try {
      setLoading(true);
      setError(null);
      const params = new URLSearchParams({ organizationId });
      if (mualimId) {
        params.append('mualimId', mualimId);
      }
      const data = await apiClient.get<OdsustvaStats>(`/stats/odsustva?${params.toString()}`);
      return data;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch odsustva stats');
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    loading,
    error,
    getOrganizationStats,
    getMualimStats,
    getStudentStats,
    getOdsustvaStats,
  };
}
