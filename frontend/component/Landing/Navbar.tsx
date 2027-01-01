import Link from "next/link";
import { Workflow, ArrowUpRight } from "lucide-react";

export default function Navbar() {
  return (
    <header className="fixed top-0 z-50 w-full border-b border-white/[0.07] bg-[#080914]/85 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3.5 lg:px-8">

        {/* FlowForge branding */}
        <Link href="/" className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-violet-600">
            <Workflow size={21} className="text-white" />
          </div>

          <span className="text-xl font-bold tracking-tight text-white">
            Flow<span className="text-violet-400">Forge</span>
          </span>
        </Link>

        {/* Desktop navigation */}
        <div className="hidden items-center gap-8 md:flex">
          <Link href="#features" className="text-sm text-gray-400 transition hover:text-white">
            Features
          </Link>

          <Link href="#how-it-works" className="text-sm text-gray-400 transition hover:text-white">
            How it works
          </Link>

          <Link href="#about" className="text-sm text-gray-400 transition hover:text-white">
            About
          </Link>
        </div>

        {/* Authentication navigation */}
        <div className="flex items-center gap-5">
          <Link
            href="/login"
            className="hidden text-sm font-medium text-gray-300 transition hover:text-white sm:block"
          >
            Log in
          </Link>

          <Link
            href="/register"
            className="flex items-center gap-2 rounded-lg bg-violet-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-violet-500"
          >
            Get Started
            <ArrowUpRight size={16} />
          </Link>
        </div>

      </nav>
    </header>
  );
}