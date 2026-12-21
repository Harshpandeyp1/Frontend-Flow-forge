"use client";

// Import our central authentication context.
import { useAuthContext } from "@/context/AuthContext";

// Provides a convenient way to access authentication.
export function useAuth() {

  // Returns user, login, logout and authentication status.
  return useAuthContext();

}