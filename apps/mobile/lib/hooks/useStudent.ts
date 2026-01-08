import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api/client";
import { DijeteProfil } from "@/lib/types";

/**
 * API Response types
 */
interface StudentResponse {
  success: boolean;
  data: DijeteProfil;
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
      const response = await api.get<StudentResponse>("/mobile/dijete/profile");
      return response.data;
    },
  });
};

/**
 * Hook to fetch student progress by all stepens
 */
export const useStudentProgress = () => {
  return useQuery({
    queryKey: ["student", "progress"],
    queryFn: async () => {
      const response = await api.get<StudentProgressResponse>(
        "/mobile/dijete/progress"
      );
      return response.data;
    },
  });
};

/**
 * Hook to fetch recent activity
 */
export const useRecentActivity = () => {
  return useQuery({
    queryKey: ["student", "activity"],
    queryFn: async () => {
      const response = await api.get<{
        success: boolean;
        data: Array<{
          id: string;
          type: "lesson" | "quiz" | "badge";
          title: string;
          description: string;
          date: string;
        }>;
      }>("/mobile/dijete/activity");
      return response.data;
    },
    // Activity is less critical, so we can use longer stale time
    staleTime: 1000 * 60 * 10, // 10 minutes
  });
};
