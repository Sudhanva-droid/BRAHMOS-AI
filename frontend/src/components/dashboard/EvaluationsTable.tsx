import { MoreHorizontal } from "lucide-react";

const evaluations = [
  {
    id: "EV-9382",
    student: "Alex Rivera",
    assignment: "React Fundamentals",
    score: "94%",
    status: "Completed",
    date: "2 mins ago",
  },
  {
    id: "EV-9381",
    student: "Sarah Chen",
    assignment: "API Integration",
    score: "88%",
    status: "Completed",
    date: "15 mins ago",
  },
  {
    id: "EV-9380",
    student: "Michael Ross",
    assignment: "Database Design",
    score: "Pending",
    status: "Processing",
    date: "1 hour ago",
  },
  {
    id: "EV-9379",
    student: "Emma Watson",
    assignment: "System Architecture",
    score: "98%",
    status: "Completed",
    date: "3 hours ago",
  },
  {
    id: "EV-9378",
    student: "James Miller",
    assignment: "React Fundamentals",
    score: "76%",
    status: "Completed",
    date: "5 hours ago",
  },
];

export function EvaluationsTable() {
  return (
    <div className="rounded-2xl border border-zinc-800/60 bg-zinc-900/40 backdrop-blur-xl shadow-lg overflow-hidden">
      <div className="border-b border-zinc-800/60 px-6 py-5 flex items-center justify-between">
        <h3 className="text-sm font-medium text-zinc-100">
          Recent Evaluations
        </h3>
        <button className="text-sm font-medium text-amber-500 hover:text-amber-400 transition-colors">
          View all
        </button>
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-zinc-800/60">
          <thead>
            <tr>
              <th
                scope="col"
                className="py-3.5 pl-6 pr-3 text-left text-xs font-medium uppercase tracking-widest text-zinc-500"
              >
                ID
              </th>
              <th
                scope="col"
                className="px-3 py-3.5 text-left text-xs font-medium uppercase tracking-widest text-zinc-500"
              >
                Student
              </th>
              <th
                scope="col"
                className="px-3 py-3.5 text-left text-xs font-medium uppercase tracking-widest text-zinc-500"
              >
                Assignment
              </th>
              <th
                scope="col"
                className="px-3 py-3.5 text-left text-xs font-medium uppercase tracking-widest text-zinc-500"
              >
                Status
              </th>
              <th
                scope="col"
                className="px-3 py-3.5 text-left text-xs font-medium uppercase tracking-widest text-zinc-500"
              >
                Score
              </th>
              <th scope="col" className="relative py-3.5 pl-3 pr-6">
                <span className="sr-only">Actions</span>
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-800/60 bg-transparent">
            {evaluations.map((evaluation) => (
              <tr
                key={evaluation.id}
                className="hover:bg-zinc-800/20 transition-colors"
              >
                <td className="whitespace-nowrap py-4 pl-6 pr-3 text-sm font-medium text-zinc-300">
                  {evaluation.id}
                </td>
                <td className="whitespace-nowrap px-3 py-4 text-sm text-zinc-300">
                  {evaluation.student}
                </td>
                <td className="whitespace-nowrap px-3 py-4 text-sm text-zinc-400">
                  {evaluation.assignment}
                </td>
                <td className="whitespace-nowrap px-3 py-4 text-sm">
                  <span
                    className={`inline-flex items-center rounded-full px-2 py-1 text-xs font-medium ring-1 ring-inset ${
                      evaluation.status === "Completed"
                        ? "bg-emerald-400/10 text-emerald-400 ring-emerald-400/20"
                        : "bg-amber-400/10 text-amber-400 ring-amber-400/20"
                    }`}
                  >
                    {evaluation.status}
                  </span>
                </td>
                <td className="whitespace-nowrap px-3 py-4 text-sm text-zinc-200 font-medium">
                  {evaluation.score}
                </td>
                <td className="relative whitespace-nowrap py-4 pl-3 pr-6 text-right text-sm font-medium">
                  <button className="text-zinc-400 hover:text-white transition-colors">
                    <MoreHorizontal className="h-5 w-5" />
                    <span className="sr-only">More options</span>
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
