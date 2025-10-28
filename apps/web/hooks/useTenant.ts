/**
 * Re-export tenant hooks from lib/tenant/hooks
 * Centralized access to all tenant-related hooks
 */

export {
  useTenant,
  useOrganizationSwitcher,
  useUserOrganizations,
  useTenantAccess,
  useOrganizationSlugFromPath,
  useSyncTenantWithUrl,
  useRoleCheck,
} from '@/lib/tenant/hooks';
