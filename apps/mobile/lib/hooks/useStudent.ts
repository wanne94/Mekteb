import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "@/lib/api/client";
import { DijeteProfil } from "@/lib/types";

/**
 * API Response types - matches /mobile/student/me endpoint
 */
interface StudentResponse {
  id: string;
  firstName: string;
  lastName: string;
  stepen: number;
  profileImage?: string;
  mualim?: { id: string; firstName: string; lastName: string };
  parent?: { id: string; firstName: string; lastName: string };
  progress: {
    totalLessons: number;
    completedLessons: number;
    percentage: number;
  };
}

interface StudentProgressResponse {
  success: boolean;
  data: {
    stepen1: Record<string, boolean>;
    stepen2: Record<string, boolean>;
    stepen3: Record<string, boolean>;
    stepen4: Record<string, boolean>;
    stepen5: Record<string, boolean>;
  };
}

/**
 * Hook to fetch current student profile
 */
export const useStudent = () => {
  return useQuery({
    queryKey: ["student", "me"],
    queryFn: async () => {
      const response = await api.get<StudentResponse>("/mobile/student/me");
      return response;
    },
  });
};

/**
 * Hook to fetch student progress by all stepens
 * NOTE: Temporarily disabled - endpoint /mobile/dijete/progress does not exist
 */
// export const useStudentProgress = () => {
//   return useQuery({
//     queryKey: ["student", "progress"],
//     queryFn: async () => {
//       const response = await api.get<StudentProgressResponse>(
//         "/mobile/dijete/progress"
//       );
//       return response.data;
//     },
//   });
// };

/**
 * Hook to fetch recent activity
 * NOTE: Temporarily disabled - endpoint /mobile/dijete/activity does not exist
 */
// export const useRecentActivity = () => {
//   return useQuery({
//     queryKey: ["student", "activity"],
//     queryFn: async () => {
//       const response = await api.get<{
//         success: boolean;
//         data: Array<{
//           id: string;
//           type: "lesson" | "quiz" | "badge";
//           title: string;
//           description: string;
//           date: string;
//         }>;
//       }>("/mobile/dijete/activity");
//       return response.data;
//     },
//     // Activity is less critical, so we can use longer stale time
//     staleTime: 1000 * 60 * 10, // 10 minutes
//   });
// };

/**
 * Update student profile request
 */
interface UpdateStudentProfileRequest {
  profileImage?: string;
}

/**
 * Update student profile response
 */
interface UpdateStudentProfileResponse {
  id: string;
  firstName: string;
  lastName: string;
  profileImage?: string;
  message: string;
}

/**
 * Hook to update student profile
 * Students can only update their profile image
 */
export const useUpdateStudentProfile = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: UpdateStudentProfileRequest) => {
      const response = await api.patch<UpdateStudentProfileResponse>(
        "/mobile/student/profile",
        data
      );
      return response;
    },
    onSuccess: () => {
      // Invalidate student profile to refetch updated data
      queryClient.invalidateQueries({ queryKey: ["student", "me"] });
    },
  });
};
