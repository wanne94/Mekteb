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

  // Internal state for race condition prevention
  _checkingAuth: boolean;
  _authCheckAborted: boolean;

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
 *
 * Includes race condition prevention for concurrent checkAuth calls.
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

  // Internal state
  _checkingAuth: false,
  _authCheckAborted: false,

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
        _checkingAuth: false,
        _authCheckAborted: false,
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
      // Abort any ongoing auth check
      set({
        isLoading: true,
        _checkingAuth: false,
        _authCheckAborted: true,
      });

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
        _checkingAuth: false,
        _authCheckAborted: false,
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
        _checkingAuth: false,
        _authCheckAborted: false,
      });
    }
  },

  /**
   * Check if user is authenticated by reading from secure storage
   * Called on app startup to restore session
   *
   * This method includes protection against race conditions:
   * - Prevents concurrent checkAuth calls
   * - Aborts if logout is called during execution
   */
  checkAuth: async () => {
    const state = get();

    // Prevent concurrent checkAuth calls
    if (state._checkingAuth) {
      console.log("checkAuth already in progress, skipping...");
      return;
    }

    try {
      set({
        isLoading: true,
        error: null,
        _checkingAuth: true,
        _authCheckAborted: false,
      });

      // Read from secure storage
      const [token, userData, organizationId] = await Promise.all([
        getAuthToken(),
        getUserData(),
        getOrganizationId(),
      ]);

      // Check if aborted (e.g., logout called)
      if (get()._authCheckAborted || !get()._checkingAuth) {
        console.log("checkAuth aborted");
        return;
      }

      // If we have all required data, verify with server
      if (token && userData && organizationId) {
        try {
          // Verify the token is still valid
          await api.get("/mobile/auth/verify");

          // Check again if aborted after API call
          if (get()._authCheckAborted || !get()._checkingAuth) {
            console.log("checkAuth aborted after verify");
            return;
          }

          set({
            user: userData,
            token,
            organizationId,
            role: userData.role,
            isAuthenticated: true,
            isLoading: false,
            _checkingAuth: false,
          });
        } catch {
          // Check if aborted
          if (get()._authCheckAborted || !get()._checkingAuth) {
            return;
          }

          // Token is invalid, clear everything
          await clearAllAuthData();

          set({
            user: null,
            token: null,
            organizationId: null,
            role: null,
            isAuthenticated: false,
            isLoading: false,
            _checkingAuth: false,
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
          _checkingAuth: false,
        });
      }
    } catch (error) {
      console.error("Check auth error:", error);

      // Only update state if not aborted
      if (!get()._authCheckAborted && get()._checkingAuth) {
        set({
          isAuthenticated: false,
          isLoading: false,
          error: "Failed to check authentication",
          _checkingAuth: false,
        });
      }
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
