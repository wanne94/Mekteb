import axios, {
  AxiosInstance,
  AxiosError,
  InternalAxiosRequestConfig,
} from "axios";
import Constants from "expo-constants";
import { Platform } from "react-native";
import {
  getAuthToken,
  setAuthToken,
  getRefreshToken,
  removeAuthToken,
  removeRefreshToken,
  clearAllAuthData,
} from "@/lib/storage/auth";

/**
 * Custom API Error class
 */
export class ApiError extends Error {
  constructor(
    message: string,
    public status: number,
    public statusText: string,
    public data?: unknown
  ) {
    super(message);
    this.name = "ApiError";
  }
}

/**
 * Token refresh state management
 */
let isRefreshing = false;
let failedQueue: Array<{
  resolve: (token: string) => void;
  reject: (error: Error) => void;
}> = [];

/**
 * Process queued requests after token refresh
 */
const processQueue = (error: Error | null, token: string | null) => {
  failedQueue.forEach((prom) => {
    if (error) {
      prom.reject(error);
    } else {
      prom.resolve(token!);
    }
  });
  failedQueue = [];
};

/**
 * Get the API base URL from environment
 */
const getBaseUrl = (): string => {
  // Check for environment variable first (from app.config.js)
  const envUrl = Constants.expoConfig?.extra?.apiUrl;
  if (envUrl) {
    console.log(`📡 API Base URL (from config): ${envUrl}`);
    return envUrl;
  }

  // Development fallback
  if (__DEV__) {
    // For Android emulator, use 10.0.2.2 instead of localhost
    // For iOS simulator, localhost works
    const devUrl =
      Platform.OS === "android"
        ? "http://10.0.2.2:3000/api"
        : "http://localhost:3000/api";

    console.log(`📡 API Base URL (dev fallback): ${devUrl}`);
    console.warn(
      "⚠️ Using fallback API URL. Configure 'apiUrl' in app.config.js for better control."
    );
    return devUrl;
  }

  // Production URL - must be configured via environment
  const prodUrl = process.env.EXPO_PUBLIC_API_URL;
  if (prodUrl) {
    console.log(`📡 API Base URL (production): ${prodUrl}`);
    return prodUrl;
  }

  // Final fallback
  console.error(
    "❌ No API URL configured! Set EXPO_PUBLIC_API_URL for production."
  );
  throw new Error("API URL is not configured for production");
};

/**
 * Refresh the access token using refresh token
 */
const refreshAccessToken = async (): Promise<string> => {
  const refreshToken = await getRefreshToken();

  if (!refreshToken) {
    throw new Error("No refresh token available");
  }

  try {
    // Use a separate axios instance to avoid interceptor loops
    const response = await axios.post(`${getBaseUrl()}/mobile/auth/refresh`, {
      refreshToken,
    });

    const { token } = response.data;

    if (!token) {
      throw new Error("No token in refresh response");
    }

    // Store the new token
    await setAuthToken(token);

    return token;
  } catch (error) {
    // Clear all auth data on refresh failure
    await clearAllAuthData();
    throw error;
  }
};

/**
 * Create Axios instance with default configuration
 */
const createApiClient = (): AxiosInstance => {
  const client = axios.create({
    baseURL: getBaseUrl(),
    timeout: 30000, // 30 seconds
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
  });

  // Request interceptor - Add auth token to requests
  client.interceptors.request.use(
    async (config: InternalAxiosRequestConfig) => {
      const token = await getAuthToken();
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
      return config;
    },
    (error) => {
      return Promise.reject(error);
    }
  );

  // Response interceptor - Handle errors and token refresh
  client.interceptors.response.use(
    (response) => response,
    async (error: AxiosError) => {
      const originalRequest = error.config as InternalAxiosRequestConfig & {
        _retry?: boolean;
      };
      const status = error.response?.status || 0;
      const statusText = error.response?.statusText || "Network Error";
      const data = error.response?.data;

      // Log detailed error information for debugging
      if (__DEV__) {
        console.error("❌ API Request Failed:", {
          url: error.config?.url,
          method: error.config?.method?.toUpperCase(),
          baseURL: error.config?.baseURL,
          fullURL: `${error.config?.baseURL}${error.config?.url}`,
          status,
          statusText,
          message: error.message,
        });
      }

      // Handle 401 Unauthorized - attempt token refresh
      if (status === 401 && originalRequest && !originalRequest._retry) {
        // Check if we have a refresh token
        const refreshToken = await getRefreshToken();

        if (!refreshToken) {
          // No refresh token, clear auth and let app handle logout
          await clearAllAuthData();
          return Promise.reject(
            new ApiError("Session expired", status, statusText, data)
          );
        }

        if (isRefreshing) {
          // Another refresh is in progress, queue this request
          return new Promise((resolve, reject) => {
            failedQueue.push({ resolve, reject });
          })
            .then((token) => {
              originalRequest.headers.Authorization = `Bearer ${token}`;
              return client(originalRequest);
            })
            .catch((err) => {
              return Promise.reject(err);
            });
        }

        originalRequest._retry = true;
        isRefreshing = true;

        try {
          const newToken = await refreshAccessToken();
          processQueue(null, newToken);

          // Retry the original request with new token
          originalRequest.headers.Authorization = `Bearer ${newToken}`;
          return client(originalRequest);
        } catch (refreshError) {
          processQueue(refreshError as Error, null);

          // Clear auth on refresh failure
          await clearAllAuthData();

          return Promise.reject(
            new ApiError(
              "Session expired. Please login again.",
              401,
              "Unauthorized",
              data
            )
          );
        } finally {
          isRefreshing = false;
        }
      }

      // Extract error message from response
      let message = "An error occurred";
      if (data && typeof data === "object" && "error" in data) {
        message = (data as { error: string }).error;
      } else if (data && typeof data === "object" && "message" in data) {
        message = (data as { message: string }).message;
      } else if (error.message) {
        message = error.message;
      }

      // Add helpful context for network errors in development
      if (
        __DEV__ &&
        (error.code === "ERR_NETWORK" || error.message === "Network Error")
      ) {
        console.error(
          "💡 Network Error Tip: Make sure the backend server is running on the configured URL."
        );
        console.error(
          `   Expected URL: ${error.config?.baseURL}${error.config?.url}`
        );
      }

      return Promise.reject(new ApiError(message, status, statusText, data));
    }
  );

  return client;
};

/**
 * API Client instance
 */
export const apiClient = createApiClient();

/**
 * API Helper methods with type safety
 */
export const api = {
  /**
   * GET request
   */
  get: async <T>(
    endpoint: string,
    params?: Record<string, string | number | boolean | undefined>
  ): Promise<T> => {
    const response = await apiClient.get<T>(endpoint, { params });
    return response.data;
  },

  /**
   * POST request
   */
  post: async <T>(endpoint: string, data?: unknown): Promise<T> => {
    const response = await apiClient.post<T>(endpoint, data);
    return response.data;
  },

  /**
   * PUT request
   */
  put: async <T>(endpoint: string, data?: unknown): Promise<T> => {
    const response = await apiClient.put<T>(endpoint, data);
    return response.data;
  },

  /**
   * PATCH request
   */
  patch: async <T>(endpoint: string, data?: unknown): Promise<T> => {
    const response = await apiClient.patch<T>(endpoint, data);
    return response.data;
  },

  /**
   * DELETE request
   */
  delete: async <T>(
    endpoint: string,
    params?: Record<string, string | number | boolean | undefined>
  ): Promise<T> => {
    const response = await apiClient.delete<T>(endpoint, { params });
    return response.data;
  },
};

export default api;
