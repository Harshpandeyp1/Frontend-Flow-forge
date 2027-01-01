"use client";

// React hooks for managing component state and lifecycle.
import { useEffect, useState } from "react";

// Next.js navigation components.
import Link from "next/link";

// Icons used in our interface.
import {
  Plus,
  Workflow as WorkflowIcon,
  Trash2,
  Pencil,
  Loader2,
  RefreshCw,
} from "lucide-react";

// Import workflow API service.
import { workflowService } from "@/services/workflow.service";

// Import workflow types.
import type {
  Workflow,
  WorkflowStatus,
} from "@/types/workflow";

// Main workflow management page.
export default function WorkflowsPage() {

  // Stores workflows received from the backend.
  const [workflows, setWorkflows] = useState<Workflow[]>([]);

  // Tracks whether workflows are currently being fetched.
  const [loading, setLoading] = useState(true);

  // Stores API error messages.
  const [error, setError] = useState<string | null>(null);

  // Tracks which workflow is currently being modified.
  const [actionLoading, setActionLoading] = useState<number | null>(null);

  // Fetch workflows from the backend.
  const fetchWorkflows = async () => {

    try {

      // Start loading state.
      setLoading(true);

      // Clear previous errors.
      setError(null);

      // Request actual workflows from Spring Boot.
      const data = await workflowService.getAllWorkflows();

      // Update React state with backend data.
      setWorkflows(data);

    } catch (err) {

      // Log the original error for debugging.
      console.error("Failed to fetch workflows:", err);

      // Display a user-friendly error.
      setError("Unable to load workflows. Please try again.");

    } finally {

      // Stop loading whether the request succeeds or fails.
      setLoading(false);
    }
  };

  // Fetch workflows when the page first loads.
  useEffect(() => {
    fetchWorkflows();
  }, []);

  // Update the status of a workflow.
  const handleStatusChange = async (
    id: number,
    status: WorkflowStatus
  ) => {

    try {

      // Mark this workflow as being modified.
      setActionLoading(id);

      // Call the backend status update API.
      const updatedWorkflow =
        await workflowService.updateWorkflowStatus(id, status);

      // Replace the old workflow with the updated response.
      setWorkflows((previousWorkflows) =>
        previousWorkflows.map((workflow) =>
          workflow.id === id ? updatedWorkflow : workflow
        )
      );

    } catch (err) {

      // Log the error.
      console.error("Status update failed:", err);

      // Inform the user.
      alert("Unable to update workflow status.");

    } finally {

      // Remove the loading indicator.
      setActionLoading(null);
    }
  };

  // Permanently delete a workflow.
  const handleDelete = async (id: number) => {

    // Ask for confirmation before deleting.
    const confirmed = window.confirm(
      "Are you sure you want to delete this workflow?"
    );

    // Stop if the user cancels.
    if (!confirmed) return;

    try {

      // Mark this workflow as being modified.
      setActionLoading(id);

      // Delete workflow through the backend.
      await workflowService.deleteWorkflow(id);

      // Remove deleted workflow from the UI.
      setWorkflows((previousWorkflows) =>
        previousWorkflows.filter((workflow) => workflow.id !== id)
      );

    } catch (err) {

      // Log the deletion error.
      console.error("Workflow deletion failed:", err);

      // Show an error message.
      alert("Unable to delete workflow.");

    } finally {

      // Reset loading state.
      setActionLoading(null);
    }
  };

  // Return a Tailwind class based on workflow status.
  const getStatusStyle = (status: WorkflowStatus) => {

    switch (status) {

      case "ACTIVE":
        return "bg-green-500/10 text-green-400 border-green-500/20";

      case "DRAFT":
        return "bg-yellow-500/10 text-yellow-400 border-yellow-500/20";

      case "ARCHIVED":
        return "bg-gray-500/10 text-gray-400 border-gray-500/20";

      default:
        return "bg-gray-500/10 text-gray-400 border-gray-500/20";
    }
  };

  // Format backend date strings for display.
  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString();
  };

  // Display loading screen while fetching workflows.
  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">

        <Loader2 className="h-8 w-8 animate-spin text-violet-400" />

      </div>
    );
  }

  // Display error screen if fetching fails.
  if (error) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4">

        <p className="text-red-400">{error}</p>

        <button
          onClick={fetchWorkflows}
          className="flex items-center gap-2 rounded-lg bg-violet-600 px-4 py-2 text-white hover:bg-violet-500"
        >
          <RefreshCw size={16} />
          Retry
        </button>

      </div>
    );
  }

  // Main workflow management interface.
  return (
    <div className="space-y-8">

      {/* Page heading and create button */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">

        <div>

          <h1 className="text-3xl font-semibold text-white">
            Workflows
          </h1>

          <p className="mt-2 text-sm text-gray-400">
            Create, manage and monitor your automated workflows.
          </p>

        </div>

        {/* Navigate to workflow creation page */}
        <Link
          href="/workflows/new"
          className="flex items-center justify-center gap-2 rounded-xl bg-violet-600 px-5 py-3 text-sm font-medium text-white transition hover:bg-violet-500"
        >
          <Plus size={18} />
          Create Workflow
        </Link>

      </div>

      {/* Workflow count */}
      <div className="rounded-xl border border-white/10 bg-white/[0.03] p-5">

        <div className="flex items-center gap-3">

          <div className="rounded-lg bg-violet-500/10 p-3">

            <WorkflowIcon className="text-violet-400" size={22} />

          </div>

          <div>

            <p className="text-sm text-gray-400">
              Total Workflows
            </p>

            <p className="text-2xl font-semibold text-white">
              {workflows.length}
            </p>

          </div>

        </div>

      </div>

      {/* Workflow table container */}
      <div className="overflow-hidden rounded-xl border border-white/10 bg-white/[0.03]">

        <div className="border-b border-white/10 px-6 py-5">

          <h2 className="font-semibold text-white">
            All Workflows
          </h2>

        </div>

        {/* Display message if no workflows exist */}
        {workflows.length === 0 ? (

          <div className="flex flex-col items-center justify-center px-6 py-16 text-center">

            <WorkflowIcon size={42} className="mb-4 text-gray-500" />

            <h3 className="text-lg font-medium text-white">
              No workflows yet
            </h3>

            <p className="mt-2 text-sm text-gray-400">
              Create your first workflow to get started.
            </p>

            <Link
              href="/workflows/new"
              className="mt-5 rounded-lg bg-violet-600 px-5 py-2.5 text-sm text-white hover:bg-violet-500"
            >
              Create your first workflow
            </Link>

          </div>

        ) : (

          // Display workflow records in a table.
          <div className="overflow-x-auto">

            <table className="w-full text-left">

              <thead className="border-b border-white/10 text-xs uppercase text-gray-500">

                <tr>

                  <th className="px-6 py-4">Workflow</th>

                  <th className="px-6 py-4">Status</th>

                  <th className="px-6 py-4">Last Updated</th>

                  <th className="px-6 py-4 text-right">Actions</th>

                </tr>

              </thead>

              <tbody className="divide-y divide-white/10">

                {workflows.map((workflow) => (

                  <tr
                    key={workflow.id}
                    className="transition hover:bg-white/[0.03]"
                  >

                    {/* Workflow name and description */}
                    <td className="px-6 py-5">

                      <p className="font-medium text-white">
                        {workflow.name}
                      </p>

                      <p className="mt-1 max-w-sm truncate text-sm text-gray-400">
                        {workflow.description || "No description provided"}
                      </p>

                    </td>

                    {/* Workflow status */}
                    <td className="px-6 py-5">

                      <span
                        className={`rounded-full border px-3 py-1 text-xs font-medium ${getStatusStyle(workflow.status)}`}
                      >
                        {workflow.status}
                      </span>

                    </td>

                    {/* Last updated date */}
                    <td className="px-6 py-5 text-sm text-gray-400">

                      {formatDate(workflow.updatedAt)}

                    </td>

                    {/* Workflow management actions */}
                    <td className="px-6 py-5">

                      <div className="flex items-center justify-end gap-3">

                        {/* Open workflow details */}
                        <Link
                          href={`/workflows/${workflow.id}`}
                          title="Edit workflow"
                          className="rounded-lg p-2 text-gray-400 hover:bg-white/10 hover:text-white"
                        >
                          <Pencil size={17} />
                        </Link>

                        {/* Activate or archive workflow */}
                        <button
                          disabled={actionLoading === workflow.id}
                          onClick={() =>
                            handleStatusChange(
                              workflow.id,
                              workflow.status === "ACTIVE"
                                ? "ARCHIVED"
                                : "ACTIVE"
                            )
                          }
                          title={
                            workflow.status === "ACTIVE"
                              ? "Archive workflow"
                              : "Activate workflow"
                          }
                          className="rounded-lg px-3 py-2 text-xs text-violet-400 hover:bg-violet-500/10 disabled:opacity-50"
                        >
                          {actionLoading === workflow.id
                            ? "Please wait..."
                            : workflow.status === "ACTIVE"
                              ? "Archive"
                              : "Activate"}
                        </button>

                        {/* Delete workflow */}
                        <button
                          disabled={actionLoading === workflow.id}
                          onClick={() => handleDelete(workflow.id)}
                          title="Delete workflow"
                          className="rounded-lg p-2 text-gray-400 hover:bg-red-500/10 hover:text-red-400 disabled:opacity-50"
                        >
                          <Trash2 size={17} />
                        </button>

                      </div>

                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

          </div>

        )}

      </div>

    </div>
  );
}