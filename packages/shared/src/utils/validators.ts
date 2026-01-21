/**
 * Validation utility functions for both web and mobile applications
 */

/**
 * Check if string is valid email
 * @param email - Email string
 * @returns True if valid email
 */
export function isValidEmail(email: string): boolean {
  if (!email) return false;
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email.trim());
}

/**
 * Check if value is empty (null, undefined, empty string, empty array/object)
 * @param value - Value to check
 * @returns True if empty
 */
export function isEmpty(value: unknown): boolean {
  if (value === null || value === undefined) return true;
  if (typeof value === 'string') return value.trim().length === 0;
  if (Array.isArray(value)) return value.length === 0;
  if (typeof value === 'object') return Object.keys(value).length === 0;
  return false;
}

/**
 * Check if string is valid phone number (basic validation)
 * @param phone - Phone string
 * @returns True if valid phone format
 */
export function isValidPhone(phone: string): boolean {
  if (!phone) return false;
  // Allow digits, spaces, +, -, (, )
  const phoneRegex = /^[\d\s+\-()]+$/;
  const cleaned = phone.replace(/[\s\-()]/g, '');
  return phoneRegex.test(phone) && cleaned.length >= 6 && cleaned.length <= 15;
}

/**
 * Check if string is valid URL
 * @param url - URL string
 * @returns True if valid URL
 */
export function isValidUrl(url: string): boolean {
  if (!url) return false;
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
}

/**
 * Check if string contains only letters (including Bosnian characters)
 * @param str - Input string
 * @returns True if only letters
 */
export function isOnlyLetters(str: string): boolean {
  if (!str) return false;
  // Include Bosnian special characters: č, ć, đ, š, ž
  const lettersRegex = /^[a-zA-ZčćđšžČĆĐŠŽ\s]+$/;
  return lettersRegex.test(str);
}

/**
 * Check if string contains only digits
 * @param str - Input string
 * @returns True if only digits
 */
export function isOnlyDigits(str: string): boolean {
  if (!str) return false;
  return /^\d+$/.test(str);
}

/**
 * Validate minimum length
 * @param value - Value to check
 * @param minLength - Minimum length
 * @returns True if value meets minimum length
 */
export function hasMinLength(value: string, minLength: number): boolean {
  if (!value) return false;
  return value.trim().length >= minLength;
}

/**
 * Validate maximum length
 * @param value - Value to check
 * @param maxLength - Maximum length
 * @returns True if value is within maximum length
 */
export function hasMaxLength(value: string, maxLength: number): boolean {
  if (!value) return true;
  return value.length <= maxLength;
}
