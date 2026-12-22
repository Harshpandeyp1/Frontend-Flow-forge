import axios, {
  AxiosError,
  InternalAxiosRequestConfig,
} from "axios";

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

// Attach the access token before every protected API request.
api.interceptors.request.use((config) => {
  if (accessToken) {
    config.headers.Authorization = `Bearer ${accessToken}`;
  }

  return config;
});

// Shared promise prevents multiple simultaneous refresh requests.
let refreshPromise: Promise<string | null> | null = null;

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

    // If refresh is already running, other requests wait for it.
    if (!refreshPromise) {
      refreshPromise = api
        .post("/api/auth/refresh")
        .then((response) => {
          const newAccessToken = response.data.data.accessToken;

          setAccessToken(newAccessToken);

          return newAccessToken as string;
        })
        .catch(() => {
          setAccessToken(null);

          return null;
        })
        .finally(() => {
          refreshPromise = null;
        });
    }

    const newAccessToken = await refreshPromise;

    // Refresh failed. Do not retry the original request.
    if (!newAccessToken) {
      return Promise.reject(error);
    }

    // Attach the new access token and retry the original request.
    originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;

    return api(originalRequest);
  }
);