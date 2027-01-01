import Link from "next/link";
import {
  ArrowRight,
  Blocks,
  Bot,
  CheckCircle2,
  Clock3,
  Eye,
  GitBranch,
  RefreshCw,
  ShieldCheck,
  Zap,
} from "lucide-react";

const features = [
  {
    icon: Blocks,
    title: "Visual workflow builder",
    description:
      "Arrange tasks, branches, and dependencies on a canvas built for complex automation.",
  },
  {
    icon: Bot,
    title: "AI-powered actions",
    description:
      "Extract data, classify documents, summarize outcomes, and make workflows more intelligent.",
  },
  {
    icon: GitBranch,
    title: "Advanced branching",
    description:
      "Route work dynamically based on conditions, approvals, data, or execution results.",
  },
  {
    icon: RefreshCw,
    title: "Reliable retries",
    description:
      "Recover from failures with configurable retry strategies and resumable executions.",
  },
  {
    icon: Eye,
    title: "Live monitoring",
    description:
      "Track every run, inspect task status, and troubleshoot bottlenecks from one dashboard.",
  },
  {
    icon: ShieldCheck,
    title: "Built-in control",
    description:
      "Keep workflows secure with clear permissions, auditability, and execution safeguards.",
  },
];

const steps = [
  {
    number: "01",
    title: "Design your workflow",
    description:
      "Start from a template or drag tasks onto the canvas and connect them into a process.",
    icon: Blocks,
  },
  {
    number: "02",
    title: "Configure the logic",
    description:
      "Set inputs, conditions, AI actions, approvals, and retry behavior for every step.",
    icon: Zap,
  },
  {
    number: "03",
    title: "Run and monitor",
    description:
      "Launch your workflow and follow every execution from start to completion.",
    icon: Clock3,
  },
];

