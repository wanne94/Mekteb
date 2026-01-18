import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api/client";

/**
 * Mualim profile response
 */
export interface MualimProfile {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  profileImage?: string;
}

/**
 * Hook to fetch mualim profile by ID
 * @param id - Mualim ID
 */
export const useMualim = (id: string | undefined) => {
  return useQuery({
    queryKey: ["mualim", id],
    queryFn: async () => {
      const response = await api.get<MualimProfile>(`/mobile/mualim/${id}`);
      return response;
    },
    enabled: !!id,
  });
};

/**
 * Hook to get the current student's mualim
 * This uses the student profile endpoint which includes mualim info
 */
export const useMyMualim = () => {
  return useQuery({
    queryKey: ["student", "mualim"],
    queryFn: async () => {
      const response = await api.get<{
        mualim?: {
          id: string;
          firstName: string;
          lastName: string;
        };
      }>("/mobile/student/me");
      return response.mualim;
    },
  });
};
