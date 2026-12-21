"use client";

import ProtectedRoute from "@/component/auth/ProtectedRoute";

import { useAuth } from "@/hooks/useAuth";

function DashboardContent() {

  // Get current user and logout function from global context.
  const { user, logout } = useAuth();

  return (
    <main className="min-h-screen bg-[#080914] px-8 py-12 text-white">

      <div className="mx-auto max-w-5xl">

        <div className="flex items-center justify-between">

          <div>

            <h1 className="text-3xl font-bold">
              Welcome, {user?.name}
            </h1>

            <p className="mt-2 text-gray-400">
              Your FlowForge workspace is ready.
            </p>

          </div>

          <button
            onClick={logout}
            className="rounded-lg border border-red-500/30 px-5 py-2 text-sm text-red-400 transition hover:bg-red-500/10"
          >
            Logout
          </button>

        </div>

        <div className="mt-12 rounded-2xl border border-white/10 bg-white/5 p-8">

          <h2 className="text-xl font-semibold">
            Account Information
          </h2>

          <div className="mt-6 space-y-4 text-gray-300">

            <p>
              Name: {user?.name}
            </p>

            <p>
              Email: {user?.email}
            </p>

            <p>
              User ID: {user?.userId}
            </p>

          </div>

        </div>

      </div>

    </main>
  );
}

export default function DashboardPage() {

  // Only authenticated users can view DashboardContent.
  return (
    <ProtectedRoute>
      <DashboardContent />
    </ProtectedRoute>
  );

}