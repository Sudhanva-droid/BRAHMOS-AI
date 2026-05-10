import { MoreHorizontal, Edit2, Trash2, Eye } from "lucide-react";

const assignments = [
  {
    id: "ASG-001",
    name: "React Fundamentals Final",
    subject: "Computer Science",
    semester: "Fall 2026",
    dueDate: "Oct 15, 2026",
    submissions: 142,
    status: "Active",
  },
  {
    id: "ASG-002",
    name: "Database Schema Design",
    subject: "Engineering",
    semester: "Fall 2026",
    dueDate: "Oct 20, 2026",
    submissions: 89,
    status: "Active",
  },
  {
    id: "ASG-003",
    name: "Midterm: Data Structures",
    subject: "Computer Science",
    semester: "Fall 2026",
    dueDate: "Sep 30, 2026",
    submissions: 150,
    status: "Grading",
  },
  {
    id: "ASG-004",
    name: "Physics Lab Report 1",
    subject: "Physics",
    semester: "Fall 2026",
    dueDate: "Sep 15, 2026",
    submissions: 45,
    status: "Completed",
  },
  {
    id: "ASG-005",
    name: "Linear Algebra Problem Set",
    subject: "Mathematics",
    semester: "Fall 2026",
    dueDate: "Oct 25, 2026",
    submissions: 0,
    status: "Draft",
  },
];

export function AssignmentsTable() {
  return (
    <div className="rounded-2xl border border-zinc-800/60 bg-zinc-900/40 backdrop-blur-xl shadow-lg overflow-hidden">
      <div className="border-b border-zinc-800/60 px-6 py-5 flex items-center justify-between">
        <h3 className="text-sm font-medium text-zinc-100">
          All Assignments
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
                Assignment Name
              </th>
              <th
                scope="col"
                className="px-3 py-3.5 text-left text-xs font-medium uppercase tracking-widest text-zinc-500"
              >
                Subject
              </th>
              <th
                scope="col"
                className="px-3 py-3.5 text-left text-xs font-medium uppercase tracking-widest text-zinc-500"
              >
                Semester
              </th>
              <th
                scope="col"
                className="px-3 py-3.5 text-left text-xs font-medium uppercase tracking-widest text-zinc-500"
              >
                Due Date
              </th>
              <th
                scope="col"
                className="px-3 py-3.5 text-left text-xs font-medium uppercase tracking-widest text-zinc-500"
              >
                Submissions
              </th>
              <th
                scope="col"
                className="px-3 py-3.5 text-left text-xs font-medium uppercase tracking-widest text-zinc-500"
              >
                Status
              </th>
              <th scope="col" className="relative py-3.5 pl-3 pr-6">
                <span className="sr-only">Actions</span>
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-800/60 bg-transparent">
            {assignments.map((assignment) => (
              <tr
                key={assignment.id}
                className="hover:bg-zinc-800/20 transition-colors group"
              >
                <td className="whitespace-nowrap py-4 pl-6 pr-3 text-sm font-medium text-zinc-200">
                  {assignment.name}
                </td>
                <td className="whitespace-nowrap px-3 py-4 text-sm text-zinc-400">
                  {assignment.subject}
                </td>
                <td className="whitespace-nowrap px-3 py-4 text-sm text-zinc-400">
                  {assignment.semester}
                </td>
                <td className="whitespace-nowrap px-3 py-4 text-sm text-zinc-400">
                  {assignment.dueDate}
                </td>
                <td className="whitespace-nowrap px-3 py-4 text-sm text-zinc-300 font-medium">
                  {assignment.submissions}
                </td>
                <td className="whitespace-nowrap px-3 py-4 text-sm">
                  <span
                    className={`inline-flex items-center rounded-full px-2 py-1 text-xs font-medium ring-1 ring-inset ${
                      assignment.status === "Completed"
                        ? "bg-emerald-400/10 text-emerald-400 ring-emerald-400/20"
                        : assignment.status === "Active"
                        ? "bg-amber-400/10 text-amber-400 ring-amber-400/20"
                        : assignment.status === "Grading"
                        ? "bg-blue-400/10 text-blue-400 ring-blue-400/20"
                        : "bg-zinc-500/10 text-zinc-400 ring-zinc-500/20"
                    }`}
                  >
                    {assignment.status}
                  </span>
                </td>
                <td className="relative whitespace-nowrap py-4 pl-3 pr-6 text-right text-sm font-medium">
                  <div className="flex items-center justify-end gap-3 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button className="text-zinc-500 hover:text-amber-500 transition-colors" title="View Submissions">
                      <Eye className="h-4 w-4" />
                    </button>
                    <button className="text-zinc-500 hover:text-amber-500 transition-colors" title="Edit Assignment">
                      <Edit2 className="h-4 w-4" />
                    </button>
                    <button className="text-zinc-500 hover:text-rose-500 transition-colors" title="Delete Assignment">
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
