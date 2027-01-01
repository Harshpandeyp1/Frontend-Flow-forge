import axios, {
  AxiosError,
  InternalAxiosRequestConfig,
} from "axios";

import type { ApiResponse, AuthResponse } from "@/types/auth";

// Custom property to track whether a request has already been retried.
interface RetryableRequest extends InternalAxiosRequestConfig {
  _retry?: boolean;
}

// Same-origin requests are forwarded to Spring Boot through Next.js rewrites.
export const api = axios.create({
  baseURL: "",
  headers: {
    "Content-Type": "application/json",
  },

  // Allows the browser to send and receive eligible cookies.
  withCredentials: true,
});

// Access token stays in memory, not localStorage.
let accessToken: string | null = null;

export function setAccessToken(token: string | null) {
  accessToken = token;
}

export function getAccessToken() {
  return accessToken;
}

// Optional callback so AuthContext clears user state if a background refresh fails.
let onAuthFailure: (() => void) | null = null;

export function setOnAuthFailure(handler: (() => void) | null) {
  onAuthFailure = handler;
}

// Attach the access token before every protected API request.
api.interceptors.request.use((config) => {
  if (accessToken) {
    config.headers.Authorization = `Bearer ${accessToken}`;
  }

  return config;
});

// Shared promise prevents multiple simultaneous refresh requests (e.g. Strict Mode or parallel 401s).
let refreshPromise: Promise<AuthResponse> | null = null;

async function performRefresh(attempt = 0): Promise<AuthResponse> {
  try {
    const response = await api.post<ApiResponse<AuthResponse>>(
      "/api/auth/refresh"
    );

    const authData = response.data.data;
    setAccessToken(authData.accessToken);

    return authData;
  } catch (error) {
    // If another tab just rotated the cookie, retry once after the Set-Cookie header settles.
    if (
      axios.isAxiosError(error) &&
      error.response?.status === 409 &&
      attempt === 0
    ) {
      await new Promise((resolve) => setTimeout(resolve, 100));
      return performRefresh(1);
    }

    setAccessToken(null);
    throw error;
  }
}

// Single shared entry point for both session restoration and 401 token refresh.
export function refreshSession(): Promise<AuthResponse> {
  if (!refreshPromise) {
    refreshPromise = performRefresh().finally(() => {
      refreshPromise = null;
    });
  }

  return refreshPromise;
}

// Endpoints that should never trigger automatic token refresh.
function isAuthEndpoint(url?: string) {
  return (
    url?.includes("/api/auth/login") ||
    url?.includes("/api/auth/register") ||
    url?.includes("/api/auth/refresh") ||
    url?.includes("/api/auth/logout")
  );
}

// Handle expired access tokens automatically.
api.interceptors.response.use(
  (response) => response,

  async (error: AxiosError) => {
    const originalRequest = error.config as
      | RetryableRequest
      | undefined;

    // Only handle unauthorized responses.
    if (
      error.response?.status !== 401 ||
      !originalRequest ||
      originalRequest._retry ||
      isAuthEndpoint(originalRequest.url)
    ) {
      return Promise.reject(error);
    }

    // Mark this request so it cannot enter an infinite retry loop.
    originalRequest._retry = true;

    try {
      const authData = await refreshSession();

      // Attach the new access token and retry the original request.
      originalRequest.headers.Authorization = `Bearer ${authData.accessToken}`;

      return api(originalRequest);
    } catch {
      onAuthFailure?.();
      return Promise.reject(error);
    }
  }
);