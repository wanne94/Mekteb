/**
 * useStudentNotes Hook
 *
 * Hook za dohvatanje napomena od mualima za učenika
 * Koristi API: GET /api/mobile/student/notes
 */

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "@/lib/api/client";

/**
 * Note category type
 */
export type NoteCategory = "BEHAVIOR" | "PROGRESS" | "GENERAL";

/**
 * Student note from mualim
 */
export interface StudentNoteItem {
  id: string;
  category: NoteCategory;
  content: string;
  mualimName: string;
  createdAt: string;
  read: boolean;
}

/**
 * Notes response from API
 */
interface NotesResponse {
  notes: StudentNoteItem[];
  unreadCount: number;
}

/**
 * Hook to fetch student notes from mualim
 *
 * @param unreadOnly - If true, only fetch unread notes
 *
 * Returns:
 * - notes: Array of notes with category, content, mualim name, etc.
 * - unreadCount: Total count of unread notes
 */
export function useStudentNotes(unreadOnly?: boolean) {
  return useQuery({
    queryKey: ["studentNotes", { unreadOnly }],
    queryFn: async () => {
      const params: Record<string, string> = {};
      if (unreadOnly) {
        params.unreadOnly = "true";
      }

      const response = await api.get<NotesResponse>(
        "/mobile/student/notes",
        params
      );
      return response;
    },
    staleTime: 2 * 60 * 1000, // 2 minutes
  });
}

/**
 * Hook to get unread notes count
 */
export function useUnreadNotesCount() {
  const { data } = useStudentNotes();
  return data?.unreadCount ?? 0;
}

/**
 * Hook to mark a note as read
 */
export function useMarkNoteAsRead() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (noteId: string) => {
      const response = await api.patch<{ success: boolean }>(
        `/mobile/student/notes/${noteId}/read`
      );
      return response;
    },
    onSuccess: () => {
      // Invalidate notes queries to refetch
      queryClient.invalidateQueries({ queryKey: ["studentNotes"] });
    },
  });
}

/**
 * Get icon name for note category
 */
export function getNoteIcon(category: NoteCategory): string {
  switch (category) {
    case "PROGRESS":
      return "trending-up";
    case "BEHAVIOR":
      return "user";
    case "GENERAL":
      return "file-text";
    default:
      return "file-text";
  }
}

/**
 * Get icon color for note category
 */
export function getNoteIconColor(category: NoteCategory): string {
  switch (category) {
    case "PROGRESS":
      return "#10b981"; // green
    case "BEHAVIOR":
      return "#f59e0b"; // amber
    case "GENERAL":
      return "#3b82f6"; // blue
    default:
      return "#64748b"; // gray
  }
}

/**
 * Get category label in Bosnian
 */
export function getNoteCategoryLabel(category: NoteCategory): string {
  switch (category) {
    case "PROGRESS":
      return "Napredak";
    case "BEHAVIOR":
      return "Ponašanje";
    case "GENERAL":
      return "Općenito";
    default:
      return category;
  }
}
