import { CheckCircle2, Circle, Loader2, Sparkles } from "lucide-react";

export function SubmissionStatusTracker() {
  const steps = [
    { name: "Submission Uploaded", status: "complete", date: "Today, 10:42 AM" },
    { name: "Plagiarism Scan", status: "complete", date: "Today, 10:43 AM" },
    { name: "AI Evaluation", status: "current", date: "In Progress" },
    { name: "Faculty Review", status: "upcoming", date: "Pending" },
    { name: "Final Grade", status: "upcoming", date: "Pending" },
  ];

  return (
    <div className="rounded-2xl border border-zinc-800/60 bg-zinc-900/40 backdrop-blur-xl shadow-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-sm font-medium text-zinc-100">
            Evaluation Tracker
          </h3>
          <p className="text-xs font-medium text-zinc-500 mt-1 uppercase tracking-widest">
            Latest Submission Status
          </p>
        </div>
        <div className="h-8 w-8 rounded-lg bg-zinc-950 flex items-center justify-center border border-zinc-800">
          <Sparkles className="h-4 w-4 text-amber-500" />
        </div>
      </div>

      <nav aria-label="Progress">
        <ol role="list" className="overflow-hidden">
          {steps.map((step, stepIdx) => (
            <li
              key={step.name}
              className={`relative ${
                stepIdx !== steps.length - 1 ? "pb-8" : ""
              }`}
            >
              {stepIdx !== steps.length - 1 ? (
                <div
                  className="absolute left-4 top-4 -ml-px mt-0.5 h-full w-0.5 bg-zinc-800"
                  aria-hidden="true"
                />
              ) : null}
              <div className="relative flex items-start group">
                <span className="h-9 flex items-center">
                  {step.status === "complete" ? (
                    <span className="relative z-10 w-8 h-8 flex items-center justify-center bg-emerald-500/20 rounded-full border border-emerald-500/30">
                      <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                    </span>
                  ) : step.status === "current" ? (
                    <span className="relative z-10 w-8 h-8 flex items-center justify-center bg-amber-500/20 rounded-full border border-amber-500/50 ring-4 ring-amber-500/10">
                      <Loader2 className="w-4 h-4 text-amber-500 animate-spin" />
                    </span>
                  ) : (
                    <span className="relative z-10 w-8 h-8 flex items-center justify-center bg-zinc-950 rounded-full border border-zinc-800 group-hover:border-zinc-600 transition-colors">
                      <Circle className="w-3 h-3 text-zinc-600" fill="currentColor" />
                    </span>
                  )}
                </span>
                <span className="ml-4 min-w-0 flex flex-col mt-1.5">
                  <span
                    className={`text-sm font-medium ${
                      step.status === "complete"
                        ? "text-zinc-300"
                        : step.status === "current"
                        ? "text-amber-500"
                        : "text-zinc-500"
                    }`}
                  >
                    {step.name}
                  </span>
                  <span className="text-xs text-zinc-500 mt-0.5">
                    {step.date}
                  </span>
                </span>
              </div>
            </li>
          ))}
        </ol>
      </nav>
    </div>
  );
}
