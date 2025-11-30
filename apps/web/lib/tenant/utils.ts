import type { TenantContext } from '@/types/tenant';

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
 * NOTE: This is now a placeholder - actual validation should be done via API/NextAuth
 */
export async function validateTenantAccess(
  userId: string,
  orgSlug: string,
  requiredRole?: string
): Promise<string | null> {
  // TODO: Implement actual API validation
  // For now, return null (allow access) and let middleware/API handle validation
  console.log('validateTenantAccess called with:', { userId, orgSlug, requiredRole });
  return null;
}

/**
 * Create tenant context from user and organization
 * NOTE: This is now a placeholder - actual context should be created via API
 */
export async function createTenantContext(userId: string, orgSlug: string): Promise<TenantContext | null> {
  // TODO: Implement actual API call to get tenant context
  console.log('createTenantContext called with:', { userId, orgSlug });
  return null;
}

/**
 * Get default redirect path for user role
 */
export function getDefaultPathForRole(
  orgSlug: string,
  role: 'moderator' | 'mualim' | 'parent' | 'dijete'
): string {
  const rolePathMap = {
    moderator: 'moderator',
    mualim: 'mualim',
    parent: 'roditelj',
    dijete: 'dijete',
  };

  const subpath = rolePathMap[role] || 'dashboard';
  return `/org/${orgSlug}/${subpath}`;
}

/**
 * Get default redirect path for super admin
 */
export function getSuperAdminDefaultPath(): string {
  return '/super-admin';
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
