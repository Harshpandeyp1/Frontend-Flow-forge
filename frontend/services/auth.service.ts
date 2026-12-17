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

  // Keep the access token in memory for subsequent API requests.
  setAccessToken(authData.accessToken);

  return authData;
}

// Clear the frontend's in-memory access token.
export function clearAuthSession() {
  setAccessToken(null);
}