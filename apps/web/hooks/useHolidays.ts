/**
 * useHolidays Hook
 *
 * Custom hook za upravljanje praznicima
 */

'use client';

import { useState, useCallback, useEffect } from 'react';
import { apiClient, ApiError } from '../lib/api/client';
import type { Holiday } from '../lib/generated/prisma';

export interface UseHolidaysOptions {
  organizationId: string;
  upcoming?: boolean;
  startDate?: string;
  endDate?: string;
  autoFetch?: boolean;
}

export interface CreateHolidayInput {
  organizationId: string;
  name: string;
  startDate: string;
  endDate: string;
  description?: string;
  createdBy: string;
}

export interface UpdateHolidayInput {
  name?: string;
  startDate?: string;
  endDate?: string;
  description?: string;
}

export interface UseHolidaysReturn {
  holidays: Holiday[];
  loading: boolean;
  error: string | null;
  fetchHolidays: () => Promise<void>;
  createHoliday: (data: CreateHolidayInput) => Promise<Holiday | null>;
  updateHoliday: (holidayId: string, data: UpdateHolidayInput) => Promise<Holiday | null>;
  deleteHoliday: (holidayId: string) => Promise<boolean>;
  refresh: () => Promise<void>;
}

/**
 * Hook za upravljanje praznicima
 */
export function useHolidays(options: UseHolidaysOptions): UseHolidaysReturn {
  const [holidays, setHolidays] = useState<Holiday[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const {
    organizationId,
    upcoming,
    startDate,
    endDate,
    autoFetch = true,
  } = options;

  /**
   * Fetch holidays from API
   */
  const fetchHolidays = useCallback(async () => {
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

      if (upcoming) params.upcoming = 'true';
      if (startDate) params.startDate = startDate;
      if (endDate) params.endDate = endDate;

      const data = await apiClient.get<Holiday[]>('/holidays', params);
      setHolidays(data);
    } catch (err) {
      const errorMessage = err instanceof ApiError ? err.message : 'Greška pri dohvatanju praznika';
      setError(errorMessage);
      console.error('Error fetching holidays:', err);
    } finally {
      setLoading(false);
    }
  }, [organizationId, upcoming, startDate, endDate]);

  /**
   * Create new holiday
   */
  const createHoliday = useCallback(
    async (data: CreateHolidayInput): Promise<Holiday | null> => {
      setLoading(true);
      setError(null);

      try {
        const newHoliday = await apiClient.post<Holiday>('/holidays', data);

        // Dodaj novi praznik u listu i sortiraj
        setHolidays((prev) => [...prev, newHoliday].sort(
          (a, b) => new Date(a.startDate).getTime() - new Date(b.startDate).getTime()
        ));

        return newHoliday;
      } catch (err) {
        const errorMessage = err instanceof ApiError ? err.message : 'Greška pri kreiranju praznika';
        setError(errorMessage);
        console.error('Error creating holiday:', err);
        return null;
      } finally {
        setLoading(false);
      }
    },
    []
  );

  /**
   * Update holiday
   */
  const updateHoliday = useCallback(
    async (holidayId: string, data: UpdateHolidayInput): Promise<Holiday | null> => {
      setError(null);

      try {
        const updatedHoliday = await apiClient.put<Holiday>(`/holidays/${holidayId}`, {
          ...data,
          organizationId,
        });

        // Ažuriraj praznik u listi
        setHolidays((prev) =>
          prev
            .map((h) => (h.id === holidayId ? updatedHoliday : h))
            .sort((a, b) => new Date(a.startDate).getTime() - new Date(b.startDate).getTime())
        );

        return updatedHoliday;
      } catch (err) {
        const errorMessage = err instanceof ApiError ? err.message : 'Greška pri ažuriranju praznika';
        setError(errorMessage);
        console.error('Error updating holiday:', err);
        return null;
      }
    },
    [organizationId]
  );

  /**
   * Delete holiday
   */
  const deleteHoliday = useCallback(
    async (holidayId: string): Promise<boolean> => {
      setError(null);

      try {
        await apiClient.delete(`/holidays/${holidayId}`, {
          organizationId,
        });

        // Ukloni praznik iz liste
        setHolidays((prev) => prev.filter((h) => h.id !== holidayId));
        return true;
      } catch (err) {
        const errorMessage = err instanceof ApiError ? err.message : 'Greška pri brisanju praznika';
        setError(errorMessage);
        console.error('Error deleting holiday:', err);
        return false;
      }
    },
    [organizationId]
  );

  /**
   * Refresh holidays
   */
  const refresh = useCallback(async () => {
    await fetchHolidays();
  }, [fetchHolidays]);

  /**
   * Auto-fetch on mount if enabled
   */
  useEffect(() => {
    if (autoFetch && organizationId) {
      fetchHolidays();
    }
  }, [autoFetch, organizationId, fetchHolidays]);

  return {
    holidays,
    loading,
    error,
    fetchHolidays,
    createHoliday,
    updateHoliday,
    deleteHoliday,
    refresh,
  };
}
