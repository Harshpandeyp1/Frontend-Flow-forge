import { api, setAccessToken } from "./api";

import type {
  ApiResponse,
  AuthResponse,
  LoginRequest,
  RegisterRequest,
} from "@/types/auth";

// Register a new account.
export async function registerUser(data: RegisterRequest) {
  const response = await api.post<ApiResponse<unknown>>(
    "/api/auth/register",
    data
  );

  return response.data;
}

// Authenticate an existing user.
export async function loginUser(data: LoginRequest) {
  const response = await api.post<ApiResponse<AuthResponse>>(
    "/api/auth/login",
    data
  );
  const authData = response.data.data;

  // Store the short-lived access token in memory.
  setAccessToken(authData.accessToken);

  return authData;
}

// Restore authentication using the HttpOnly refresh cookie.
export async function restoreSession() {
  const response = await api.post<ApiResponse<AuthResponse>>(
    "/api/auth/refresh"
  );

  const authData = response.data.data;

  // Store the newly generated access token.
  setAccessToken(authData.accessToken);

  return authData;
}

// Logout and revoke the refresh token on the backend.
export async function logoutUser() {
  try {
    await api.post("/api/auth/logout");
  } finally {
    // Clear the access token even if the API request fails.
    setAccessToken(null);
  }
}

// Clear only the frontend's in-memory access token.
export function clearAuthSession() {
  setAccessToken(null);
}