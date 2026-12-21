"use client";

import { useEffect, type ReactNode } from "react";

import { useRouter } from "next/navigation";

import { useAuth } from "@/hooks/useAuth";

interface ProtectedRouteProps {
  children: ReactNode;
}

export default function ProtectedRoute({
  children,
}: ProtectedRouteProps) {

  const router = useRouter();

  const {
    isAuthenticated,
    isLoading
  } = useAuth();

  // Redirect unauthenticated users after session verification.
  useEffect(() => {

    if (!isLoading && !isAuthenticated) {

      router.replace("/login");

    }

  }, [isLoading, isAuthenticated, router]);

  // Don't render protected content while checking authentication.
  if (isLoading || !isAuthenticated) {

    return (
      <div className="flex min-h-screen items-center justify-center bg-[#080914]">

        <div className="text-center">

          <div className="mx-auto h-8 w-8 animate-spin rounded-full border-2 border-violet-500 border-t-transparent" />

          <p className="mt-4 text-sm text-gray-400">
            Verifying your session...
          </p>

        </div>

      </div>
    );

  }

  // Authenticated users can access the protected page.
  return <>{children}</>;

}