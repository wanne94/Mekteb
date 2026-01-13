import axios, {
  AxiosInstance,
  AxiosError,
  InternalAxiosRequestConfig,
} from "axios";
import Constants from "expo-constants";
import { getAuthToken, removeAuthToken } from "@/lib/storage/auth";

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
 * Get the API base URL from environment
 */
const getBaseUrl = (): string => {
  // Check for environment variable first
  const envUrl = Constants.expoConfig?.extra?.apiUrl;
  if (envUrl) {
    console.log(`📡 API Base URL (from config): ${envUrl}`);
    return envUrl;
  }

  // Development fallback - adjust this for your local development
  if (__DEV__) {
    // For Android emulator, use 10.0.2.2 instead of localhost
    // For iOS simulator, localhost works
    const devUrl = "http://localhost:3000/api";
    console.log(`📡 API Base URL (dev fallback): ${devUrl}`);
    console.warn(
      "⚠️ Using fallback API URL. Configure 'apiUrl' in app.json for better control."
    );
    return devUrl;
  }

  // Production URL - replace with your actual production API
  const prodUrl = "https://api.mekteb.app/api";
  console.log(`📡 API Base URL (production): ${prodUrl}`);
  return prodUrl;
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

  // Response interceptor - Handle errors globally
  client.interceptors.response.use(
    (response) => response,
    async (error: AxiosError) => {
      const status = error.response?.status || 0;
      const statusText = error.response?.statusText || "Network Error";
      const data = error.response?.data;

      // Log detailed error information for debugging
      console.error("❌ API Request Failed:", {
        url: error.config?.url,
        method: error.config?.method?.toUpperCase(),
        baseURL: error.config?.baseURL,
        fullURL: `${error.config?.baseURL}${error.config?.url}`,
        status,
        statusText,
        message: error.message,
      });

      // Handle 401 Unauthorized - clear token and redirect to login
      if (status === 401) {
        await removeAuthToken();
        // The auth store listener will handle navigation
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

      // Add helpful context for network errors
      if (error.code === "ERR_NETWORK" || error.message === "Network Error") {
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