export default function LandingSections() {
  return (
    <>
      <section
        id="features"
        className="border-y border-white/[0.06] bg-white/[0.012] px-5 py-20 sm:px-6 sm:py-24"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-violet-400">
              Everything you need
            </p>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Automation without the complexity
            </h2>
            <p className="mt-5 leading-7 text-gray-400">
              Build dependable workflows with powerful controls that stay easy
              to understand and manage.
            </p>
          </div>

          <div className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <article
                  key={feature.title}
                  className="group rounded-2xl border border-white/[0.08] bg-white/[0.025] p-6 transition hover:-translate-y-1 hover:border-violet-500/30 hover:bg-violet-500/[0.04]"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-violet-500/20 bg-violet-500/10">
                    <Icon size={21} className="text-violet-400" />
                  </div>
                  <h3 className="mt-5 text-lg font-semibold text-white">
                    {feature.title}
                  </h3>
                  <p className="mt-3 leading-7 text-sm text-gray-400">
                    {feature.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section id="how-it-works" className="px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="grid items-end gap-8 lg:grid-cols-[1fr_auto]">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-violet-400">
                How it works
              </p>
              <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                From idea to execution in minutes
              </h2>
            </div>
            <p className="max-w-md leading-7 text-gray-400">
              FlowForge gives you a clear path from workflow design to reliable,
              observable automation.
            </p>
          </div>

          <div className="mt-14 grid gap-5 md:grid-cols-3">
            {steps.map((step) => {
              const Icon = step.icon;
              return (
                <article
                  key={step.number}
                  className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0d0e1c] p-7"
                >
                  <span className="absolute right-5 top-4 text-5xl font-bold text-white/[0.035]">
                    {step.number}
                  </span>
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-violet-600 text-white">
                    <Icon size={22} />
                  </div>
                  <h3 className="mt-6 text-lg font-semibold text-white">
                    {step.title}
                  </h3>
                  <p className="mt-3 leading-7 text-sm text-gray-400">
                    {step.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section id="about" className="px-6 py-24">
        <div className="mx-auto grid max-w-7xl gap-12 rounded-3xl border border-white/[0.08] bg-gradient-to-br from-violet-500/[0.08] to-transparent p-8 md:p-12 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-violet-400">
              About FlowForge
            </p>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              One platform for work that never stands still
            </h2>
            <p className="mt-5 leading-8 text-gray-400">
              Connect people, AI, applications, and internal systems in workflows
              that are visible, adaptable, and built to scale with your team.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            {[
              ["Visual", "Simple setup"],
              ["Flexible", "Open building"],
              ["Observable", "Full control"],
            ].map(([title, detail]) => (
              <div
                key={title}
                className="rounded-2xl border border-white/[0.08] bg-[#0d0e1c]/80 p-5"
              >
                <CheckCircle2 size={18} className="text-emerald-400" />
                <h3 className="mt-4 font-semibold text-white">{title}</h3>
                <p className="mt-1 text-sm text-gray-500">{detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 pb-24 pt-6">
        <div className="relative mx-auto grid max-w-7xl items-center gap-10 overflow-hidden rounded-3xl border border-violet-400/20 bg-violet-600 px-6 py-12 shadow-2xl shadow-violet-950/30 sm:px-10 lg:grid-cols-[1.15fr_0.85fr] lg:px-12">
          <div className="absolute -left-20 -top-28 h-64 w-64 rounded-full bg-white/10 blur-3xl" />
          <div className="relative text-center lg:text-left">
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Ready to automate your next workflow?
            </h2>
            <p className="mx-auto mt-4 max-w-xl leading-7 text-violet-100 lg:mx-0">
              Create your workspace and start building without waiting on
              engineering or infrastructure.
            </p>
            <Link
              href="/register"
              className="mt-8 inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 font-semibold text-violet-700 shadow-lg shadow-violet-950/10 transition hover:-translate-y-0.5 hover:bg-violet-50"
            >
              Get started free
              <ArrowRight size={18} />
            </Link>
          </div>

          <div className="relative mx-auto w-full max-w-sm" aria-label="Workflow automation illustration">
            <div className="absolute inset-8 rounded-full bg-white/20 blur-3xl" />
            <svg
              viewBox="0 0 420 260"
              role="img"
              aria-label="Connected automation workflow"
              className="relative h-auto w-full drop-shadow-2xl"
            >
              <rect x="18" y="22" width="384" height="216" rx="24" fill="#15162A" fillOpacity="0.72" stroke="white" strokeOpacity="0.16" />
              <rect x="18" y="22" width="384" height="44" rx="24" fill="white" fillOpacity="0.08" />
              <circle cx="42" cy="44" r="5" fill="#F87171" />
              <circle cx="58" cy="44" r="5" fill="#FBBF24" />
              <circle cx="74" cy="44" r="5" fill="#34D399" />
              <rect x="142" y="36" width="136" height="16" rx="8" fill="white" fillOpacity="0.12" />

              <path d="M118 126H302" stroke="#C4B5FD" strokeWidth="4" strokeDasharray="8 10" />
              <path d="M210 126V176H302" stroke="#C4B5FD" strokeWidth="4" strokeDasharray="8 10" fill="none" />

              <g>
                <rect x="56" y="96" width="124" height="60" rx="14" fill="#6D28D9" />
                <circle cx="82" cy="126" r="14" fill="white" fillOpacity="0.16" />
                <path d="M77 126l4 4 8-9" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                <rect x="104" y="112" width="54" height="8" rx="4" fill="white" fillOpacity="0.9" />
                <rect x="104" y="130" width="38" height="6" rx="3" fill="white" fillOpacity="0.42" />
              </g>

              <g>
                <rect x="240" y="96" width="124" height="60" rx="14" fill="white" fillOpacity="0.14" stroke="white" strokeOpacity="0.22" />
                <circle cx="266" cy="126" r="14" fill="#A78BFA" fillOpacity="0.3" />
                <path d="M260 126h12M266 120v12" stroke="#DDD6FE" strokeWidth="3" strokeLinecap="round" />
                <rect x="288" y="112" width="54" height="8" rx="4" fill="white" fillOpacity="0.9" />
                <rect x="288" y="130" width="38" height="6" rx="3" fill="white" fillOpacity="0.42" />
              </g>

              <g>
                <rect x="240" y="176" width="124" height="44" rx="12" fill="#10B981" fillOpacity="0.24" stroke="#34D399" strokeOpacity="0.55" />
                <circle cx="266" cy="198" r="10" fill="#34D399" />
                <path d="M261 198l3 3 7-8" fill="none" stroke="#062E24" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                <rect x="288" y="190" width="54" height="7" rx="3.5" fill="white" fillOpacity="0.8" />
                <rect x="288" y="205" width="34" height="5" rx="2.5" fill="white" fillOpacity="0.38" />
              </g>
            </svg>
          </div>
        </div>
      </section>
    </>
  );
}
