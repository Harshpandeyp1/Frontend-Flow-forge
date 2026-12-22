// Data sent when registering a new user.
export interface RegisterRequest {
  name: string;
  email: string;
  password: string;
}

// Data sent when logging in.
export interface LoginRequest {
  email: string;
  password: string;
}

// Response returned by Spring Boot.
// Refresh token is intentionally excluded because it is now
// stored in an HttpOnly cookie.
export interface AuthResponse {
  accessToken: string;
  tokenType: string;
  expiresIn: number;
  userId: number;
  name: string;
  email: string;
}

// Generic structure of backend API responses.
export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
  errors: Record<string, string> | null;
  timestamp: string;
}