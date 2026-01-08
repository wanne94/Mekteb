import * as SecureStore from "expo-secure-store";
import { Platform } from "react-native";

/**
 * Secure Storage Keys
 */
const STORAGE_KEYS = {
  AUTH_TOKEN: "mekteb_auth_token",
  REFRESH_TOKEN: "mekteb_refresh_token",
  USER_DATA: "mekteb_user_data",
  ORGANIZATION_ID: "mekteb_organization_id",
} as const;

/**
 * Check if SecureStore is available (not available on web)
 */
const isSecureStoreAvailable = Platform.OS !== "web";

/**
 * Fallback storage for web (uses localStorage)
 * NOTE: This is less secure, only use for development
 */
const webStorage = {
  getItem: async (key: string): Promise<string | null> => {
    if (typeof window !== "undefined" && window.localStorage) {
      return window.localStorage.getItem(key);
    }
    return null;
  },
  setItem: async (key: string, value: string): Promise<void> => {
    if (typeof window !== "undefined" && window.localStorage) {
      window.localStorage.setItem(key, value);
    }
  },
  deleteItem: async (key: string): Promise<void> => {
    if (typeof window !== "undefined" && window.localStorage) {
      window.localStorage.removeItem(key);
    }
  },
};

/**
 * Get item from secure storage
 */
const getSecureItem = async (key: string): Promise<string | null> => {
  try {
    if (isSecureStoreAvailable) {
      return await SecureStore.getItemAsync(key);
    }
    return await webStorage.getItem(key);
  } catch (error) {
    console.error(`Error getting secure item ${key}:`, error);
    return null;
  }
};

/**
 * Set item in secure storage
 */
const setSecureItem = async (key: string, value: string): Promise<void> => {
  try {
    if (isSecureStoreAvailable) {
      await SecureStore.setItemAsync(key, value);
    } else {
      await webStorage.setItem(key, value);
    }
  } catch (error) {
    console.error(`Error setting secure item ${key}:`, error);
    throw error;
  }
};

/**
 * Delete item from secure storage
 */
const deleteSecureItem = async (key: string): Promise<void> => {
  try {
    if (isSecureStoreAvailable) {
      await SecureStore.deleteItemAsync(key);
    } else {
      await webStorage.deleteItem(key);
    }
  } catch (error) {
    console.error(`Error deleting secure item ${key}:`, error);
  }
};

// ============================================
// Auth Token Management
// ============================================

/**
 * Get the stored authentication token
 */
export const getAuthToken = async (): Promise<string | null> => {
  return await getSecureItem(STORAGE_KEYS.AUTH_TOKEN);
};

/**
 * Store authentication token securely
 */
export const setAuthToken = async (token: string): Promise<void> => {
  await setSecureItem(STORAGE_KEYS.AUTH_TOKEN, token);
};

/**
 * Remove authentication token
 */
export const removeAuthToken = async (): Promise<void> => {
  await deleteSecureItem(STORAGE_KEYS.AUTH_TOKEN);
};

// ============================================
// Refresh Token Management
// ============================================

/**
 * Get the stored refresh token
 */
export const getRefreshToken = async (): Promise<string | null> => {
  return await getSecureItem(STORAGE_KEYS.REFRESH_TOKEN);
};

/**
 * Store refresh token securely
 */
export const setRefreshToken = async (token: string): Promise<void> => {
  await setSecureItem(STORAGE_KEYS.REFRESH_TOKEN, token);
};

/**
 * Remove refresh token
 */
export const removeRefreshToken = async (): Promise<void> => {
  await deleteSecureItem(STORAGE_KEYS.REFRESH_TOKEN);
};

// ============================================
// User Data Management
// ============================================

export interface StoredUserData {
  id: number;
  email: string;
  firstName: string;
  lastName: string;
  role: "DIJETE" | "RODITELJ";
  organizationId: string;
  profileImage?: string;
}

/**
 * Get stored user data
 */
export const getUserData = async (): Promise<StoredUserData | null> => {
  const data = await getSecureItem(STORAGE_KEYS.USER_DATA);
  if (data) {
    try {
      return JSON.parse(data) as StoredUserData;
    } catch {
      return null;
    }
  }
  return null;
};

/**
 * Store user data
 */
export const setUserData = async (user: StoredUserData): Promise<void> => {
  await setSecureItem(STORAGE_KEYS.USER_DATA, JSON.stringify(user));
};

/**
 * Remove user data
 */
export const removeUserData = async (): Promise<void> => {
  await deleteSecureItem(STORAGE_KEYS.USER_DATA);
};

// ============================================
// Organization ID Management
// ============================================

/**
 * Get stored organization ID
 */
export const getOrganizationId = async (): Promise<string | null> => {
  return await getSecureItem(STORAGE_KEYS.ORGANIZATION_ID);
};

/**
 * Store organization ID
 */
export const setOrganizationId = async (id: string): Promise<void> => {
  await setSecureItem(STORAGE_KEYS.ORGANIZATION_ID, id);
};

/**
 * Remove organization ID
 */
export const removeOrganizationId = async (): Promise<void> => {
  await deleteSecureItem(STORAGE_KEYS.ORGANIZATION_ID);
};

// ============================================
// Clear All Auth Data
// ============================================

/**
 * Clear all authentication related data
 * Used during logout
 */
export const clearAllAuthData = async (): Promise<void> => {
  await Promise.all([
    removeAuthToken(),
    removeRefreshToken(),
    removeUserData(),
    removeOrganizationId(),
  ]);
};
