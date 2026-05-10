import { FileWarning, Clock, GitMerge, FileQuestion, TrendingDown, Users } from "lucide-react";

const problems = [
  {
    icon: Clock,
    title: "Manual Evaluation Overload",
    description: "Faculty spend thousands of hours manually grading redundant code structures and theory papers instead of mentoring.",
    color: "text-amber-500",
    bg: "bg-amber-500/10",
    border: "border-amber-500/20"
  },
  {
    icon: FileQuestion,
    title: "Inconsistent Grading",
    description: "Subjective human evaluation leads to score variances across multiple evaluators and fatigue-induced errors.",
    color: "text-rose-500",
    bg: "bg-rose-500/10",
    border: "border-rose-500/20"
  },
  {
    icon: GitMerge,
    title: "Fragmented Workflows",
    description: "Siloed LMS platforms, disconnected grading tools, and manual data entry create institutional friction.",
    color: "text-blue-500",
    bg: "bg-blue-500/10",
    border: "border-blue-500/20"
  },
  {
    icon: Users,
    title: "Weak Student Tracking",
    description: "Inability to map long-term concept mastery and cognitive progression across different semesters and subjects.",
    color: "text-emerald-500",
    bg: "bg-emerald-500/10",
    border: "border-emerald-500/20"
  },
  {
    icon: TrendingDown,
    title: "Delayed Intervention",
    description: "At-risk students are only identified after final exams, when it is too late to execute remedial actions.",
    color: "text-violet-500",
    bg: "bg-violet-500/10",
    border: "border-violet-500/20"
  },
  {
    icon: FileWarning,
    title: "Lack of Analytics",
    description: "HODs and Deans lack real-time macro analytics to measure department performance and curriculum effectiveness.",
    color: "text-zinc-400",
    bg: "bg-zinc-800/50",
    border: "border-zinc-700/50"
  }
];

export function ProblemSection() {
  return (
    <section className="py-32 bg-[#0a0a0a] relative border-t border-zinc-900">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-zinc-100 mb-6">
            The Institutional Grading Crisis
          </h2>
          <p className="text-lg text-zinc-400 leading-relaxed">
            Legacy academic infrastructure relies on high-friction manual processes that scale poorly, compromise data integrity, and drain faculty resources.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {problems.map((prob, idx) => (
            <div key={idx} className="group p-8 rounded-3xl bg-zinc-900/40 border border-zinc-800/60 hover:bg-zinc-900/80 transition-all hover:border-zinc-700 backdrop-blur-sm">
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-6 border ${prob.bg} ${prob.border} transition-transform group-hover:scale-110`}>
                <prob.icon className={`w-6 h-6 ${prob.color}`} />
              </div>
              <h3 className="text-xl font-medium text-zinc-200 mb-3">{prob.title}</h3>
              <p className="text-sm text-zinc-400 leading-relaxed">
                {prob.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
