import { Download, FileText } from "lucide-react";

const history = [
  {
    id: "SUB-1029",
    assignment: "React Architecture",
    file: "main_project_v2.zip",
    date: "Oct 26, 2026",
    score: "Pending",
    status: "Evaluating",
  },
  {
    id: "SUB-1014",
    assignment: "CSS Grid Layouts",
    file: "styles_final.pdf",
    date: "Oct 20, 2026",
    score: "94%",
    status: "Graded",
  },
  {
    id: "SUB-0982",
    assignment: "JS Fundamentals",
    file: "script_v1.docx",
    date: "Oct 15, 2026",
    score: "88%",
    status: "Graded",
  },
];

export function SubmissionHistoryTable() {
  return (
    <div className="rounded-2xl border border-zinc-800/60 bg-zinc-900/40 backdrop-blur-xl shadow-lg overflow-hidden mt-8">
      <div className="border-b border-zinc-800/60 px-6 py-5 flex items-center justify-between">
        <h3 className="text-sm font-medium text-zinc-100">
          Submission History
        </h3>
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
                Assignment
              </th>
              <th
                scope="col"
                className="px-3 py-3.5 text-left text-xs font-medium uppercase tracking-widest text-zinc-500"
              >
                File
              </th>
              <th
                scope="col"
                className="px-3 py-3.5 text-left text-xs font-medium uppercase tracking-widest text-zinc-500"
              >
                Date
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
            {history.map((sub) => (
              <tr
                key={sub.id}
                className="hover:bg-zinc-800/20 transition-colors group"
              >
                <td className="whitespace-nowrap py-4 pl-6 pr-3 text-sm font-medium text-zinc-300">
                  {sub.id}
                </td>
                <td className="whitespace-nowrap px-3 py-4 text-sm text-zinc-200">
                  {sub.assignment}
                </td>
                <td className="whitespace-nowrap px-3 py-4 text-sm text-zinc-400 flex items-center">
                  <FileText className="h-4 w-4 mr-2 text-zinc-500" />
                  {sub.file}
                </td>
                <td className="whitespace-nowrap px-3 py-4 text-sm text-zinc-400">
                  {sub.date}
                </td>
                <td className="whitespace-nowrap px-3 py-4 text-sm">
                  <span
                    className={`inline-flex items-center rounded-full px-2 py-1 text-xs font-medium ring-1 ring-inset ${
                      sub.status === "Graded"
                        ? "bg-emerald-400/10 text-emerald-400 ring-emerald-400/20"
                        : "bg-amber-400/10 text-amber-400 ring-amber-400/20"
                    }`}
                  >
                    {sub.status}
                  </span>
                </td>
                <td className="whitespace-nowrap px-3 py-4 text-sm text-zinc-200 font-medium">
                  {sub.score}
                </td>
                <td className="relative whitespace-nowrap py-4 pl-3 pr-6 text-right text-sm font-medium">
                  <button className="text-zinc-500 hover:text-amber-500 transition-colors opacity-0 group-hover:opacity-100" title="Download Submission">
                    <Download className="h-4 w-4" />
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
