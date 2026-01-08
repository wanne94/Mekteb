import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "@/lib/api/client";
import {
  Odsustvo,
  OdsustvoStatus,
  OdsustvaResponse,
  CreateOdsustvoInput,
  CreateOdsustvoResponse,
} from "@/lib/types";

/**
 * Hook to fetch odsustva (absences)
 * @param childId - Optional child ID to filter by
 * @param status - Optional status filter
 */
export const useOdsustva = (childId?: number, status?: OdsustvoStatus) => {
  return useQuery({
    queryKey: ["odsustva", { childId, status }],
    queryFn: async () => {
      const params: Record<string, string | number> = {};
      if (childId) params.childId = childId;
      if (status) params.status = status;

      const response = await api.get<OdsustvaResponse>(
        "/mobile/roditelj/odsustva",
        params
      );
      return response;
    },
  });
};

/**
 * Hook to create new odsustvo (absence report)
 */
export const useCreateOdsustvo = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (input: CreateOdsustvoInput) => {
      const response = await api.post<CreateOdsustvoResponse>(
        "/mobile/roditelj/odsustva",
        input
      );
      return response;
    },
    onSuccess: () => {
      // Invalidate odsustva list to refetch
      queryClient.invalidateQueries({ queryKey: ["odsustva"] });
    },
  });
};

/**
 * Hook to delete odsustvo (only pending ones can be deleted)
 */
export const useDeleteOdsustvo = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (odsustvoId: number) => {
      const response = await api.delete<{ success: boolean }>(
        `/mobile/roditelj/odsustva/${odsustvoId}`
      );
      return response;
    },
    onSuccess: (_, odsustvoId) => {
      // Update cache optimistically
      queryClient.setQueryData<OdsustvaResponse>(
        ["odsustva", {}],
        (old) => {
          if (!old) return old;
          return {
            ...old,
            data: old.data.filter((o) => o.id !== odsustvoId),
            pending: old.pending - 1,
          };
        }
      );

      // Invalidate to ensure fresh data
      queryClient.invalidateQueries({ queryKey: ["odsustva"] });
    },
  });
};

/**
 * Hook to get single odsustvo by ID
 * @param odsustvoId - Odsustvo ID
 */
export const useOdsustvo = (odsustvoId: number) => {
  return useQuery({
    queryKey: ["odsustvo", odsustvoId],
    queryFn: async () => {
      const response = await api.get<{ success: boolean; data: Odsustvo }>(
        `/mobile/roditelj/odsustva/${odsustvoId}`
      );
      return response.data;
    },
    enabled: !!odsustvoId,
  });
};

/**
 * Hook to get odsustva stats
 */
export const useOdsustvaStats = () => {
  return useQuery({
    queryKey: ["odsustva", "stats"],
    queryFn: async () => {
      const response = await api.get<OdsustvaResponse>(
        "/mobile/roditelj/odsustva"
      );
      return {
        pending: response.pending,
        approved: response.approved,
        rejected: response.rejected,
        total: response.data.length,
      };
    },
  });
};
