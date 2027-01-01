import Link from "next/link";
import { ArrowRight, Play, Sparkles } from "lucide-react";
import WorkflowPreview from "./WorkflowPreview";

export default function Hero() {
  return (
    <section className="relative overflow-hidden px-5 pb-24 pt-32 sm:pt-36">

      {/* Decorative background gradients */}
      <div className="pointer-events-none absolute left-1/2 top-0 h-[500px] w-[800px] -translate-x-1/2 rounded-full bg-violet-700/10 blur-[140px]" />
      <div className="pointer-events-none absolute inset-0 opacity-[0.08] [background-image:linear-gradient(rgba(255,255,255,.35)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.35)_1px,transparent_1px)] [background-size:48px_48px] [mask-image:linear-gradient(to_bottom,black,transparent_75%)]" />

      <div className="relative mx-auto max-w-7xl">

        {/* Hero text */}
        <div className="mx-auto mb-16 max-w-3xl text-center">

          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-violet-500/30 bg-violet-500/10 px-4 py-2 text-sm text-violet-300">
            <Sparkles size={15} />
            Intelligent workflow orchestration
          </div>

          <h1 className="text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl md:text-7xl">
            Build workflows.
            <br />

            <span className="bg-gradient-to-r from-violet-400 via-purple-400 to-indigo-400 bg-clip-text text-transparent">
              Automate everything.
            </span>
          </h1>

          <p className="mx-auto mt-7 max-w-2xl text-base leading-8 text-gray-400 sm:text-lg">
            Design, execute, and monitor complex workflows from one place.
            Let FlowForge handle task dependencies, execution, retries,
            and intelligent automation.
          </p>

          {/* Hero buttons */}
          <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">

            <Link
              href="/register"
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-violet-600 px-7 py-3.5 font-semibold text-white shadow-lg shadow-violet-600/20 transition hover:-translate-y-0.5 hover:bg-violet-500 sm:w-auto"
            >
              Start Building
              <ArrowRight size={18} />
            </Link>

            <Link
              href="#how-it-works"
              className="flex w-full items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/5 px-7 py-3.5 font-semibold text-gray-300 transition hover:bg-white/10 sm:w-auto"
            >
              <Play size={16} />
              See How It Works
            </Link>

          </div>

          <p className="mt-5 text-xs text-gray-500">
            Build smarter workflows. Stay in control.
          </p>
        </div>

        {/* Visual workflow demonstration */}
        <WorkflowPreview />

      </div>
    </section>
  );
}