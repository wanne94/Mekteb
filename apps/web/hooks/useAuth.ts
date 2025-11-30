'use client';

import { useSession } from 'next-auth/react';
import { useCallback } from 'react';

interface Membership {
  id: string;
  organizationId: string;
  role: string;
  organization: {
    id: string;
    name: string;
    slug: string;
  };
}

/**
 * Hook for accessing current authenticated user
 * Uses NextAuth.js v5 with OAuth 2.0/OIDC support
 */
export function useAuth() {
  const { data: session, status } = useSession();

  const isLoading = status === 'loading';
  const isAuthenticated = status === 'authenticated';

  // Get memberships from session
  const memberships = (session?.user?.memberships || []) as Membership[];

  // Find organization by slug
  const getOrganizationBySlug = useCallback((slug: string) => {
    const membership = memberships.find(m => m.organization?.slug === slug);
    return membership?.organization || null;
  }, [memberships]);

  // Find membership by org slug
  const getMembershipByOrgSlug = useCallback((slug: string) => {
    return memberships.find(m => m.organization?.slug === slug) || null;
  }, [memberships]);

  // Get organization ID by slug
  const getOrganizationIdBySlug = useCallback((slug: string): string | null => {
    const membership = memberships.find(m => m.organization?.slug === slug);
    return membership?.organizationId || null;
  }, [memberships]);

  // Get user role in specific organization
  const getRoleInOrganization = useCallback((slug: string): string | null => {
    const membership = memberships.find(m => m.organization?.slug === slug);
    return membership?.role || null;
  }, [memberships]);

  return {
    user: session?.user || null,
    session: session || null,
    memberships,
    isLoading,
    isAuthenticated,
    status,
    getOrganizationBySlug,
    getMembershipByOrgSlug,
    getOrganizationIdBySlug,
    getRoleInOrganization,
  };
}
