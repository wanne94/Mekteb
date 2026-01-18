import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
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
 * @param childId - Child ID (string)
 *
 * API vraća direktno ChildDetails objekt (nije wrappan u { data: ... })
 */
export const useChildDetails = (childId: string) => {
  return useQuery({
    queryKey: ["parent", "children", childId],
    queryFn: async () => {
      // api.get() već vraća response.data, tako da dobijamo direktno ChildDetails
      const child = await api.get<ChildDetails>(
        `/mobile/parent/children/${childId}`
      );
      return child;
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
 * @param childId - Child ID (string)
 */
export const useChildLessons = (childId: string) => {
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
 * @param childId - Child ID (string)
 */
export const useChildQuizzes = (childId: string) => {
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
 * @param childId - Child ID (string)
 */
export const useChildNotes = (childId: string) => {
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

/**
 * Update parent profile request
 */
interface UpdateParentProfileRequest {
  firstName?: string;
  lastName?: string;
  phone?: string;
  profileImage?: string;
}

/**
 * Update parent profile response
 */
interface UpdateParentProfileResponse {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  profileImage?: string;
  message: string;
}

/**
 * Hook to update parent profile
 */
export const useUpdateParentProfile = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: UpdateParentProfileRequest) => {
      const response = await api.patch<UpdateParentProfileResponse>(
        "/mobile/parent/profile",
        data
      );
      return response;
    },
    onSuccess: () => {
      // Invalidate parent profile to refetch updated data
      queryClient.invalidateQueries({ queryKey: ["parent", "profile"] });
    },
  });
};
