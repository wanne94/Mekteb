'use client';

import { useEffect, useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { useTenantContext } from './context';
import {
  getOrganizationBySlug,
  getMembershipByUserAndOrg,
  getMembershipsByUserId,
  getOrganizationsForUser,
  getUserById,
  type Organization,
  type OrganizationMembership,
} from '@mekteb/shared/data/multitenancy';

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
  const pathname = usePathname();
  const { tenantContext, setTenantContext } = useTenantContext();

  const switchOrganization = (organizationSlug: string) => {
    // Parse current role from pathname if possible
    const currentRole = tenantContext?.user_role;

    if (!currentRole) {
      console.error('Cannot switch organization: no current role');
      return;
    }

    // Build new path with new organization slug
    const newPath = `/org/${organizationSlug}/${currentRole}`;
    router.push(newPath);
  };

  return { switchOrganization };
}

/**
 * Hook to get user's organizations
 */
export function useUserOrganizations(userId: string | undefined) {
  const [organizations, setOrganizations] = useState<Organization[]>([]);
  const [memberships, setMemberships] = useState<OrganizationMembership[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!userId) {
      setOrganizations([]);
      setMemberships([]);
      setIsLoading(false);
      return;
    }

    try {
      const userOrgs = getOrganizationsForUser(userId);
      const userMemberships = getMembershipsByUserId(userId);
      setOrganizations(userOrgs);
      setMemberships(userMemberships);
    } catch (error) {
      console.error('Failed to load user organizations:', error);
      setOrganizations([]);
      setMemberships([]);
    } finally {
      setIsLoading(false);
    }
  }, [userId]);

  return { organizations, memberships, isLoading };
}

/**
 * Hook to validate tenant access
 */
export function useTenantAccess() {
  const { tenantContext } = useTenantContext();
  const pathname = usePathname();

  const hasAccess = (requiredRole?: string): boolean => {
    if (!tenantContext) return false;

    // Super admin has access to everything
    const user = getUserById(tenantContext.user_id);
    if (user?.global_role === 'super_admin') return true;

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
    return hasAccess(routeRole);
  };

  return { hasAccess, canAccessRoute };
}

/**
 * Hook to extract organization slug from current pathname
 */
export function useOrganizationSlugFromPath(): string | null {
  const pathname = usePathname();

  // Match pattern: /org/{slug}/...
  const match = pathname.match(/^\/org\/([^/]+)/);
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

  useEffect(() => {
    if (!userId || !orgSlug) return;

    // If tenant context already matches, skip
    if (tenantContext?.organization_slug === orgSlug) return;

    // Get organization from slug
    const organization = getOrganizationBySlug(orgSlug);
    if (!organization) {
      console.error(`Organization not found for slug: ${orgSlug}`);
      return;
    }

    // Get user's membership in this organization
    const membership = getMembershipByUserAndOrg(userId, organization.id);
    if (!membership) {
      console.error(`User ${userId} has no membership in organization ${organization.id}`);
      return;
    }

    // Update tenant context
    setTenantContext({
      organization_id: organization.id,
      organization_slug: organization.slug,
      organization_name: organization.name,
      user_id: userId,
      user_role: membership.role,
      membership_id: membership.id,
    });
  }, [pathname, userId, orgSlug, tenantContext, setTenantContext]);
}

/**
 * Hook for role-based rendering
 */
export function useRoleCheck() {
  const { tenantContext } = useTenantContext();

  const isModerator = tenantContext?.user_role === 'moderator';
  const isMualim = tenantContext?.user_role === 'mualim';
  const isParent = tenantContext?.user_role === 'parent';
  const isStudent = tenantContext?.user_role === 'student';

  const hasRole = (role: string | string[]): boolean => {
    if (!tenantContext) return false;

    const user = getUserById(tenantContext.user_id);
    if (user?.global_role === 'super_admin') return true;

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
