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

// Response returned by the Spring Boot authentication API.
export interface AuthResponse {
  accessToken: string;
  refreshToken: string;
  tokenType: string;
  expiresIn: number;
  refreshTokenExpiresIn: number;
  userId: number;
  name: string;
  email: string;
}

// Generic structure of our backend API responses.
export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
  errors: Record<string, string> | null;
  timestamp: string;
}