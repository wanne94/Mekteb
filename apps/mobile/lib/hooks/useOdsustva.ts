import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "@/lib/api/client";
import {
  Odsustvo,
  OdsustvoStatus,
  CreateOdsustvoInput,
  CreateOdsustvoResponse,
} from "@/lib/types";

/**
 * API response from /mobile/odsustva
 */
interface OdsustvaApiResponse {
  odsustva: Array<{
    id: string;
    childId: string;
    childName: string;
    datum: string;
    razlog: string | null;
    status: string;
    createdAt: string;
  }>;
  meta: {
    total: number;
  };
}

/**
 * Mapped odsustvo for UI (matches Odsustvo type)
 */
interface MappedOdsustvo {
  id: number;
  childId: number;
  childName: string;
  startDate: string;
  endDate: string;
  reason: string;
  status: OdsustvoStatus;
  createdAt: string;
  reviewedBy?: string;
  reviewedAt?: string;
  reviewNote?: string;
}

/**
 * Extended response with stats for UI
 */
interface OdsustvaWithStats {
  data: MappedOdsustvo[];
  najavljeno: number;
  evidentirano: number;
  total: number;
}

/**
 * Hook to fetch odsustva (absences)
 * @param childId - Optional child ID to filter by
 * @param status - Optional status filter
 */
export const useOdsustva = (childId?: number, status?: OdsustvoStatus) => {
  return useQuery({
    queryKey: ["odsustva", { childId, status }],
    queryFn: async (): Promise<OdsustvaWithStats> => {
      const params: Record<string, string | number> = {};
      if (childId) params.childId = childId;
      if (status) params.status = status;

      // api.get() već vraća response.data
      const response = await api.get<OdsustvaApiResponse>(
        "/mobile/odsustva",
        params
      );

      // Map API response to UI format
      const mappedData: MappedOdsustvo[] = response.odsustva.map((o) => ({
        id: parseInt(o.id),
        childId: parseInt(o.childId),
        childName: o.childName,
        startDate: o.datum,
        endDate: o.datum, // API vraća samo jedan datum
        reason: o.razlog || "",
        status: o.status as OdsustvoStatus,
        createdAt: o.createdAt,
      }));

      // Računaj statistiku
      const najavljeno = response.odsustva.filter(
        (o) => o.status === "NAJAVLJENO"
      ).length;
      const evidentirano = response.odsustva.filter(
        (o) => o.status === "EVIDENTIRANO"
      ).length;

      return {
        data: mappedData,
        najavljeno,
        evidentirano,
        total: response.meta.total,
      };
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
        "/mobile/odsustva",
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
 * Hook to delete odsustvo (only najavljeno ones can be deleted)
 */
export const useDeleteOdsustvo = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (odsustvoId: number) => {
      const response = await api.delete<{ success: boolean }>(
        `/mobile/odsustva/${odsustvoId}`
      );
      return response;
    },
    onSuccess: () => {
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
        `/mobile/odsustva/${odsustvoId}`
      );
      return response.data;
    },
    enabled: !!odsustvoId,
  });
};

/**
 * Hook to get odsustva stats
 * Usklađeno sa Prisma schema - koristi NAJAVLJENO/EVIDENTIRANO
 */
export const useOdsustvaStats = () => {
  return useQuery({
    queryKey: ["odsustva", "stats"],
    queryFn: async () => {
      // api.get() već vraća response.data
      const response = await api.get<OdsustvaApiResponse>("/mobile/odsustva");

      // Broj odsustva po statusu
      const najavljeno = response.odsustva.filter(
        (o) => o.status === "NAJAVLJENO"
      ).length;
      const evidentirano = response.odsustva.filter(
        (o) => o.status === "EVIDENTIRANO"
      ).length;

      return {
        najavljeno,
        evidentirano,
        total: response.meta.total,
      };
    },
  });
};
