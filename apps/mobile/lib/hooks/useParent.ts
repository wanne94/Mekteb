import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api/client";
import {
  RoditeljProfil,
  ChildSummary,
  ChildDetails,
  ParentProfileResponse,
  ParentChildrenResponse,
  ChildDetailsResponse,
  MualimiResponse,
  MualimInfo,
} from "@/lib/types";

/**
 * Hook to fetch parent profile
 *
 * API vraća direktno profil podatke (ne wrappiran u { success, data })
 */
export const useParent = () => {
  return useQuery({
    queryKey: ["parent", "profile"],
    queryFn: async () => {
      // api.get() već vraća response.data, tako da dobijamo profil direktno
      const profile = await api.get<RoditeljProfil>("/mobile/parent/me");
      return profile;
    },
  });
};

/**
 * Hook to fetch parent's children list
 *
 * API vraća { children: ChildSummary[] }
 */
export const useParentChildren = () => {
  return useQuery({
    queryKey: ["parent", "children"],
    queryFn: async () => {
      // api.get() već vraća response.data
      const response = await api.get<{ children: ChildSummary[] }>(
        "/mobile/parent/children"
      );
      return response.children;
    },
  });
};

/**
 * Hook to fetch child details by ID
 * @param childId - Child ID
 */
export const useChildDetails = (childId: number) => {
  return useQuery({
    queryKey: ["parent", "children", childId],
    queryFn: async () => {
      const response = await api.get<ChildDetailsResponse>(
        `/mobile/parent/children/${childId}`
      );
      return response.data;
    },
    enabled: !!childId,
  });
};

/**
 * Hook to fetch mualimi for messaging
 */
export const useMualimi = () => {
  return useQuery({
    queryKey: ["parent", "mualimi"],
    queryFn: async () => {
      const response = await api.get<MualimiResponse>(
        "/mobile/parent/mualimi"
      );
      return response.data;
    },
  });
};

/**
 * Hook to fetch child's completed lessons
 * @param childId - Child ID
 */
export const useChildLessons = (childId: number) => {
  return useQuery({
    queryKey: ["parent", "children", childId, "lessons"],
    queryFn: async () => {
      const response = await api.get<{
        success: boolean;
        data: Array<{
          id: string;
          title: string;
          stepen: number;
          completedAt: string;
        }>;
      }>(`/mobile/parent/children/${childId}/lessons`);
      return response.data;
    },
    enabled: !!childId,
  });
};

/**
 * Hook to fetch child's quiz results
 * @param childId - Child ID
 */
export const useChildQuizzes = (childId: number) => {
  return useQuery({
    queryKey: ["parent", "children", childId, "quizzes"],
    queryFn: async () => {
      const response = await api.get<{
        success: boolean;
        data: Array<{
          id: string;
          title: string;
          score: number;
          totalQuestions: number;
          completedAt: string;
        }>;
      }>(`/mobile/parent/children/${childId}/quizzes`);
      return response.data;
    },
    enabled: !!childId,
  });
};

/**
 * Hook to fetch child's notes from mualim
 * @param childId - Child ID
 */
export const useChildNotes = (childId: number) => {
  return useQuery({
    queryKey: ["parent", "children", childId, "notes"],
    queryFn: async () => {
      const response = await api.get<{
        success: boolean;
        data: Array<{
          id: number;
          content: string;
          mualimName: string;
          createdAt: string;
        }>;
      }>(`/mobile/parent/children/${childId}/notes`);
      return response.data;
    },
    enabled: !!childId,
  });
};
