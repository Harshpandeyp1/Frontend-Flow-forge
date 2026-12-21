"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

import {
  restoreSession,
  logoutUser,
} from "@/services/auth.service";

import { clearAuthSession } from "@/services/api";

import type { AuthResponse } from "@/types/auth";

// Defines everything that authentication context will expose.
interface AuthContextType {
  user: AuthResponse | null;

  // True while checking whether an existing session is valid.
  isLoading: boolean;

  isAuthenticated: boolean;

  // Called after successful login.
  login: (userData: AuthResponse) => void;

  // Called when the user logs out.
  logout: () => Promise<void>;
}

// Creates a shared authentication context.
const AuthContext = createContext<AuthContextType | undefined>(
  undefined
);

interface AuthProviderProps {
  children: ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {

  // Stores information about the currently logged-in user.
  const [user, setUser] = useState<AuthResponse | null>(null);

  // Initially true because we haven't checked the refresh cookie yet.
  const [isLoading, setIsLoading] = useState(true);

  // Restore authentication when the application first loads.
  useEffect(() => {

    let isMounted = true;

    async function initializeAuth() {

      try {

        // Backend validates the HttpOnly refresh cookie.
        const userData = await restoreSession();

        if (isMounted) {
          setUser(userData);
        }

      } catch {

        // No valid session exists.
        clearAuthSession();

        if (isMounted) {
          setUser(null);
        }

      } finally {

        // Authentication check has finished.
        if (isMounted) {
          setIsLoading(false);
        }
      }
    }

    initializeAuth();

    // Prevent state updates after component unmount.
    return () => {
      isMounted = false;
    };

  }, []);

  // Updates global user information after login.
  function login(userData: AuthResponse) {
    setUser(userData);
  }

  // Performs logout.
  async function logout() {

    try {

      // Ask backend to revoke the refresh token.
      await logoutUser();

    } finally {

      // Clear frontend authentication state.
      setUser(null);
      clearAuthSession();

    }
  }

  // Everything that other components can access.
  const value: AuthContextType = {
    user,
    isLoading,
    isAuthenticated: Boolean(user),
    login,
    logout,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

// Custom access point for authentication context.
export function useAuthContext() {

  const context = useContext(AuthContext);

  if (!context) {
    throw new Error(
      "useAuthContext must be used inside AuthProvider"
    );
  }

  return context;
}