"use client";

import { useEffect, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";

interface GuestRouteProps {
  children: ReactNode;
}

export default function GuestRoute({ children }: GuestRouteProps) {
  const router = useRouter();

  // Read authentication state from our global AuthContext.
  const { isAuthenticated, isLoading } = useAuth();

  useEffect(() => {
    // Logged-in users should not access login/register pages.
    if (!isLoading && isAuthenticated) {
      router.replace("/dashboard");
    }
  }, [isLoading, isAuthenticated, router]);

  // Wait until the application finishes checking the session.
  if (isLoading || isAuthenticated) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#080914]">
        <div className="text-center">
          <div className="mx-auto h-8 w-8 animate-spin rounded-full border-2 border-violet-500 border-t-transparent" />

          <p className="mt-4 text-sm text-gray-400">
            Checking your session...
          </p>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}