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
 */
export const useParent = () => {
  return useQuery({
    queryKey: ["parent", "profile"],
    queryFn: async () => {
      const response = await api.get<ParentProfileResponse>(
        "/mobile/roditelj/profile"
      );
      return response.data;
    },
  });
};

/**
 * Hook to fetch parent's children list
 */
export const useParentChildren = () => {
  return useQuery({
    queryKey: ["parent", "children"],
    queryFn: async () => {
      const response = await api.get<ParentChildrenResponse>(
        "/mobile/roditelj/children"
      );
      return response.data;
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
        `/mobile/roditelj/children/${childId}`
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
        "/mobile/roditelj/mualimi"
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
      }>(`/mobile/roditelj/children/${childId}/lessons`);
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
      }>(`/mobile/roditelj/children/${childId}/quizzes`);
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
      }>(`/mobile/roditelj/children/${childId}/notes`);
      return response.data;
    },
    enabled: !!childId,
  });
};
