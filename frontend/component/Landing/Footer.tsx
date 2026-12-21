import Link from "next/link";
import { Workflow } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-white/[0.08] px-6 py-10">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 sm:flex-row sm:items-center sm:justify-between">
        <Link href="/" className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-violet-600">
            <Workflow size={18} className="text-white" />
          </div>
          <span className="font-bold text-white">
            Flow<span className="text-violet-400">Forge</span>
          </span>
        </Link>

        <nav className="flex flex-wrap gap-x-6 gap-y-3 text-sm text-gray-500">
          <Link href="#features" className="transition hover:text-white">
            Features
          </Link>
          <Link href="#how-it-works" className="transition hover:text-white">
            How it works
          </Link>
          <Link href="#about" className="transition hover:text-white">
            About
          </Link>
          <Link href="/login" className="transition hover:text-white">
            Log in
          </Link>
        </nav>

        <p className="text-sm text-gray-600">
          © 2026 FlowForge
        </p>
      </div>
    </footer>
  );
}
