"use client";

import { useEffect, useRef, useState } from "react";
import {
  FileText,
  BrainCircuit,
  ShieldCheck,
  Bell,
  GitBranch,
  CheckCircle2,
  CircleDot,
} from "lucide-react";

const workflowSteps = [
  {
    title: "Upload Invoice",
    description: "Receive invoice document",
    icon: FileText,
    color: "text-blue-400",
    bg: "bg-blue-500/10",
  },
  {
    title: "AI Data Extraction",
    description: "Extract invoice information",
    icon: BrainCircuit,
    color: "text-violet-400",
    bg: "bg-violet-500/10",
  },
  {
    title: "Validate Information",
    description: "Check extracted data",
    icon: ShieldCheck,
    color: "text-emerald-400",
    bg: "bg-emerald-500/10",
  },
  {
    title: "Send Notification",
    description: "Notify administrator",
    icon: Bell,
    color: "text-orange-400",
    bg: "bg-orange-500/10",
  },
];

export default function WorkflowPreview() {
  const [activeStep, setActiveStep] = useState(0);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    intervalRef.current = setInterval(() => {
      setActiveStep((current) =>
        current === workflowSteps.length - 1 ? 0 : current + 1,
      );
    }, 1800);

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, []);

  return (
    <div className="relative mx-auto w-full max-w-2xl">

      {/* Background glow */}
      <div className="absolute inset-0 rounded-full bg-violet-600/20 blur-[100px]" />

      <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#101222]/95 shadow-2xl shadow-violet-950/40 ring-1 ring-white/[0.03]">

        {/* Window header */}
        <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
          <div className="flex items-center gap-2">
            <div className="h-2.5 w-2.5 rounded-full bg-red-400" />
            <div className="h-2.5 w-2.5 rounded-full bg-yellow-400" />
            <div className="h-2.5 w-2.5 rounded-full bg-green-400" />
          </div>

          <span className="text-xs text-gray-400">
            Invoice Processing Workflow
          </span>

          <span className="rounded-md bg-emerald-500/10 px-2.5 py-1 text-xs text-emerald-400">
            Live Preview
          </span>
        </div>

        {/* Workflow content */}
        <div className="space-y-3 p-6">

          {workflowSteps.map((step, index) => {
            const Icon = step.icon;
            const isActive = index === activeStep;
            const isComplete = index < activeStep;

            return (
              <div key={step.title} className="relative">

                {/* Workflow node */}
                <div
                  className={`flex items-center gap-4 rounded-xl border p-4 transition-all duration-300 ${
                    isActive
                      ? "border-violet-500/50 bg-violet-500/[0.08]"
                      : "border-white/10 bg-white/[0.03] hover:border-violet-500/40"
                  }`}
                >

                  <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${step.bg}`}>
                    <Icon size={21} className={step.color} />
                  </div>

                  <div className="flex-1">
                    <h3 className="text-sm font-semibold text-white">
                      {step.title}
                    </h3>

                    <p className="mt-1 text-xs text-gray-500">
                      {step.description}
                    </p>
                  </div>

                  {isComplete ? (
                    <CheckCircle2 size={18} className="text-emerald-400" />
                  ) : (
                    <CircleDot
                      size={18}
                      className={
                        isActive ? "text-violet-400" : "text-gray-500"
                      }
                    />
                  )}
                </div>

                {/* Connection between workflow nodes */}
                {index < workflowSteps.length - 1 && (
                  <div className="ml-[35px] flex h-5 items-center">
                    <div className="h-full border-l border-dashed border-violet-500/50" />
                  </div>
                )}

              </div>
            );
          })}

        </div>

        {/* Bottom status bar */}
        <div className="flex items-center justify-between border-t border-white/10 bg-white/[0.02] px-5 py-4">
          <div className="flex items-center gap-2 text-xs text-gray-400">
            <GitBranch size={15} className="text-violet-400" />
            4 workflow tasks
          </div>

          <span className="text-xs font-medium text-violet-300">
            Preview step {activeStep + 1} of {workflowSteps.length}
          </span>
        </div>

      </div>
    </div>
  );
}