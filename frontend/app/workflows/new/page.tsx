"use client";

// React hooks for managing form state.
import { useState } from "react";

// Next.js navigation hooks.
import { useRouter } from "next/navigation";

// Icons for the interface.
import { ArrowLeft, Loader2, Workflow } from "lucide-react";

// Link allows navigation without a full page reload.
import Link from "next/link";

// Import our existing workflow service.
import { workflowService } from "@/services/workflow.service";

// Main Create Workflow component.
export default function CreateWorkflowPage() {

  // Used to navigate programmatically after successful creation.
  const router = useRouter();

  // Stores the workflow name entered by the user.
  const [name, setName] = useState("");

  // Stores the optional workflow description.
  const [description, setDescription] = useState("");

  // Tracks whether the form is being submitted.
  const [loading, setLoading] = useState(false);

  // Stores validation or API error messages.
  const [error, setError] = useState<string | null>(null);

  // Handles form submission.
  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {

    // Prevent the browser from performing a normal form submission.
    event.preventDefault();

    // Remove unnecessary whitespace from the name.
    const trimmedName = name.trim();

    // Validate the workflow name before calling the backend.
    if (trimmedName.length < 3 || trimmedName.length > 150) {

      // Display a validation message.
      setError("Workflow name must contain between 3 and 150 characters.");

      // Stop form submission.
      return;
    }

    // Validate the description length.
    if (description.length > 2000) {

      // Display a validation message.
      setError("Description cannot exceed 2000 characters.");

      // Stop form submission.
      return;
    }

    try {

      // Start the loading state.
      setLoading(true);

      // Clear any previous error.
      setError(null);

      // Send the form data to our Spring Boot backend.
      const workflow = await workflowService.createWorkflow({

        // Send the cleaned workflow name.
        name: trimmedName,

        // Send the description.
        description: description.trim(),

      });

      // Redirect to the newly created workflow.
      router.push(`/workflows/${workflow.id}`);

    } catch (err: unknown) {

      // Log the original error for debugging.
      console.error("Workflow creation failed:", err);

      // Display a user-friendly error.
      setError("Unable to create workflow. Please try again.");

    } finally {

      // Stop the loading state.
      setLoading(false);
    }
  };

  // Render the Create Workflow page.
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
          Create Workflow
        </h1>

        <p className="mt-2 text-sm text-gray-400">
          Set up a new workflow that you can configure and automate.
        </p>

      </div>

      {/* Workflow creation form */}
      <form
        onSubmit={handleSubmit}
        className="space-y-6 rounded-2xl border border-white/10 bg-white/[0.03] p-6 sm:p-8"
      >

        {/* Workflow name field */}
        <div className="space-y-2">

          <label
            htmlFor="name"
            className="text-sm font-medium text-gray-200"
          >
            Workflow Name <span className="text-red-400">*</span>
          </label>

          <input
            id="name"
            type="text"
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="Example: Invoice Processing"
            maxLength={150}
            required
            className="w-full rounded-xl border border-white/10 bg-[#11111b] px-4 py-3 text-sm text-white outline-none transition placeholder:text-gray-600 focus:border-violet-500"
          />

          <p className="text-xs text-gray-500">
            Choose a descriptive name for your workflow.
          </p>

        </div>

        {/* Workflow description field */}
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
            placeholder="Describe what this workflow will accomplish..."
            rows={5}
            maxLength={2000}
            className="w-full resize-y rounded-xl border border-white/10 bg-[#11111b] px-4 py-3 text-sm text-white outline-none transition placeholder:text-gray-600 focus:border-violet-500"
          />

          <p className="text-right text-xs text-gray-500">
            {description.length}/2000 characters
          </p>

        </div>

        {/* Initial workflow status information */}
        <div className="rounded-xl border border-yellow-500/20 bg-yellow-500/5 p-4">

          <p className="text-sm font-medium text-yellow-400">
            Initial Status: DRAFT
          </p>

          <p className="mt-1 text-xs leading-5 text-gray-400">
            Your workflow will be saved as a draft. You can configure its
            nodes and connections before activating it.
          </p>

        </div>

        {/* Display validation or API errors */}
        {error && (

          <div className="rounded-lg border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-400">
            {error}
          </div>

        )}

        {/* Form actions */}
        <div className="flex flex-col-reverse justify-end gap-3 border-t border-white/10 pt-6 sm:flex-row">

          {/* Cancel and return to workflow list */}
          <Link
            href="/dashboard"
            className="rounded-xl border border-white/10 px-5 py-3 text-center text-sm text-gray-300 transition hover:bg-white/5"
          >
            Cancel
          </Link>

          {/* Submit workflow creation request */}
          <button
            type="submit"
            disabled={loading}
            className="flex items-center justify-center gap-2 rounded-xl bg-violet-600 px-6 py-3 text-sm font-medium text-white transition hover:bg-violet-500 disabled:cursor-not-allowed disabled:opacity-60"
          >

            {loading && (
              <Loader2 size={17} className="animate-spin" />
            )}

            {loading ? "Creating..." : "Create Workflow"}

          </button>

        </div>

      </form>

    </div>
  );
}