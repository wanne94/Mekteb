/**
 * Date utility functions for both web and mobile applications
 * Uses date-fns for consistent formatting across platforms
 */
import { format } from 'date-fns';
import { bs, de } from 'date-fns/locale';

type SupportedLocale = 'bs' | 'de';

/**
 * Get the date-fns locale object from locale string
 */
function getLocale(locale: SupportedLocale = 'bs') {
  return locale === 'de' ? de : bs;
}

/**
 * Convert date from dd.mm.yyyy format to ISO format (yyyy-mm-dd)
 * @param dateString - Date in dd.mm.yyyy format (e.g., "15.03.2010")
 * @returns Date in ISO format (e.g., "2010-03-15")
 */
export function convertDateToISO(dateString: string): string {
  const [day, month, year] = dateString.split('.');
  return `${year}-${month.padStart(2, '0')}-${day.padStart(2, '0')}`;
}

/**
 * Convert date from ISO format (yyyy-mm-dd) to dd.mm.yyyy format
 * @param isoDateString - Date in ISO format (e.g., "2010-03-15")
 * @returns Date in dd.mm.yyyy format (e.g., "15.03.2010")
 */
export function convertISOToDate(isoDateString: string): string {
  const [year, month, day] = isoDateString.split('-');
  return `${day}.${month}.${year}`;
}

/**
 * Format date from ISO format to readable format
 * @param dateInput - Date object, ISO string, or any valid date string
 * @param locale - Locale for formatting: "bs" or "de" (default: "bs")
 * @returns Formatted date (e.g., "15. januar 2024")
 */
export function formatDate(
  dateInput: Date | string,
  locale: SupportedLocale = 'bs'
): string {
  const date = typeof dateInput === 'string' ? new Date(dateInput) : dateInput;

  if (isNaN(date.getTime())) {
    return 'Nevažeći datum';
  }

  return format(date, 'd. MMMM yyyy', { locale: getLocale(locale) });
}

/**
 * Format date and time from ISO format to readable format
 * @param dateInput - Date object, ISO string, or any valid date string
 * @param locale - Locale for formatting: "bs" or "de" (default: "bs")
 * @returns Formatted date and time (e.g., "15. januar 2024, 14:30")
 */
export function formatDateTime(
  dateInput: Date | string,
  locale: SupportedLocale = 'bs'
): string {
  const date = typeof dateInput === 'string' ? new Date(dateInput) : dateInput;

  if (isNaN(date.getTime())) {
    return 'Nevažeći datum';
  }

  return format(date, 'd. MMMM yyyy, HH:mm', { locale: getLocale(locale) });
}

/**
 * Format date to full format with day of week
 * @param dateInput - Date object, ISO string, or any valid date string
 * @param locale - Locale for formatting: "bs" or "de" (default: "bs")
 * @returns Formatted date with day (e.g., "subota, 18. januar 2026")
 */
export function formatDateFull(
  dateInput: Date | string,
  locale: SupportedLocale = 'bs'
): string {
  const date = typeof dateInput === 'string' ? new Date(dateInput) : dateInput;

  if (isNaN(date.getTime())) {
    return 'Nevažeći datum';
  }

  return format(date, 'EEEE, d. MMMM yyyy', { locale: getLocale(locale) });
}

/**
 * Format date to short format dd.mm.yyyy
 * @param dateInput - Date object, ISO string, or any valid date string
 * @returns Date in dd.mm.yyyy format (e.g., "15.03.2024")
 */
export function formatDateShort(dateInput: Date | string): string {
  const date = typeof dateInput === 'string' ? new Date(dateInput) : dateInput;

  if (isNaN(date.getTime())) {
    return 'Nevažeći datum';
  }

  const day = date.getDate().toString().padStart(2, '0');
  const month = (date.getMonth() + 1).toString().padStart(2, '0');
  const year = date.getFullYear();

  return `${day}.${month}.${year}`;
}

/**
 * Standard date format dd.mm.yyyy - flexible version
 * Accepts Date object, ISO string, or any valid date string
 * @param date - Date object or date string
 * @returns Date in dd.mm.yyyy format (e.g., "15.01.2026")
 */
export function formatDateStandard(date: Date | string): string {
  return formatDateShort(date);
}

/**
 * Format time (HH:MM)
 * @param dateInput - Date object, ISO string, or any valid date string
 * @returns Time string (e.g., "14:30")
 */
export function formatTime(dateInput: Date | string): string {
  const date = typeof dateInput === 'string' ? new Date(dateInput) : dateInput;

  if (isNaN(date.getTime())) {
    return 'Nevažeće vrijeme';
  }

  return format(date, 'HH:mm');
}

/**
 * Get relative time string (e.g., "prije 5 minuta")
 * @param dateInput - Date object, ISO string, or any valid date string
 * @returns Relative time string
 */
export function getRelativeTime(dateInput: Date | string): string {
  const date = typeof dateInput === 'string' ? new Date(dateInput) : dateInput;

  if (isNaN(date.getTime())) {
    return 'Nevažeći datum';
  }

  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffMinutes = Math.floor(diffMs / (1000 * 60));
  const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

  if (diffMinutes < 1) {
    return 'Upravo sada';
  } else if (diffMinutes < 60) {
    return `Prije ${diffMinutes} ${diffMinutes === 1 ? 'minutu' : 'minuta'}`;
  } else if (diffHours < 24) {
    return `Prije ${diffHours} ${diffHours === 1 ? 'sat' : 'sati'}`;
  } else if (diffDays < 7) {
    return `Prije ${diffDays} ${diffDays === 1 ? 'dan' : 'dana'}`;
  } else {
    return formatDateShort(date);
  }
}

/**
 * Check if date string is valid (dd.mm.yyyy format)
 * @param dateString - Date in dd.mm.yyyy format
 * @returns true if date is valid, false otherwise
 */
export function isValidDate(dateString: string): boolean {
  const dateRegex = /^(\d{2})\.(\d{2})\.(\d{4})$/;
  if (!dateRegex.test(dateString)) return false;

  const [, day, month, year] = dateString.match(dateRegex) || [];
  const dayNum = parseInt(day, 10);
  const monthNum = parseInt(month, 10);
  const yearNum = parseInt(year, 10);

  // Validate date values
  if (monthNum < 1 || monthNum > 12) return false;
  if (dayNum < 1 || dayNum > 31) return false;
  if (yearNum < 1900 || yearNum > new Date().getFullYear()) return false;

  // Additional check for days in month
  const daysInMonth = new Date(yearNum, monthNum, 0).getDate();
  if (dayNum > daysInMonth) return false;

  return true;
}

/**
 * Calculate age based on date of birth
 * @param dateOfBirth - Date of birth in ISO format or dd.mm.yyyy
 * @returns Age in years
 */
export function calculateAge(dateOfBirth: string): number {
  // If in dd.mm.yyyy format, convert to ISO
  const isoDate = dateOfBirth.includes('.')
    ? convertDateToISO(dateOfBirth)
    : dateOfBirth;

  const birthDate = new Date(isoDate);
  const today = new Date();

  let age = today.getFullYear() - birthDate.getFullYear();
  const monthDiff = today.getMonth() - birthDate.getMonth();

  if (
    monthDiff < 0 ||
    (monthDiff === 0 && today.getDate() < birthDate.getDate())
  ) {
    age--;
  }

  return age;
}
