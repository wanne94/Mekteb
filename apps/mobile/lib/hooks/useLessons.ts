import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "@/lib/api/client";
import { MobileLesson } from "@/lib/types";

/**
 * API Response types
 */
interface LessonsResponse {
  success: boolean;
  data: MobileLesson[];
}

interface LessonDetailResponse {
  success: boolean;
  data: MobileLesson & {
    description?: string;
    materials: Array<{
      id: string;
      type: "PDF" | "VIDEO" | "IMAGE" | "AUDIO";
      title: string;
      url: string;
    }>;
  };
}

interface MarkCompleteResponse {
  success: boolean;
  message: string;
}

/**
 * Hook to fetch lessons, optionally filtered by stepen
 * @param stepen - Optional stepen number (1-5) to filter lessons
 */
export const useLessons = (stepen?: number) => {
  return useQuery({
    queryKey: ["lessons", stepen],
    queryFn: async () => {
      const params = stepen ? { stepen } : undefined;
      const response = await api.get<LessonsResponse>(
        "/mobile/dijete/lessons",
        params
      );
      return response.data;
    },
  });
};

/**
 * Hook to fetch a single lesson by ID
 * @param id - Lesson ID
 */
export const useLesson = (id: string) => {
  return useQuery({
    queryKey: ["lesson", id],
    queryFn: async () => {
      const response = await api.get<LessonDetailResponse>(
        `/mobile/dijete/lessons/${id}`
      );
      return response.data;
    },
    enabled: !!id,
  });
};

/**
 * Hook to mark a lesson as complete
 */
export const useMarkLessonComplete = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (lessonId: string) => {
      const response = await api.patch<MarkCompleteResponse>(
        `/mobile/dijete/lessons/${lessonId}/complete`
      );
      return response;
    },
    onSuccess: (_, lessonId) => {
      // Invalidate relevant queries to refetch updated data
      queryClient.invalidateQueries({ queryKey: ["lessons"] });
      queryClient.invalidateQueries({ queryKey: ["lesson", lessonId] });
      queryClient.invalidateQueries({ queryKey: ["student", "progress"] });
      queryClient.invalidateQueries({ queryKey: ["student", "activity"] });
    },
  });
};

/**
 * Hook to fetch lessons grouped by stepen
 * Returns all lessons organized by stepen number
 */
export const useLessonsGroupedByStepen = () => {
  return useQuery({
    queryKey: ["lessons", "grouped"],
    queryFn: async () => {
      const response = await api.get<LessonsResponse>("/mobile/dijete/lessons");
      const lessons = response.data;

      // Group lessons by stepen
      const grouped: Record<number, MobileLesson[]> = {
        1: [],
        2: [],
        3: [],
        4: [],
        5: [],
      };

      lessons.forEach((lesson) => {
        if (grouped[lesson.stepen]) {
          grouped[lesson.stepen].push(lesson);
        }
      });

      // Sort each group by orderIndex
      Object.keys(grouped).forEach((key) => {
        grouped[Number(key)].sort((a, b) => a.orderIndex - b.orderIndex);
      });

      return grouped;
    },
  });
};
