import Link from "next/link";
import { Workflow, ArrowLeft } from "lucide-react";

interface AuthShellProps {
  title: string;
  description: string;
  children: React.ReactNode;
  footerText: string;
  footerLinkText: string;
  footerLink: string;
}

export default function AuthShell({
  title,
  description,
  children,
  footerText,
  footerLinkText,
  footerLink,
}: AuthShellProps) {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#080914] px-5 py-12">

      {/* Decorative background gradients */}
      <div className="pointer-events-none absolute -left-40 top-0 h-96 w-96 rounded-full bg-violet-700/20 blur-[120px]" />
      <div className="pointer-events-none absolute -bottom-40 -right-40 h-96 w-96 rounded-full bg-indigo-700/20 blur-[120px]" />

      <div className="relative w-full max-w-md">

        {/* Brand */}
        <Link href="/" className="mb-9 flex items-center justify-center gap-2.5">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-600">
            <Workflow size={23} className="text-white" />
          </div>

          <span className="text-2xl font-bold text-white">
            Flow<span className="text-violet-400">Forge</span>
          </span>
        </Link>

        {/* Authentication card */}
        <div className="rounded-2xl border border-white/10 bg-[#101222]/90 p-7 shadow-2xl shadow-violet-950/20 sm:p-9">

          <Link
            href="/"
            className="mb-7 inline-flex items-center gap-2 text-sm text-gray-500 transition hover:text-white"
          >
            <ArrowLeft size={15} />
            Back to home
          </Link>

          <h1 className="text-2xl font-bold text-white">{title}</h1>

          <p className="mt-2 text-sm leading-6 text-gray-400">
            {description}
          </p>

          <div className="mt-8">{children}</div>

          <div className="mt-7 border-t border-white/10 pt-6 text-center text-sm text-gray-400">
            {footerText}{" "}
            <Link
              href={footerLink}
              className="font-semibold text-violet-400 transition hover:text-violet-300"
            >
              {footerLinkText}
            </Link>
          </div>
        </div>

        <p className="mt-7 text-center text-xs text-gray-600">
          © 2026 FlowForge. Intelligent workflow orchestration.
        </p>
      </div>
    </main>
  );
}