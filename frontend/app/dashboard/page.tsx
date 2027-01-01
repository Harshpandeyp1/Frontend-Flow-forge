"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

import {
  LayoutDashboard,
  Workflow,
  Activity,
  Settings,
  LogOut,
  Plus,
  CheckCircle2,
  Clock3,
  AlertCircle,
  Play,
  RefreshCw,
} from "lucide-react";

import { useAuth } from "@/hooks/useAuth";
import ProtectedRoute from "@/component/auth/ProtectedRoute";

import { getDashboardOverview } from "@/services/dashboard.service";

import type {
  DashboardOverview,
  RecentWorkflow,
} from "@/types/dashboard";

// Reusable dashboard statistic card.
function StatCard({
  title,
  value,
  description,
  icon: Icon,
}: {
  title: string;
  value: number;
  description: string;
  icon: React.ElementType;
}) {
  return (
    <div className="group rounded-2xl border border-gray-200/80 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-0.5 hover:border-violet-200 hover:shadow-lg hover:shadow-violet-100/40">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-gray-500">{title}</p>

        <div className="rounded-xl border border-violet-100 bg-violet-50 p-2.5 transition group-hover:border-violet-600 group-hover:bg-violet-600 [&_svg]:text-violet-600 group-hover:[&_svg]:text-white">
          <Icon size={20} className="text-violet-600" />
        </div>
      </div>

      <h2 className="mt-4 text-3xl font-bold text-gray-900">
        {value}
      </h2>

      <p className="mt-2 text-xs text-gray-500">{description}</p>
    </div>
  );
}

export default function DashboardPage() {
  return (
    <ProtectedRoute>
      <DashboardContent />
    </ProtectedRoute>
  );
}

// Displays the correct colour for each workflow status.
function StatusBadge({ status }: { status: RecentWorkflow["status"] }) {
  const styles = {
    DRAFT: "bg-gray-100 text-gray-700",
    ACTIVE: "bg-green-100 text-green-700",
    ARCHIVED: "bg-orange-100 text-orange-700",
  };

  return (
    <span
      className={`rounded-full px-3 py-1 text-xs font-semibold ${styles[status]}`}
    >
      {status}
    </span>
  );
}

