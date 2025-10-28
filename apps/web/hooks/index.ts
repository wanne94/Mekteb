/**
 * Central export for all custom hooks
 */

// Auth hooks
export { useAuth } from './useAuth';

// Tenant hooks
export {
  useTenant,
  useOrganizationSwitcher,
  useUserOrganizations,
  useTenantAccess,
  useOrganizationSlugFromPath,
  useSyncTenantWithUrl,
  useRoleCheck,
} from './useTenant';

// Utility hooks
export { useLocalStorage } from './useLocalStorage';
