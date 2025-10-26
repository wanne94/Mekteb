// Multitenancy Mock Data - Main Export

export * from './organizations';
export * from './users';
export * from './memberships';

import { organizations, getOrganizationById, getOrganizationBySlug } from './organizations';
import { userAccounts, getUserById, getUserByEmail } from './users';
import {
  organizationMemberships,
  getMembershipsByUserId,
  getMembershipsByOrganizationId,
  getMembershipByUserAndOrg,
  getUsersByRole,
} from './memberships';

// Re-export everything for convenience
export {
  organizations,
  getOrganizationById,
  getOrganizationBySlug,
  userAccounts,
  getUserById,
  getUserByEmail,
  organizationMemberships,
  getMembershipsByUserId,
  getMembershipsByOrganizationId,
  getMembershipByUserAndOrg,
  getUsersByRole,
};

// ==================== TENANT-AWARE HELPER FUNCTIONS ====================

/**
 * Get all user accounts that belong to a specific organization
 */
export const getUserAccountsByOrganization = (organizationId: string) => {
  const memberships = getMembershipsByOrganizationId(organizationId);
  const userIds = memberships.map(m => m.user_id);
  return userAccounts.filter(user => userIds.includes(user.id));
};

/**
 * Get all organizations a user belongs to
 */
export const getOrganizationsForUser = (userId: string) => {
  const memberships = getMembershipsByUserId(userId);
  const orgIds = memberships.map(m => m.organization_id);
  return organizations.filter(org => orgIds.includes(org.id));
};

/**
 * Check if user has access to an organization
 */
export const userHasAccessToOrg = (userId: string, orgId: string): boolean => {
  const membership = getMembershipByUserAndOrg(userId, orgId);
  return membership !== undefined;
};

/**
 * Check if user has a specific role in an organization
 */
export const userHasRole = (
  userId: string,
  orgId: string,
  role: 'moderator' | 'mualim' | 'parent' | 'student'
): boolean => {
  const membership = getMembershipByUserAndOrg(userId, orgId);
  return membership?.role === role;
};

/**
 * Check if user is moderator or has higher privileges
 */
export const userIsModerator = (userId: string, orgId: string): boolean => {
  const user = getUserById(userId);
  if (user?.global_role === 'super_admin') return true;
  return userHasRole(userId, orgId, 'moderator');
};

/**
 * Check if user is super admin
 */
export const userIsSuperAdmin = (userId: string): boolean => {
  const user = getUserById(userId);
  return user?.global_role === 'super_admin';
};

/**
 * Get user's role in a specific organization
 */
export const getUserRoleInOrg = (
  userId: string,
  orgId: string
): 'moderator' | 'mualim' | 'parent' | 'student' | null => {
  const membership = getMembershipByUserAndOrg(userId, orgId);
  return membership?.role || null;
};

/**
 * Get all students for a parent in an organization
 */
export const getChildrenForParent = (userId: string, orgId: string) => {
  const membership = getMembershipByUserAndOrg(userId, orgId);
  if (!membership || membership.role !== 'parent') return [];

  const childrenIds = membership.metadata?.childrenIds || [];
  return childrenIds.map(childId => getUserById(childId)).filter(Boolean);
};

/**
 * Get parent of a student in an organization
 */
export const getParentForStudent = (userId: string, orgId: string) => {
  const membership = getMembershipByUserAndOrg(userId, orgId);
  if (!membership || membership.role !== 'student') return null;

  const parentId = membership.metadata?.parentId;
  return parentId ? getUserById(parentId) : null;
};

/**
 * Get all students for a mualim in an organization
 */
export const getStudentsForMualim = (userId: string, orgId: string) => {
  const membership = getMembershipByUserAndOrg(userId, orgId);
  if (!membership || membership.role !== 'mualim') return [];

  // Get all students in the organization
  const studentMemberships = getUsersByRole(orgId, 'student');

  // Filter by stepen if specified
  const stepenIds = membership.metadata?.stepenIds || [];
  if (stepenIds.length === 0) {
    // If no stepen specified, return all students
    return studentMemberships.map(m => getUserById(m.user_id)).filter(Boolean);
  }

  // Filter students by stepen
  const filteredStudents = studentMemberships.filter(m => {
    const stepen = m.metadata?.stepen;
    return stepen && stepenIds.includes(stepen);
  });

  return filteredStudents.map(m => getUserById(m.user_id)).filter(Boolean);
};

/**
 * Get organization statistics
 */
export const getOrganizationStats = (orgId: string) => {
  const memberships = getMembershipsByOrganizationId(orgId);

  return {
    total_members: memberships.length,
    moderators: memberships.filter(m => m.role === 'moderator').length,
    mualimi: memberships.filter(m => m.role === 'mualim').length,
    parents: memberships.filter(m => m.role === 'parent').length,
    students: memberships.filter(m => m.role === 'student').length,
  };
};
