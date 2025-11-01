import {
  getOrganizationBySlug,
  getMembershipByUserAndOrg,
  getUserById,
  type TenantContext,
} from '@mekteb/shared';

/**
 * Extract organization slug from pathname
 * Matches pattern: /org/{slug}/...
 */
export function extractOrgSlugFromPath(pathname: string): string | null {
  const match = pathname.match(/^\/org\/([^/]+)/);
  return match ? match[1] : null;
}

/**
 * Extract role from pathname
 * Matches pattern: /org/{slug}/{role}/...
 */
export function extractRoleFromPath(pathname: string): string | null {
  const match = pathname.match(/^\/org\/[^/]+\/([^/]+)/);
  return match ? match[1] : null;
}

/**
 * Map URL role segment to data role
 * Converts URL-friendly names (e.g., "roditelj") to database role names (e.g., "parent")
 */
export function mapUrlRoleToDataRole(urlRole: string): string {
  const roleMap: Record<string, string> = {
    'roditelj': 'parent',
    'moderator': 'moderator',
    'mualim': 'mualim',
    'dijete': 'dijete',
  };
  return roleMap[urlRole] || urlRole;
}

/**
 * Build organization path
 */
export function buildOrgPath(orgSlug: string, role: string, subpath: string = ''): string {
  const base = `/org/${orgSlug}/${role}`;
  return subpath ? `${base}/${subpath}` : base;
}

/**
 * Check if pathname is an organization route
 */
export function isOrganizationRoute(pathname: string): boolean {
  return pathname.startsWith('/org/');
}

/**
 * Check if pathname is super admin route
 */
export function isSuperAdminRoute(pathname: string): boolean {
  return pathname.startsWith('/super-admin');
}

/**
 * Check if pathname is a public route
 */
export function isPublicRoute(pathname: string): boolean {
  const publicRoutes = ['/', '/login', '/choose-organization', '/o-nama', '/predmeti', '/nivoi'];
  return publicRoutes.includes(pathname);
}

/**
 * Validate user access to organization route
 * Returns error message if access denied, null if allowed
 */
export function validateTenantAccess(
  userId: string,
  orgSlug: string,
  requiredRole?: string
): string | null {
  // Get organization
  const organization = getOrganizationBySlug(orgSlug);
  if (!organization) {
    return `Organization not found: ${orgSlug}`;
  }

  // Check if organization is active
  if (organization.status !== 'active') {
    return `Organization is not active: ${organization.name}`;
  }

  // Check user
  const user = getUserById(userId);
  if (!user) {
    return 'User not found';
  }

  // Super admin has access to everything
  if (user.global_role === 'super_admin') {
    return null;
  }

  // Check membership
  const membership = getMembershipByUserAndOrg(userId, organization.id);
  if (!membership) {
    return `User does not have access to organization: ${organization.name}`;
  }

  // Check if membership is active
  if (membership.status !== 'active') {
    return `User membership is not active in organization: ${organization.name}`;
  }

  // If specific role required, check it
  if (requiredRole && membership.role !== requiredRole) {
    return `User does not have required role (${requiredRole}) in organization: ${organization.name}`;
  }

  return null; // Access granted
}

/**
 * Create tenant context from user and organization
 */
export function createTenantContext(userId: string, orgSlug: string): TenantContext | null {
  const organization = getOrganizationBySlug(orgSlug);
  if (!organization) return null;

  const membership = getMembershipByUserAndOrg(userId, organization.id);
  if (!membership) return null;

  return {
    organization_id: organization.id,
    organization_slug: organization.slug,
    organization_name: organization.name,
    user_id: userId,
    user_role: membership.role,
    membership_id: membership.id,
  };
}

/**
 * Get default redirect path for user role
 */
export function getDefaultPathForRole(
  orgSlug: string,
  role: 'moderator' | 'mualim' | 'parent' | 'dijete'
): string {
  const rolePathMap = {
    moderator: 'moderator/dashboard',
    mualim: 'mualim/dashboard',
    parent: 'roditelj/djeca',
    dijete: 'dijete/dashboard',
  };

  const subpath = rolePathMap[role] || 'dashboard';
  return `/org/${orgSlug}/${subpath}`;
}

/**
 * Get default redirect path for super admin
 */
export function getSuperAdminDefaultPath(): string {
  return '/super-admin/organizations';
}

/**
 * Parse session from cookie value
 */
export interface SessionData {
  userId: string;
  email: string;
  role?: string; // Legacy role (for backward compatibility)
  global_role?: 'super_admin' | 'user';
}

export function parseSession(cookieValue: string): SessionData | null {
  try {
    const parsed = JSON.parse(cookieValue);
    return parsed;
  } catch (error) {
    console.error('Failed to parse session:', error);
    return null;
  }
}

/**
 * Format organization display name
 */
export function formatOrganizationName(name: string): string {
  return name;
}

/**
 * Format role display name
 */
export function formatRoleName(role: string): string {
  const roleNames: Record<string, string> = {
    moderator: 'Moderator',
    mualim: 'Mualim',
    parent: 'Roditelj',
    dijete: 'Učenik',
    super_admin: 'Super Admin',
  };

  return roleNames[role] || role;
}
