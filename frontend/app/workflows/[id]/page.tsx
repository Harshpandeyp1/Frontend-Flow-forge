"use client";

// React hooks and Suspense for managing component state.
import { Suspense, useEffect, useState } from "react";

// Next.js hook for dynamic route parameters.
import { useParams } from "next/navigation";

// Icons used in the interface.
import {
  ArrowLeft,
  Loader2,
  Save,
  Workflow,
  CalendarDays,
} from "lucide-react";

// Link component for navigation.
import Link from "next/link";

// Import our workflow API service.
import { workflowService } from "@/services/workflow.service";

// Import workflow type.
import type { Workflow as WorkflowType } from "@/types/workflow";

// Main Workflow Details component.
function WorkflowDetailsContent() {

  // Extract the dynamic workflow ID from the URL.
  const params = useParams<{ id: string }>();

  // Convert the URL parameter into a number.
  const workflowId = Number(params.id);

  // Stores the workflow received from the backend.
  const [workflow, setWorkflow] = useState<WorkflowType | null>(null);

  // Stores the editable workflow name.
  const [name, setName] = useState("");

  // Stores the editable workflow description.
  const [description, setDescription] = useState("");

  // Tracks initial workflow loading.
  const [loading, setLoading] = useState(true);

  // Tracks the update request.
  const [saving, setSaving] = useState(false);

  // Stores error messages.
  const [error, setError] = useState<string | null>(null);

  // Stores a success message after updating.
  const [success, setSuccess] = useState<string | null>(null);

  // Fetch workflow information from the backend.
  useEffect(() => {

    // Function responsible for loading workflow details.
    const fetchWorkflow = async () => {

      // Reject invalid workflow IDs.
      if (!Number.isSafeInteger(workflowId) || workflowId <= 0) {

        setError("Invalid workflow ID.");

        setLoading(false);

        return;
      }

      try {

        // Start loading.
        setLoading(true);

        // Clear previous errors.
        setError(null);

        // Request workflow information using its ID.
        const data = await workflowService.getWorkflowById(workflowId);

        // Store the complete workflow object.
        setWorkflow(data);

        // Populate the editable name field.
        setName(data.name);

        // Populate the editable description field.
        setDescription(data.description ?? "");

      } catch (err: unknown) {

        // Log the original error.
        console.error("Failed to fetch workflow:", err);

        // Display an error message.
        setError("Unable to load this workflow. It may not exist or you may not have access.");

      } finally {

        // Stop loading.
        setLoading(false);
      }
    };

    // Execute the fetch function.
    fetchWorkflow();

  }, [workflowId]);

  // Handle workflow update.
  const handleUpdate = async (event: React.FormEvent<HTMLFormElement>) => {

    // Prevent default browser form submission.
    event.preventDefault();

    // Validate workflow name.
    const trimmedName = name.trim();

    // Check minimum and maximum name length.
    if (trimmedName.length < 3 || trimmedName.length > 150) {

      setError("Workflow name must contain between 3 and 150 characters.");

      return;
    }

    // Validate description length.
    if (description.length > 2000) {

      setError("Description cannot exceed 2000 characters.");

      return;
    }

    try {

      // Start saving state.
      setSaving(true);

      // Clear previous messages.
      setError(null);

      setSuccess(null);

      // Send updated information to Spring Boot.
      const updatedWorkflow = await workflowService.updateWorkflow(
        workflowId,
        {
          // Updated workflow name.
          name: trimmedName,

          // Updated workflow description.
          description: description.trim(),
        }
      );

      // Update the local workflow object.
      setWorkflow(updatedWorkflow);

      // Synchronize form fields with backend response.
      setName(updatedWorkflow.name);

      setDescription(updatedWorkflow.description ?? "");

      // Display successful update message.
      setSuccess("Workflow updated successfully.");

    } catch (err: unknown) {

      // Log original error for debugging.
      console.error("Workflow update failed:", err);

      // Display an error.
      setError("Unable to update workflow. Please try again.");

    } finally {

      // Stop saving state.
      setSaving(false);
    }
  };

  // Display loading interface.
  if (loading) {

    return (
      <div className="flex min-h-[60vh] items-center justify-center">

        <Loader2 className="h-8 w-8 animate-spin text-violet-400" />

      </div>
    );
  }

  // Display error if workflow cannot be loaded.
  if (error && !workflow) {

    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4">

        <p className="text-center text-red-400">
          {error}
        </p>

        <Link
          href="/dashboard"
          className="rounded-lg bg-violet-600 px-5 py-2.5 text-sm text-white hover:bg-violet-500"
        >
          Back to Dashboard
        </Link>

      </div>
    );
  }

  // Render the workflow details page.
  return (
    <div className="mx-auto max-w-3xl space-y-8">

      {/* Back navigation */}
      <Link
        href="/dashboard"
        className="inline-flex items-center gap-2 text-sm text-gray-400 transition hover:text-white"
      >
        <ArrowLeft size={16} />
        Back to Dashboard
      </Link>

      {/* Page heading */}
      <div>

        <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-violet-500/10">

          <Workflow size={24} className="text-violet-400" />

        </div>

        <h1 className="text-3xl font-semibold text-white">
          Workflow Details
        </h1>

        <p className="mt-2 text-sm text-gray-400">
          View and manage your workflow configuration.
        </p>

      </div>

      {/* Workflow metadata */}
      {workflow && (

        <div className="grid gap-4 sm:grid-cols-2">

          {/* Workflow ID */}
          <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4">

            <p className="text-xs text-gray-500">
              Workflow ID
            </p>

            <p className="mt-2 font-medium text-white">
              #{workflow.id}
            </p>

          </div>

          {/* Workflow status */}
          <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4">

            <p className="text-xs text-gray-500">
              Current Status
            </p>

            <p className="mt-2 font-medium text-violet-400">
              {workflow.status}
            </p>

          </div>

          {/* Created date */}
          <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4 sm:col-span-2">

            <div className="flex items-center gap-2 text-xs text-gray-500">

              <CalendarDays size={14} />

              Created At

            </div>

            <p className="mt-2 text-sm text-gray-300">
              {new Date(workflow.createdAt).toLocaleString()}
            </p>

          </div>

        </div>

      )}

      {/* Workflow edit form */}
      <form
        onSubmit={handleUpdate}
        className="space-y-6 rounded-2xl border border-white/10 bg-white/[0.03] p-6 sm:p-8"
      >

        {/* Form heading */}
        <div>

          <h2 className="text-lg font-semibold text-white">
            Edit Workflow
          </h2>

          <p className="mt-1 text-sm text-gray-400">
            Update your workflow&apos;s basic information.
          </p>

        </div>

        {/* Workflow name */}
        <div className="space-y-2">

          <label
            htmlFor="name"
            className="text-sm font-medium text-gray-200"
          >
            Workflow Name
          </label>

          <input
            id="name"
            type="text"
            value={name}
            onChange={(event) => setName(event.target.value)}
            maxLength={150}
            required
            className="w-full rounded-xl border border-white/10 bg-[#11111b] px-4 py-3 text-sm text-white outline-none transition focus:border-violet-500"
          />

        </div>

        {/* Workflow description */}
        <div className="space-y-2">

          <label
            htmlFor="description"
            className="text-sm font-medium text-gray-200"
          >
            Description
          </label>

          <textarea
            id="description"
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            rows={5}
            maxLength={2000}
            className="w-full resize-y rounded-xl border border-white/10 bg-[#11111b] px-4 py-3 text-sm text-white outline-none transition focus:border-violet-500"
          />

        </div>

        {/* Error message */}
        {error && (

          <div className="rounded-lg border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-400">
            {error}
          </div>

        )}

        {/* Success message */}
        {success && (

          <div className="rounded-lg border border-green-500/20 bg-green-500/10 px-4 py-3 text-sm text-green-400">
            {success}
          </div>

        )}

        {/* Form actions */}
        <div className="flex flex-col-reverse justify-end gap-3 border-t border-white/10 pt-6 sm:flex-row">

          {/* Return to workflow list */}
          <Link
            href="/dashboard"
            className="rounded-xl border border-white/10 px-5 py-3 text-center text-sm text-gray-300 transition hover:bg-white/5"
          >
            Cancel
          </Link>

          {/* Save workflow changes */}
          <button
            type="submit"
            disabled={saving}
            className="flex items-center justify-center gap-2 rounded-xl bg-violet-600 px-6 py-3 text-sm font-medium text-white transition hover:bg-violet-500 disabled:cursor-not-allowed disabled:opacity-60"
          >

            {saving ? (
              <Loader2 size={17} className="animate-spin" />
            ) : (
              <Save size={17} />
            )}

            {saving ? "Saving..." : "Save Changes"}

          </button>

        </div>

      </form>

    </div>
  );
}

export default function WorkflowDetailsPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-[60vh] items-center justify-center">
          <Loader2 className="h-8 w-8 animate-spin text-violet-400" />
        </div>
      }
    >
      <WorkflowDetailsContent />
    </Suspense>
  );
}