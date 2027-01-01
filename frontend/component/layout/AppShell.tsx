"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Activity,
  LayoutDashboard,
  LogOut,
  Menu,
  Settings,
  Workflow,
  X,
} from "lucide-react";

import { useAuth } from "@/hooks/useAuth";

export default function AppShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const { user, logout } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navigation = [
    { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
    { href: "/workflows", label: "Workflows", icon: Workflow },
    { href: "/executions", label: "Executions", icon: Activity },
    { href: "/settings", label: "Settings", icon: Settings },
  ];

  const sidebar = (
    <>
      <div className="border-b border-white/10 px-6 py-6">
        <Link href="/dashboard" className="block">
          <h1 className="text-2xl font-bold tracking-tight text-white">
            Flow<span className="text-violet-400">Forge</span>
          </h1>
        </Link>
        <p className="mt-1 text-xs text-gray-400">
          Workflow Automation Platform
        </p>
      </div>

      <nav className="flex-1 space-y-2 px-4 py-6">
        {navigation.map((item) => {
          const isActive =
            item.href === "/dashboard"
              ? pathname === "/dashboard"
              : pathname.startsWith(item.href);
          const Icon = item.icon;

          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMobileMenuOpen(false)}
              className={
                isActive
                  ? "flex items-center gap-3 rounded-lg bg-violet-600 px-4 py-3 text-sm font-medium text-white"
                  : "flex items-center gap-3 rounded-lg px-4 py-3 text-sm text-gray-300 transition hover:bg-white/5 hover:text-white"
              }
            >
              <Icon size={19} />
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-white/10 p-4">
        <div className="mb-4 px-2">
          <p className="truncate text-sm font-semibold text-white">
            {user?.name || "FlowForge User"}
          </p>
          <p className="truncate text-xs text-gray-400">
            {user?.email || ""}
          </p>
        </div>
        <button
          onClick={logout}
          className="flex w-full items-center gap-3 rounded-lg px-4 py-3 text-sm text-gray-300 transition hover:bg-white/5 hover:text-white"
        >
          <LogOut size={18} />
          Logout
        </button>
      </div>
    </>
  );

  return (
    <div className="min-h-screen bg-[#080914]">
      <aside className="fixed inset-y-0 left-0 z-40 hidden h-screen w-64 flex-col border-r border-white/5 bg-[#111827] md:flex">
        {sidebar}
      </aside>

      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          <button
            type="button"
            aria-label="Close navigation"
            className="absolute inset-0 bg-black/60"
            onClick={() => setMobileMenuOpen(false)}
          />
          <aside className="relative flex h-full w-64 flex-col border-r border-white/10 bg-[#111827]">
            <button
              type="button"
              aria-label="Close navigation"
              onClick={() => setMobileMenuOpen(false)}
              className="absolute right-3 top-3 rounded-lg p-2 text-gray-400 hover:bg-white/5 hover:text-white"
            >
              <X size={20} />
            </button>
            {sidebar}
          </aside>
        </div>
      )}

      <div className="md:ml-64">
        <header className="sticky top-0 z-30 flex h-16 items-center border-b border-white/10 bg-[#080914]/95 px-5 backdrop-blur-xl md:hidden">
          <button
            type="button"
            aria-label="Open navigation"
            onClick={() => setMobileMenuOpen(true)}
            className="rounded-lg p-2 text-gray-300 hover:bg-white/5 hover:text-white"
          >
            <Menu size={22} />
          </button>
          <span className="ml-3 font-semibold text-white">
            Flow<span className="text-violet-400">Forge</span>
          </span>
        </header>
        <main className="mx-auto max-w-6xl p-5 md:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}
