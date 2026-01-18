'use client';

import { useEffect, useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { useTenantContext } from './context';
import { useOrganizations, type Organization } from '@/hooks/useOrganizations';
import type { OrganizationMembership } from '@/types/tenant';

/**
 * Main hook for accessing tenant context
 * Re-exports useTenantContext for convenience
 */
export { useTenantContext as useTenant } from './context';

/**
 * Hook to switch between organizations
 */
export function useOrganizationSwitcher() {
  const router = useRouter();
  const { tenantContext } = useTenantContext();

  const switchOrganization = (organizationSlug: string) => {
    // Parse current role from pathname if possible
    const currentRole = tenantContext?.user_role;

    if (!currentRole) {
      console.error('Cannot switch organization: no current role');
      return;
    }

    // Map role to URL path
    const rolePathMap: Record<string, string> = {
      moderator: 'moderator',
      mualim: 'mualim',
      parent: 'roditelj',
      dijete: 'dijete',
    };

    const rolePath = rolePathMap[currentRole] || currentRole;

    // Build new path with new organization slug
    const newPath = `/org/${organizationSlug}/${rolePath}`;
    router.push(newPath);
  };

  return { switchOrganization };
}

/**
 * Hook to get user's organizations
 */
export function useUserOrganizations(userId: string | undefined) {
  const [memberships, setMemberships] = useState<OrganizationMembership[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Use the organizations hook
  const { organizations, loading: orgsLoading } = useOrganizations();

  useEffect(() => {
    if (!userId) {
      setMemberships([]);
      setIsLoading(false);
      return;
    }

    // TODO: Fetch memberships from API when endpoint is available
    // For now, we'll just use empty array
    setMemberships([]);
    setIsLoading(orgsLoading);
  }, [userId, orgsLoading]);

  return { organizations, memberships, isLoading };
}

/**
 * Hook to validate tenant access
 */
export function useTenantAccess() {
  const { tenantContext } = useTenantContext();

  const hasAccess = (requiredRole?: string): boolean => {
    if (!tenantContext) return false;

    // If no specific role required, just check if user has any membership
    if (!requiredRole) return true;

    // Check if user has the required role
    return tenantContext.user_role === requiredRole;
  };

  const canAccessRoute = (route: string): boolean => {
    if (!tenantContext) return false;

    // Extract role from route (e.g., /org/slug/mualim/... -> mualim)
    const routeParts = route.split('/');
    if (routeParts.length < 4) return false;

    const routeRole = routeParts[3]; // /org/slug/ROLE/...

    // Map URL role to data role
    const roleMap: Record<string, string> = {
      'roditelj': 'parent',
      'moderator': 'moderator',
      'mualim': 'mualim',
      'dijete': 'dijete',
    };

    const mappedRole = roleMap[routeRole] || routeRole;
    return hasAccess(mappedRole);
  };

  return { hasAccess, canAccessRoute };
}

/**
 * Hook to extract organization slug from current pathname
 */
export function useOrganizationSlugFromPath(): string | null {
  const pathname = usePathname();

  // Match pattern: /org/{slug}/...
  const match = pathname?.match(/^\/org\/([^/]+)/);
  return match ? match[1] : null;
}

/**
 * Hook to sync tenant context with URL
 * Automatically updates tenant context when URL changes
 */
export function useSyncTenantWithUrl(userId: string | undefined) {
  const pathname = usePathname();
  const { tenantContext, setTenantContext } = useTenantContext();
  const orgSlug = useOrganizationSlugFromPath();
  const { organizations } = useOrganizations();

  useEffect(() => {
    if (!userId || !orgSlug) return;

    // If tenant context already matches, skip
    if (tenantContext?.organization_slug === orgSlug) return;

    // Find organization from fetched organizations
    const organization = organizations.find(org => org.slug === orgSlug);
    if (!organization) {
      console.log(`Organization not found for slug: ${orgSlug}`);
      return;
    }

    // Extract role from pathname
    const pathMatch = pathname?.match(/^\/org\/[^/]+\/([^/]+)/);
    const urlRole = pathMatch ? pathMatch[1] : null;

    if (!urlRole) return;

    // Map URL role to data role
    const roleMap: Record<string, string> = {
      'roditelj': 'parent',
      'moderator': 'moderator',
      'mualim': 'mualim',
      'dijete': 'dijete',
    };

    const mappedRole = roleMap[urlRole] || urlRole;

    // Update tenant context
    setTenantContext({
      organization_id: organization.id,
      organization_slug: organization.slug,
      organization_name: organization.name,
      user_id: userId,
      user_role: mappedRole as 'moderator' | 'mualim' | 'parent' | 'dijete',
      membership_id: '', // TODO: Get from API when available
    });
  }, [pathname, userId, orgSlug, tenantContext, setTenantContext, organizations]);
}

/**
 * Hook for role-based rendering
 */
export function useRoleCheck() {
  const { tenantContext } = useTenantContext();

  const isModerator = tenantContext?.user_role === 'moderator';
  const isMualim = tenantContext?.user_role === 'mualim';
  const isParent = tenantContext?.user_role === 'parent';
  const isStudent = tenantContext?.user_role === 'dijete';

  const hasRole = (role: string | string[]): boolean => {
    if (!tenantContext) return false;

    if (Array.isArray(role)) {
      return role.includes(tenantContext.user_role);
    }
    return tenantContext.user_role === role;
  };

  return {
    isModerator,
    isMualim,
    isParent,
    isStudent,
    hasRole,
  };
}
