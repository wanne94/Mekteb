/**
 * String utility functions for both web and mobile applications
 */

/**
 * Generate initials from first and last name
 * @param firstName - First name
 * @param lastName - Last name
 * @returns Initials (e.g., "MH" for "Muhamed Hasic")
 */
export function getInitials(firstName: string, lastName: string): string {
  const first = firstName?.trim().charAt(0).toUpperCase() || '';
  const last = lastName?.trim().charAt(0).toUpperCase() || '';
  return `${first}${last}` || '?';
}

/**
 * Get full name from first and last name
 * @param firstName - First name
 * @param lastName - Last name
 * @returns Full name
 */
export function getFullName(firstName: string, lastName: string): string {
  return `${firstName || ''} ${lastName || ''}`.trim() || 'Nepoznato';
}

/**
 * Truncate text to specified length
 * @param text - Text to truncate
 * @param maxLength - Maximum length
 * @returns Truncated text with "..." at the end
 */
export function truncateText(text: string, maxLength: number): string {
  if (!text) return '';
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength - 3) + '...';
}

/**
 * Capitalize first letter of string
 * @param str - Input string
 * @returns String with capitalized first letter
 */
export function capitalizeFirst(str: string): string {
  if (!str) return '';
  return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
}

/**
 * Capitalize first letter of each word
 * @param str - Input string
 * @returns String with each word capitalized
 */
export function capitalizeWords(str: string): string {
  if (!str) return '';
  return str
    .split(' ')
    .map((word) => capitalizeFirst(word))
    .join(' ');
}

/**
 * Remove diacritics (special characters) from string
 * Useful for search/filter operations
 * @param str - Input string
 * @returns String without diacritics
 */
export function removeDiacritics(str: string): string {
  if (!str) return '';
  return str.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
}

/**
 * Slugify string (convert to URL-friendly format)
 * @param str - Input string
 * @returns Slugified string
 */
export function slugify(str: string): string {
  if (!str) return '';
  return removeDiacritics(str)
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '');
}