function DashboardContent() {
  const { user, logout } = useAuth();

  // Stores the dashboard response received from Spring Boot.
  const [dashboard, setDashboard] = useState<DashboardOverview | null>(null);

  // Tracks whether the API request is still running.
  const [isLoading, setIsLoading] = useState(true);

  // Stores an error message if the request fails.
  const [error, setError] = useState("");

  // Fetch dashboard information when the component loads.
  useEffect(() => {
    const loadDashboard = async () => {
      try {
        setIsLoading(true);
        setError("");

        const data = await getDashboardOverview();

        setDashboard(data);
      } catch (err) {
        console.error("Dashboard loading failed:", err);
        setError("Unable to load dashboard data. Please try again.");
      } finally {
        setIsLoading(false);
      }
    };

    loadDashboard();
  }, []);

  // Format backend timestamps into readable dates.
  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  // Loading state.
  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-50">
        <div className="text-center">
          <RefreshCw className="mx-auto animate-spin text-violet-600" size={30} />
          <p className="mt-4 text-sm text-gray-500">
            Loading your workspace...
          </p>
        </div>
      </div>
    );
  }

  // Error state.
  if (error || !dashboard) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-50 p-6">
        <div className="rounded-xl border border-gray-200 bg-white p-8 text-center shadow-sm">
          <AlertCircle className="mx-auto text-red-500" size={32} />

          <h2 className="mt-4 text-lg font-semibold text-gray-900">
            Something went wrong
          </h2>

          <p className="mt-2 text-sm text-gray-500">
            {error || "Dashboard data is unavailable."}
          </p>

          <button
            onClick={() => window.location.reload()}
            className="mt-5 rounded-lg bg-violet-600 px-5 py-2 text-sm font-medium text-white hover:bg-violet-700"
          >
            Try again
          </button>
        </div>
      </div>
    );
  }

  const { workflowStats, executionStats, recentWorkflows } = dashboard;

  return (
    <div className="flex min-h-screen bg-gray-50">

      {/* Sidebar */}
      <aside className="fixed inset-y-0 left-0 z-40 hidden h-screen w-64 flex-col border-r border-white/5 bg-[#111827] text-white md:flex">

        <div className="border-b border-gray-700 px-6 py-6">
          <h1 className="text-2xl font-bold tracking-tight">
            Flow<span className="text-violet-400">Forge</span>
          </h1>

          <p className="mt-1 text-xs text-gray-400">
            Workflow Automation Platform
          </p>
        </div>

        <nav className="flex-1 space-y-2 px-4 py-6">

          <Link
            href="/dashboard"
            className="flex items-center gap-3 rounded-lg bg-violet-600 px-4 py-3 text-sm font-medium"
          >
            <LayoutDashboard size={19} />
            Dashboard
          </Link>

          <Link
            href="/workflows"
            className="flex items-center gap-3 rounded-lg px-4 py-3 text-sm text-gray-300 transition hover:bg-gray-800"
          >
            <Workflow size={19} />
            Workflows
          </Link>

          <Link
            href="/executions"
            className="flex items-center gap-3 rounded-lg px-4 py-3 text-sm text-gray-300 transition hover:bg-gray-800"
          >
            <Activity size={19} />
            Executions
          </Link>

          <Link
            href="/settings"
            className="flex items-center gap-3 rounded-lg px-4 py-3 text-sm text-gray-300 transition hover:bg-gray-800"
          >
            <Settings size={19} />
            Settings
          </Link>

        </nav>

        <div className="border-t border-gray-700 p-4">

          <div className="mb-4 px-2">
            <p className="truncate text-sm font-semibold">
              {user?.name || "FlowForge User"}
            </p>

            <p className="truncate text-xs text-gray-400">
              {user?.email || ""}
            </p>
          </div>

          <button
            onClick={logout}
            className="flex w-full items-center gap-3 rounded-lg px-4 py-3 text-sm text-gray-300 transition hover:bg-gray-800 hover:text-white"
          >
            <LogOut size={18} />
            Logout
          </button>

        </div>
      </aside>

      {/* Main Content */}
      <main className="min-w-0 flex-1 md:ml-64">

        {/* Top Navbar */}
        <header className="sticky top-0 z-30 flex items-center justify-between border-b border-gray-200/80 bg-white/95 px-5 py-4 backdrop-blur-xl md:px-8">

          <div>
            <h2 className="text-xl font-bold text-gray-900">
              Dashboard
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              Monitor and manage your workflows.
            </p>
          </div>

          <Link
            href="/workflows/new"
            className="flex items-center gap-2 rounded-lg bg-violet-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-violet-700"
          >
            <Plus size={18} />
            <span className="hidden sm:inline">Create Workflow</span>
            <span className="sm:hidden">Create</span>
          </Link>

        </header>

        {/* Dashboard Body */}
        <div className="space-y-8 p-5 md:p-8">

          {/* Welcome Section */}
          <section>
            <h2 className="text-2xl font-bold text-gray-900">
              Welcome back, {user?.name?.split(" ")[0] || "there"}!
            </h2>

            <p className="mt-2 text-sm text-gray-500">
              Here&apos;s what&apos;s happening in your workspace today.
            </p>
          </section>

          {/* Workflow Statistics */}
          <section>
            <h3 className="mb-4 text-lg font-semibold text-gray-900">
              Workflow Overview
            </h3>

            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">

              <StatCard
                title="Total Workflows"
                value={workflowStats.total}
                description="All workflows in your workspace"
                icon={Workflow}
              />

              <StatCard
                title="Active Workflows"
                value={workflowStats.active}
                description="Currently active definitions"
                icon={Play}
              />

              <StatCard
                title="Draft Workflows"
                value={workflowStats.draft}
                description="Workflows not yet activated"
                icon={Clock3}
              />

              <StatCard
                title="Archived Workflows"
                value={workflowStats.archived}
                description="Previously archived workflows"
                icon={CheckCircle2}
              />

            </div>
          </section>

          {/* Execution Statistics */}
          <section>
            <h3 className="mb-4 text-lg font-semibold text-gray-900">
              Execution Overview
            </h3>

            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">

              <StatCard
                title="Total Executions"
                value={executionStats.total}
                description="All execution attempts"
                icon={Activity}
              />

              <StatCard
                title="Running"
                value={executionStats.running}
                description="Currently executing"
                icon={Play}
              />

              <StatCard
                title="Completed"
                value={executionStats.completed}
                description="Successfully completed"
                icon={CheckCircle2}
              />

              <StatCard
                title="Failed"
                value={executionStats.failed}
                description="Executions that failed"
                icon={AlertCircle}
              />

            </div>
          </section>

          {/* Recent Workflows */}
          <section className="rounded-xl border border-gray-200 bg-white shadow-sm">

            <div className="flex items-center justify-between border-b border-gray-200 px-6 py-5">

              <div>
                <h3 className="font-semibold text-gray-900">
                  Recent Workflows
                </h3>

                <p className="mt-1 text-xs text-gray-500">
                  Your recently updated workflows
                </p>
              </div>

              <Link
                href="/workflows"
                className="text-sm font-semibold text-violet-600 hover:text-violet-700"
              >
                View all
              </Link>

            </div>

            {recentWorkflows.length === 0 ? (

              // Empty state when the user has not created any workflows.
              <div className="px-6 py-14 text-center">

                <Workflow
                  size={38}
                  className="mx-auto text-gray-300"
                />

                <h4 className="mt-4 font-semibold text-gray-800">
                  No workflows yet
                </h4>

                <p className="mt-2 text-sm text-gray-500">
                  Create your first workflow to get started.
                </p>

                <Link
                  href="/workflows/new"
                  className="mt-5 inline-flex items-center gap-2 rounded-lg bg-violet-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-violet-700"
                >
                  <Plus size={17} />
                  Create your first workflow
                </Link>

              </div>

            ) : (

              <div className="overflow-x-auto">

                <table className="w-full text-left text-sm">

                  <thead className="bg-gray-50 text-xs uppercase text-gray-500">
                    <tr>
                      <th className="px-6 py-4 font-semibold">Workflow</th>
                      <th className="px-6 py-4 font-semibold">Status</th>
                      <th className="px-6 py-4 font-semibold">Last Updated</th>
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-gray-100">

                    {recentWorkflows.map((workflow) => (

                      <tr
                        key={workflow.id}
                        className="transition hover:bg-gray-50"
                      >

                        <td className="px-6 py-4">
                          <Link
                            href={`/workflows/${workflow.id}`}
                            className="font-semibold text-gray-800 hover:text-violet-600"
                          >
                            {workflow.name}
                          </Link>

                          <p className="mt-1 max-w-sm truncate text-xs text-gray-500">
                            {workflow.description || "No description provided"}
                          </p>
                        </td>

                        <td className="px-6 py-4">
                          <StatusBadge status={workflow.status} />
                        </td>

                        <td className="whitespace-nowrap px-6 py-4 text-gray-500">
                          {formatDate(workflow.updatedAt)}
                        </td>

                      </tr>

                    ))}

                  </tbody>

                </table>

              </div>

            )}

          </section>

        </div>
      </main>
    </div>
  );
}