import { create } from "zustand";
import {
  getAuthToken,
  setAuthToken,
  getUserData,
  setUserData,
  getOrganizationId,
  setOrganizationId,
  clearAllAuthData,
  StoredUserData,
} from "../storage/auth";
import { api } from "../api/client";

/**
 * User role types for mobile app
 */
export type UserRole = "DIJETE" | "RODITELJ";

/**
 * Auth state interface
 */
interface AuthState {
  // State
  user: StoredUserData | null;
  token: string | null;
  organizationId: string | null;
  role: UserRole | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;

  // Actions
  login: (
    user: StoredUserData,
    token: string,
    organizationId: string
  ) => Promise<void>;
  logout: () => Promise<void>;
  checkAuth: () => Promise<void>;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  clearError: () => void;
}

/**
 * Zustand Auth Store
 *
 * Manages authentication state for the mobile app including:
 * - User data
 * - Auth token
 * - Organization ID
 * - Role (DIJETE or RODITELJ)
 */
export const useAuthStore = create<AuthState>((set, get) => ({
  // Initial state
  user: null,
  token: null,
  organizationId: null,
  role: null,
  isAuthenticated: false,
  isLoading: true,
  error: null,

  /**
   * Login user and persist data to secure storage
   */
  login: async (
    user: StoredUserData,
    token: string,
    organizationId: string
  ) => {
    try {
      set({ isLoading: true, error: null });

      // Persist to secure storage
      await Promise.all([
        setAuthToken(token),
        setUserData(user),
        setOrganizationId(organizationId),
      ]);

      // Update state
      set({
        user,
        token,
        organizationId,
        role: user.role,
        isAuthenticated: true,
        isLoading: false,
      });
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Login failed";
      set({ error: message, isLoading: false });
      throw error;
    }
  },

  /**
   * Logout user and clear all stored data
   */
  logout: async () => {
    try {
      set({ isLoading: true });

      // Clear all secure storage
      await clearAllAuthData();

      // Reset state
      set({
        user: null,
        token: null,
        organizationId: null,
        role: null,
        isAuthenticated: false,
        isLoading: false,
        error: null,
      });
    } catch (error) {
      console.error("Logout error:", error);
      // Still clear state even if storage clear fails
      set({
        user: null,
        token: null,
        organizationId: null,
        role: null,
        isAuthenticated: false,
        isLoading: false,
      });
    }
  },

  /**
   * Check if user is authenticated by reading from secure storage
   * Called on app startup to restore session
   */
  checkAuth: async () => {
    try {
      set({ isLoading: true, error: null });

      // Read from secure storage
      const [token, userData, organizationId] = await Promise.all([
        getAuthToken(),
        getUserData(),
        getOrganizationId(),
      ]);

      // If we have all required data, user is authenticated
      if (token && userData && organizationId) {
        // Optionally verify token with API
        try {
          // Verify the token is still valid
          await api.get("/mobile/auth/verify");

          set({
            user: userData,
            token,
            organizationId,
            role: userData.role,
            isAuthenticated: true,
            isLoading: false,
          });
        } catch {
          // Token is invalid, clear everything
          await clearAllAuthData();
          set({
            user: null,
            token: null,
            organizationId: null,
            role: null,
            isAuthenticated: false,
            isLoading: false,
          });
        }
      } else {
        // No stored auth data
        set({
          user: null,
          token: null,
          organizationId: null,
          role: null,
          isAuthenticated: false,
          isLoading: false,
        });
      }
    } catch (error) {
      console.error("Check auth error:", error);
      set({
        isAuthenticated: false,
        isLoading: false,
        error: "Failed to check authentication",
      });
    }
  },

  /**
   * Set loading state
   */
  setLoading: (loading: boolean) => {
    set({ isLoading: loading });
  },

  /**
   * Set error message
   */
  setError: (error: string | null) => {
    set({ error });
  },

  /**
   * Clear error message
   */
  clearError: () => {
    set({ error: null });
  },
}));

/**
 * Selector hooks for specific pieces of state
 */
export const useUser = () => useAuthStore((state) => state.user);
export const useIsAuthenticated = () =>
  useAuthStore((state) => state.isAuthenticated);
export const useUserRole = () => useAuthStore((state) => state.role);
export const useOrganizationId = () =>
  useAuthStore((state) => state.organizationId);
export const useAuthLoading = () => useAuthStore((state) => state.isLoading);
export const useAuthError = () => useAuthStore((state) => state.error);
