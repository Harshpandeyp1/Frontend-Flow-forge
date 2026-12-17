import Link from "next/link";
import { Workflow } from "lucide-react";

export default function DashboardPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#080914] px-5">

      <div className="text-center">

        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-violet-600">
          <Workflow size={32} className="text-white" />
        </div>

        <h1 className="mt-6 text-3xl font-bold text-white">
          Welcome to FlowForge
        </h1>

        <p className="mt-3 text-gray-400">
          Your dashboard is under construction.
        </p>

        <Link
          href="/"
          className="mt-7 inline-flex rounded-xl bg-violet-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-violet-500"
        >
          Back to Home
        </Link>

      </div>
    </main>
  );
}