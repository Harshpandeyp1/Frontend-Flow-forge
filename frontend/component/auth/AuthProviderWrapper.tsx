"use client";

import type { ReactNode } from "react";

import { AuthProvider } from "@/context/AuthContext";

interface AuthProviderWrapperProps {
  children: ReactNode;
}

export default function AuthProviderWrapper({
  children,
}: AuthProviderWrapperProps) {

  // Makes authentication state available to all child components.
  return (
    <AuthProvider>
      {children}
    </AuthProvider>
  );

}