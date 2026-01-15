/**
 * useRazred Hook
 *
 * Hook za dohvatanje informacija o razredu učenika
 * Koristi API: GET /api/mobile/student/razred
 */

import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api/client";

/**
 * Razred info response from API
 */
export interface RazredInfo {
  id: string;
  name: string;
  stepen: number;
}

/**
 * Mualim info from razred response
 */
export interface RazredMualim {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
}

/**
 * Classmate (drug) info
 */
export interface Drug {
  id: string;
  firstName: string;
  lastName: string;
  profileImage?: string;
}

/**
 * Full razred response from API
 */
export interface RazredResponse {
  razred: RazredInfo;
  mualim: RazredMualim;
  drugovi: Drug[];
}

/**
 * Hook to fetch student's class (razred) information
 *
 * Returns:
 * - razred: Class info (id, name, stepen)
 * - mualim: Teacher info (id, firstName, lastName, email)
 * - drugovi: List of classmates (excluding current student)
 */
export function useRazred() {
  return useQuery({
    queryKey: ["razred"],
    queryFn: async () => {
      const response = await api.get<RazredResponse>("/mobile/student/razred");
      return response;
    },
    staleTime: 5 * 60 * 1000, // 5 minutes
    retry: 1,
  });
}

/**
 * Hook to get just the classmates count
 */
export function useDrugoviCount() {
  const { data } = useRazred();
  return data?.drugovi?.length ?? 0;
}
