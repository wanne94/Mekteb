/**
 * Helper funkcije za mobile aplikaciju
 */

/**
 * Format datuma u citljiv string
 * @param date - Date string ili Date objekt
 * @param options - Intl.DateTimeFormatOptions za customizaciju
 * @returns Formatiran datum string
 */
export function formatDate(
  date: string | Date,
  options?: Intl.DateTimeFormatOptions
): string {
  const dateObj = typeof date === "string" ? new Date(date) : date;

  // Check if date is valid
  if (isNaN(dateObj.getTime())) {
    return "Nevazeci datum";
  }

  const defaultOptions: Intl.DateTimeFormatOptions = {
    day: "numeric",
    month: "long",
    year: "numeric",
    ...options,
  };

  return dateObj.toLocaleDateString("bs-BA", defaultOptions);
}

/**
 * Format datuma u kratki format (DD.MM.YYYY)
 * @param date - Date string ili Date objekt
 * @returns Kratki datum string
 */
export function formatDateShort(date: string | Date): string {
  const dateObj = typeof date === "string" ? new Date(date) : date;

  if (isNaN(dateObj.getTime())) {
    return "Nevazeci datum";
  }

  const day = dateObj.getDate().toString().padStart(2, "0");
  const month = (dateObj.getMonth() + 1).toString().padStart(2, "0");
  const year = dateObj.getFullYear();

  return `${day}.${month}.${year}`;
}

/**
 * Format vremena (HH:MM)
 * @param date - Date string ili Date objekt
 * @returns Vrijeme string
 */
export function formatTime(date: string | Date): string {
  const dateObj = typeof date === "string" ? new Date(date) : date;

  if (isNaN(dateObj.getTime())) {
    return "Nevazece vrijeme";
  }

  return dateObj.toLocaleTimeString("bs-BA", {
    hour: "2-digit",
    minute: "2-digit",
  });
}

/**
 * Get relative time string (npr. "prije 5 minuta")
 * @param date - Date string ili Date objekt
 * @returns Relativni vrijeme string
 */
export function getRelativeTime(date: string | Date): string {
  const dateObj = typeof date === "string" ? new Date(date) : date;

  if (isNaN(dateObj.getTime())) {
    return "Nevazeci datum";
  }

  const now = new Date();
  const diffMs = now.getTime() - dateObj.getTime();
  const diffMinutes = Math.floor(diffMs / (1000 * 60));
  const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

  if (diffMinutes < 1) {
    return "Upravo sada";
  } else if (diffMinutes < 60) {
    return `Prije ${diffMinutes} ${diffMinutes === 1 ? "minutu" : "minuta"}`;
  } else if (diffHours < 24) {
    return `Prije ${diffHours} ${diffHours === 1 ? "sat" : "sati"}`;
  } else if (diffDays < 7) {
    return `Prije ${diffDays} ${diffDays === 1 ? "dan" : "dana"}`;
  } else {
    return formatDateShort(dateObj);
  }
}

/**
 * Izracunaj progress procenat
 * @param completed - Broj zavrsenih stavki
 * @param total - Ukupan broj stavki
 * @returns Progress procenat (0-100)
 */
export function calculateProgress(completed: number, total: number): number {
  if (total <= 0) return 0;
  const percentage = Math.round((completed / total) * 100);
  return Math.min(100, Math.max(0, percentage)); // Clamp between 0-100
}

/**
 * Generiši inicijale od imena i prezimena
 * @param firstName - Ime
 * @param lastName - Prezime
 * @returns Inicijali (npr. "MH" za "Muhamed Hasic")
 */
export function getInitials(firstName: string, lastName: string): string {
  const first = firstName?.trim().charAt(0).toUpperCase() || "";
  const last = lastName?.trim().charAt(0).toUpperCase() || "";
  return `${first}${last}` || "?";
}

/**
 * Get full name from first and last name
 * @param firstName - Ime
 * @param lastName - Prezime
 * @returns Puno ime
 */
export function getFullName(firstName: string, lastName: string): string {
  return `${firstName || ""} ${lastName || ""}`.trim() || "Nepoznato";
}

/**
 * Truncate text to specified length
 * @param text - Tekst za skracivanje
 * @param maxLength - Maksimalna duzina
 * @returns Skraceni tekst sa "..." na kraju
 */
export function truncateText(text: string, maxLength: number): string {
  if (!text) return "";
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength - 3) + "...";
}

/**
 * Capitalize first letter of string
 * @param str - Input string
 * @returns String sa velikim pocetnim slovom
 */
export function capitalizeFirst(str: string): string {
  if (!str) return "";
  return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
}

/**
 * Check if string is valid email
 * @param email - Email string
 * @returns True if valid email
 */
export function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

/**
 * Generate random color for avatar placeholder
 * @param seed - Seed string (npr. user ID ili ime)
 * @returns Hex color string
 */
export function getAvatarColor(seed: string): string {
  const colors = [
    "#E5A800", // gold (primary)
    "#10b981", // green
    "#f59e0b", // amber
    "#ef4444", // red
    "#8b5cf6", // violet
    "#ec4899", // pink
    "#06b6d4", // cyan
    "#f97316", // orange
  ];

  // Simple hash function
  let hash = 0;
  for (let i = 0; i < seed.length; i++) {
    hash = seed.charCodeAt(i) + ((hash << 5) - hash);
  }

  return colors[Math.abs(hash) % colors.length];
}

/**
 * Format number with thousand separators
 * @param num - Number to format
 * @returns Formatted number string
 */
export function formatNumber(num: number): string {
  return num.toLocaleString("bs-BA");
}

/**
 * Delay execution for specified milliseconds
 * @param ms - Milliseconds to wait
 * @returns Promise that resolves after delay
 */
export function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * Safe JSON parse with fallback
 * @param jsonString - JSON string to parse
 * @param fallback - Fallback value if parse fails
 * @returns Parsed object or fallback
 */
export function safeJsonParse<T>(jsonString: string, fallback: T): T {
  try {
    return JSON.parse(jsonString) as T;
  } catch {
    return fallback;
  }
}

/**
 * Check if value is empty (null, undefined, empty string, empty array/object)
 * @param value - Value to check
 * @returns True if empty
 */
export function isEmpty(value: unknown): boolean {
  if (value === null || value === undefined) return true;
  if (typeof value === "string") return value.trim().length === 0;
  if (Array.isArray(value)) return value.length === 0;
  if (typeof value === "object") return Object.keys(value).length === 0;
  return false;
}
