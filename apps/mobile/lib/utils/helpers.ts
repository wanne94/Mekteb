/**
 * Helper functions for mobile application
 *
 * Re-export from @mekteb/shared package
 * Keep this file for backward compatibility
 */

// Date utilities
export {
  formatDate,
  formatDateShort,
  formatTime,
  getRelativeTime,
  formatDateTime,
  formatDateFull,
  formatDateStandard,
  convertDateToISO,
  convertISOToDate,
  isValidDate,
  calculateAge,
} from '@mekteb/shared';

// String utilities
export {
  getInitials,
  getFullName,
  truncateText,
  capitalizeFirst,
} from '@mekteb/shared';

// Validation utilities
export {
  isValidEmail,
  isEmpty,
} from '@mekteb/shared';

// General helpers
export {
  getAvatarColor,
  formatNumber,
  delay,
  safeJsonParse,
  calculateProgress,
} from '@mekteb/shared';
