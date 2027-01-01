"use client";

import type { ReactNode } from "react";

import ProtectedRoute from "@/component/auth/ProtectedRoute";
import AppShell from "@/component/layout/AppShell";

export default function WorkflowsLayout({ children }: { children: ReactNode }) {
  return (
    <ProtectedRoute>
      <AppShell>{children}</AppShell>
    </ProtectedRoute>
  );
}
