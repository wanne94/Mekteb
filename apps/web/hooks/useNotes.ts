/**
 * useNotes Hook
 *
 * Custom hook za upravljanje napomenama o učenicima (student notes)
 */

'use client';

import { useState, useCallback, useEffect } from 'react';
import { apiClient, ApiError } from '../lib/api/client';
import type { StudentNote, NoteCategory } from '../lib/generated/prisma';

export interface UseNotesOptions {
  organizationId: string;
  studentId?: string;
  mualimId?: string;
  category?: NoteCategory;
  isPrivate?: boolean;
  autoFetch?: boolean;
}

export interface CreateNoteInput {
  organizationId: string;
  studentId: string;
  mualimId: string;
  category: NoteCategory;
  content: string;
  isPrivate?: boolean;
}

export interface UseNotesReturn {
  notes: StudentNote[];
  loading: boolean;
  error: string | null;
  fetchNotes: () => Promise<void>;
  createNote: (data: CreateNoteInput) => Promise<StudentNote | null>;
  markAsRead: (noteId: string) => Promise<void>;
  deleteNote: (noteId: string) => Promise<void>;
  refresh: () => Promise<void>;
}

/**
 * Hook za upravljanje napomenama o učenicima
 */
export function useNotes(options: UseNotesOptions): UseNotesReturn {
  const [notes, setNotes] = useState<StudentNote[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const {
    organizationId,
    studentId,
    mualimId,
    category,
    isPrivate,
    autoFetch = true,
  } = options;

  /**
   * Fetch notes from API
   */
  const fetchNotes = useCallback(async () => {
    if (!organizationId) {
      setError('organizationId is required');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const params: Record<string, string | boolean> = {
        organizationId,
      };

      if (studentId) params.studentId = studentId;
      if (mualimId) params.mualimId = mualimId;
      if (category) params.category = category;
      if (isPrivate !== undefined) params.isPrivate = isPrivate;

      const data = await apiClient.get<StudentNote[]>('/notes', params);
      setNotes(data);
    } catch (err) {
      const errorMessage = err instanceof ApiError ? err.message : 'Failed to fetch notes';
      setError(errorMessage);
      console.error('Error fetching notes:', err);
    } finally {
      setLoading(false);
    }
  }, [organizationId, studentId, mualimId, category, isPrivate]);

  /**
   * Create new note
   */
  const createNote = useCallback(
    async (data: CreateNoteInput): Promise<StudentNote | null> => {
      setLoading(true);
      setError(null);

      try {
        const newNote = await apiClient.post<StudentNote>('/notes', data);

        // Dodaj novu napomenu u listu
        setNotes((prev) => [newNote, ...prev]);

        return newNote;
      } catch (err) {
        const errorMessage = err instanceof ApiError ? err.message : 'Failed to create note';
        setError(errorMessage);
        console.error('Error creating note:', err);
        return null;
      } finally {
        setLoading(false);
      }
    },
    []
  );

  /**
   * Mark note as read
   */
  const markAsRead = useCallback(
    async (noteId: string) => {
      setError(null);

      try {
        await apiClient.put<StudentNote>(`/notes/${noteId}`, {
          read: true,
        });

        // Ažuriraj local state
        setNotes((prev) =>
          prev.map((note) =>
            note.id === noteId ? { ...note, read: true } : note
          )
        );
      } catch (err) {
        const errorMessage = err instanceof ApiError ? err.message : 'Failed to mark note as read';
        setError(errorMessage);
        console.error('Error marking note as read:', err);
      }
    },
    []
  );

  /**
   * Delete note
   */
  const deleteNote = useCallback(
    async (noteId: string) => {
      setError(null);

      try {
        await apiClient.delete(`/notes/${noteId}`, {
          organizationId,
        });

        // Ukloni napomenu iz liste
        setNotes((prev) => prev.filter((note) => note.id !== noteId));
      } catch (err) {
        const errorMessage = err instanceof ApiError ? err.message : 'Failed to delete note';
        setError(errorMessage);
        console.error('Error deleting note:', err);
      }
    },
    [organizationId]
  );

  /**
   * Refresh notes
   */
  const refresh = useCallback(async () => {
    await fetchNotes();
  }, [fetchNotes]);

  /**
   * Auto-fetch on mount if enabled
   */
  useEffect(() => {
    if (autoFetch) {
      fetchNotes();
    }
  }, [autoFetch, fetchNotes]);

  return {
    notes,
    loading,
    error,
    fetchNotes,
    createNote,
    markAsRead,
    deleteNote,
    refresh,
  };
}
