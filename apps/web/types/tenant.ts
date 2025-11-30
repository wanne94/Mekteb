/**
 * Tenant Types
 *
 * Tipovi za multi-tenancy sistem
 */

export type OrganizationRole = 'moderator' | 'mualim' | 'parent' | 'dijete';

export interface TenantContext {
  organization_id: string;
  organization_slug: string;
  organization_name: string;
  user_id: string;
  user_role: OrganizationRole;
  membership_id: string;
}

export interface OrganizationMembership {
  id: string;
  userId: string;
  organizationId: string;
  role: OrganizationRole;
  status: 'active' | 'inactive' | 'pending';
  joinedAt: string;
}
