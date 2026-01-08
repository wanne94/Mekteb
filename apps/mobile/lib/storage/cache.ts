import { MMKV } from "react-native-mmkv";
import { Platform } from "react-native";

/**
 * MMKV Storage Instance for fast, persistent caching
 *
 * Used for:
 * - Offline data caching
 * - App settings
 * - Non-sensitive data storage
 */

// MMKV is not available on web
const isNative = Platform.OS !== "web";

// Create MMKV instance for native platforms
const storage = isNative ? new MMKV({ id: "mekteb-cache" }) : null;

/**
 * Web fallback storage using localStorage
 */
const webCache = {
  getString: (key: string): string | undefined => {
    if (typeof window !== "undefined" && window.localStorage) {
      return window.localStorage.getItem(key) ?? undefined;
    }
    return undefined;
  },
  set: (key: string, value: string | number | boolean): void => {
    if (typeof window !== "undefined" && window.localStorage) {
      window.localStorage.setItem(key, String(value));
    }
  },
  delete: (key: string): void => {
    if (typeof window !== "undefined" && window.localStorage) {
      window.localStorage.removeItem(key);
    }
  },
  getAllKeys: (): string[] => {
    if (typeof window !== "undefined" && window.localStorage) {
      return Object.keys(window.localStorage);
    }
    return [];
  },
  clearAll: (): void => {
    if (typeof window !== "undefined" && window.localStorage) {
      window.localStorage.clear();
    }
  },
};

/**
 * Cache key prefixes for organization
 */
export const CACHE_KEYS = {
  LESSONS: "lessons",
  PROGRESS: "progress",
  NOTIFICATIONS: "notifications",
  MESSAGES: "messages",
  SETTINGS: "settings",
  LAST_SYNC: "last_sync",
} as const;

// ============================================
// String Operations
// ============================================

/**
 * Get a string value from cache
 */
export const getString = (key: string): string | undefined => {
  if (isNative && storage) {
    return storage.getString(key);
  }
  return webCache.getString(key);
};

/**
 * Set a string value in cache
 */
export const setString = (key: string, value: string): void => {
  if (isNative && storage) {
    storage.set(key, value);
  } else {
    webCache.set(key, value);
  }
};

// ============================================
// Number Operations
// ============================================

/**
 * Get a number value from cache
 */
export const getNumber = (key: string): number | undefined => {
  if (isNative && storage) {
    return storage.getNumber(key);
  }
  const value = webCache.getString(key);
  return value ? Number(value) : undefined;
};

/**
 * Set a number value in cache
 */
export const setNumber = (key: string, value: number): void => {
  if (isNative && storage) {
    storage.set(key, value);
  } else {
    webCache.set(key, value);
  }
};

// ============================================
// Boolean Operations
// ============================================

/**
 * Get a boolean value from cache
 */
export const getBoolean = (key: string): boolean | undefined => {
  if (isNative && storage) {
    return storage.getBoolean(key);
  }
  const value = webCache.getString(key);
  return value === "true" ? true : value === "false" ? false : undefined;
};

/**
 * Set a boolean value in cache
 */
export const setBoolean = (key: string, value: boolean): void => {
  if (isNative && storage) {
    storage.set(key, value);
  } else {
    webCache.set(key, value);
  }
};

// ============================================
// Object/JSON Operations
// ============================================

/**
 * Get a JSON object from cache
 */
export const getObject = <T>(key: string): T | undefined => {
  const value = getString(key);
  if (value) {
    try {
      return JSON.parse(value) as T;
    } catch {
      return undefined;
    }
  }
  return undefined;
};

/**
 * Set a JSON object in cache
 */
export const setObject = <T>(key: string, value: T): void => {
  setString(key, JSON.stringify(value));
};

// ============================================
// Utility Operations
// ============================================

/**
 * Delete a key from cache
 */
export const deleteKey = (key: string): void => {
  if (isNative && storage) {
    storage.delete(key);
  } else {
    webCache.delete(key);
  }
};

/**
 * Get all keys in cache
 */
export const getAllKeys = (): string[] => {
  if (isNative && storage) {
    return storage.getAllKeys();
  }
  return webCache.getAllKeys();
};

/**
 * Clear all cache data
 */
export const clearAll = (): void => {
  if (isNative && storage) {
    storage.clearAll();
  } else {
    webCache.clearAll();
  }
};

/**
 * Check if a key exists in cache
 */
export const hasKey = (key: string): boolean => {
  if (isNative && storage) {
    return storage.contains(key);
  }
  return webCache.getString(key) !== undefined;
};

// ============================================
// Cache with Expiration
// ============================================

interface CachedItem<T> {
  data: T;
  timestamp: number;
  expiresIn: number; // milliseconds
}

/**
 * Set an item with expiration time
 */
export const setWithExpiry = <T>(
  key: string,
  value: T,
  expiresInMs: number
): void => {
  const item: CachedItem<T> = {
    data: value,
    timestamp: Date.now(),
    expiresIn: expiresInMs,
  };
  setObject(key, item);
};

/**
 * Get an item if not expired
 */
export const getWithExpiry = <T>(key: string): T | undefined => {
  const item = getObject<CachedItem<T>>(key);
  if (!item) return undefined;

  const isExpired = Date.now() - item.timestamp > item.expiresIn;
  if (isExpired) {
    deleteKey(key);
    return undefined;
  }

  return item.data;
};

// ============================================
// Offline Data Management
// ============================================

/**
 * Cache lessons data for offline access
 */
export const cacheLessons = (
  organizationId: string,
  stepen: number,
  lessons: unknown[]
): void => {
  const key = `${CACHE_KEYS.LESSONS}:${organizationId}:${stepen}`;
  setWithExpiry(key, lessons, 24 * 60 * 60 * 1000); // 24 hours
};

/**
 * Get cached lessons
 */
export const getCachedLessons = <T>(
  organizationId: string,
  stepen: number
): T[] | undefined => {
  const key = `${CACHE_KEYS.LESSONS}:${organizationId}:${stepen}`;
  return getWithExpiry<T[]>(key);
};

/**
 * Cache progress data
 */
export const cacheProgress = (
  organizationId: string,
  studentId: number,
  progress: unknown
): void => {
  const key = `${CACHE_KEYS.PROGRESS}:${organizationId}:${studentId}`;
  setWithExpiry(key, progress, 60 * 60 * 1000); // 1 hour
};

/**
 * Get cached progress
 */
export const getCachedProgress = <T>(
  organizationId: string,
  studentId: number
): T | undefined => {
  const key = `${CACHE_KEYS.PROGRESS}:${organizationId}:${studentId}`;
  return getWithExpiry<T>(key);
};

/**
 * Update last sync timestamp
 */
export const updateLastSync = (): void => {
  setNumber(CACHE_KEYS.LAST_SYNC, Date.now());
};

/**
 * Get last sync timestamp
 */
export const getLastSync = (): number | undefined => {
  return getNumber(CACHE_KEYS.LAST_SYNC);
};

/**
 * Export storage instance for advanced usage
 */
export { storage };
